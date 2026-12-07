'use client';

import { useMemo } from 'react';
import {
  ResourceIdentifier,
  toResourceIdentifierObj,
  toResourceIdentifierStr,
} from 'movex-core-util';
import {
  useMovex,
  useMovexBoundResourceFromRid,
  useMovexClient,
} from 'movex-react';
import movexConfig from '@app/movex.config';

import {
  IceServerRecord,
  PeerUsersMap,
} from '@app/modules/PeerToPeer/providers/PeerToPeerProvider';
import { invoke, toDictIndexedBy } from '@xmatter/util-kit';
import { Modal } from '@app/components/Modal';
import { movexSubcribersToUserMap } from '@app/providers/MovexProvider';
import { PeerStreamingProvider } from '@app/modules/PeerToPeer';
import { ActivityState } from './activities/movex';
import { LearnActivity } from './activities/Learn';
import { LearnAiActivity } from './activities/LearnAi/LearnAiActivity';
import { DailyLessonActivity } from './activities/DailyLesson/DailyLessonActivity';
import { PuzzleActivity } from './activities/Puzzle/PuzzleActivity';
import { ReviewActivity } from './activities/Review/ReviewActivity';
import { MeetupActivity } from './activities/Meetup/MeetupActivity';
import { MatchActivity } from './activities/Match/MatchActivity';
import { useSearchParams } from 'next/navigation';
import { ChallengeNotification } from '@app/components/ChallengeNotification/ChallengeNotification';
import socketUtil from '../../socketUtil';
import { useState, useEffect } from 'react';
import { ChallengeAcceptedNotification } from '@app/components/ChallengeAcceptedNotification/ChallengeAcceptedNotification';
import { useMatchViewState } from '../../modules/Match/hooks/useMatch';
import {
  cookieLang,
  isLessonLangLoaded,
  loadLessonLang,
} from './activities/DailyLesson/lessonI18n';
type Props = {
  rid: ResourceIdentifier<'room'>;
  iceServers: IceServerRecord[];
  activity: ActivityState['activityType'];
};

export const RoomContainer = ({ iceServers, rid, activity }: Props) => {
  const movex = useMovex(movexConfig);
  const movexResource = useMovexBoundResourceFromRid(movexConfig, rid);
  const userId = useMovexClient(movexConfig)?.id;

  // Loading se prikazuje samo ako binding potraje duze od 200ms - sprecava
  // da zatreperi "Loading..." kad dolazimo iz JoinOrCreateRoom (resurs je vec skoro spreman)
  const isReady = !!userId && !!movexResource;
  const [showLoading, setShowLoading] = useState(false);

  // Recnik jezika lekcije se ucita pre prikaza, da nijedna poruka ne krene na engleskom.
  const [lessonLangReady, setLessonLangReady] = useState(() =>
    isLessonLangLoaded(cookieLang())
  );
  const isDailyLesson =
    movexResource?.state?.activity?.activityType === 'dailylesson';
  useEffect(() => {
    if (lessonLangReady || !isDailyLesson) return;
    let alive = true;
    // ako ucitavanje padne, lekcija ide na engleskom
    loadLessonLang(cookieLang())
      .catch(() => undefined)
      .finally(() => alive && setLessonLangReady(true));
    return () => {
      alive = false;
    };
  }, [lessonLangReady, isDailyLesson]);
  useEffect(() => {
    if (isReady) {
      setShowLoading(false);
      return;
    }
    const t = setTimeout(() => setShowLoading(true), 200);
    return () => clearTimeout(t);
  }, [isReady]);

  const participants = useMemo(
    () => movexSubcribersToUserMap(movexResource?.subscribers || {}),
    [movexResource?.subscribers]
  );

  const [challengeNotification, setChallengeNotification] = useState<{
    ch_uuid: string;
    challenger_name?: string;
    challenger_id?: string;
    time_class?: string;
    time_control?: string;
    ch_amount?: string;
    initiator_name_first?: string;
    initiator_name_last?: string;
  } | null>(null);

  const [challengeAcceptedNotification, setChallengeAcceptedNotification] =
    useState<{
      ch_uuid?: string;
      url?: string;
      from_user_object?: {
        name_first?: string;
        name_last?: string;
      };
    } | null>(null);

  // Jednostavan useEffect samo za socket i notifikacije
  useEffect(() => {
    // console.log('🔌 Connecting to socket... room');

    // Poveži se na socket sa statusom 'available'

    const handleChallengeNotification = (data: any) => {
      if (data?.data?.ch_amount !== 0) {
        return;
      }

      const isChallengeNotification =
        data.n_type === 'challenge_initiated' ||
        data.ch_uuid ||
        data.challenge_uuid ||
        data.ch_target_uuid ||
        data.data?.ch_uuid;

      if (isChallengeNotification) {
        const firstName =
          data.from_user_object?.name_first ||
          data.initiator_name_first ||
          data.initiator?.name_first ||
          data.challenger?.name_first;

        const lastName =
          data.from_user_object?.name_last ||
          data.initiator_name_last ||
          data.initiator?.name_last ||
          data.challenger?.name_last;

        // Izvuci ch_uuid iz različitih izvora

        const chUuid =
          data.data?.ch_uuid || data.ch_uuid || data.challenge_uuid;

        // console.log('🔍 Extracted chUuid:', chUuid);

        if (!chUuid) {
          console.error('❌ Available keys:', Object.keys(data));
          if (data.data) {
            console.error('❌ data.data keys:', Object.keys(data.data));
          }
          return; // Ne postavljaj notifikaciju ako nema ch_uuid
        }

        // Izvuci time_control iz data.data objekta

        const timeControl =
          data.data?.ch_type || data.time_control || data.timeControl;

        // Izvuci amount iz data.data objekta
        const amount = data.data?.ch_amount || data.ch_amount;

        const challengeData = {
          ch_uuid: chUuid,
          challenger_name:
            data.from_user_object?.name_first &&
            data.from_user_object?.name_last
              ? `${data.from_user_object.name_first} ${data.from_user_object.name_last}`
              : data.challenger_name || data.challenger?.name,
          challenger_id:
            data.from_user_uuid || data.challenger_id || data.challenger?.id,
          time_class:
            data.time_class || data.timeClass || data.data?.time_class,
          time_control: timeControl,

          ch_amount: amount,

          initiator_name_first: firstName,
          initiator_name_last: lastName,
        };

        setChallengeNotification(challengeData);
      }
      //  else {
      //console.log('⚠️ Not a challenge notification, ignoring...');
      // }
    };

    const Socketinitiation = async () => {
      if (window.location.href.includes('review')) {
        await socketUtil.connect('reviewing');
      } else if (window.location.href.includes('puzzle')) {
        await socketUtil.connect('puzzle');
      }

      setTimeout(() => {
        socketUtil.subscribe('tb_notification', handleChallengeNotification);
      }, 5000);
    };
    Socketinitiation();
    return () => {
      socketUtil.unsubscribe('tb_notification', handleChallengeNotification);
      socketUtil.disconnect();
    };
  }, []);

  useEffect(() => {
    const handleChallengeAccepted = (data: any) => {
      // Proveri da li je ovo challenge_accepted notifikacija
      if (
        data.type === 'NOTIFICATION' &&
        data.n_type === 'challenge_accepted'
      ) {
        const challengeAcceptedData = {
          ch_uuid: data.data?.ch_uuid || data.ch_uuid,
          url: data.data?.url || data.url,
          from_user_object: data.from_user_object || {
            name_first: data.data?.from_user_object?.name_first,
            name_last: data.data?.from_user_object?.name_last,
          },
        };

        const currentActivity = movexResource?.state?.activity?.activityType;
        const shouldShowNotification =
          // currentActivity === 'match' ||
          currentActivity === 'ailearn' ||
          currentActivity === 'review' ||
          currentActivity === 'puzzle';

        if (shouldShowNotification && challengeAcceptedData.from_user_object) {
          setChallengeAcceptedNotification(challengeAcceptedData);
        }
      }
    };

    setTimeout(() => {
      socketUtil.subscribe('tb_notification', handleChallengeAccepted);
    }, 5000);

    return () => {
      socketUtil.unsubscribe('tb_notification', handleChallengeAccepted);
    };
  }, [movexResource?.state?.activity?.activityType]);

  // useEffect(() => {
  //   console.log(
  //     '📬 challengeNotification state changed:',
  //     challengeNotification
  //   );
  // }, [challengeNotification]);

  // const params = useSearchParams();
  // const tokenParam = params.get('sessionToken');
  // console.log('tokenParam',tokenParam)
  const peerUsersMap = useMemo<PeerUsersMap>(() => {
    const allPeers = toDictIndexedBy(
      Object.values(participants),
      (p) => p.id,
      (p) => ({
        userId: p.id,
        userDisplayName: p.displayName,
      })
    );

    if (!userId) {
      return allPeers;
    }

    const { [userId]: removedMe, ...restOfPeers } = allPeers;

    return restOfPeers;
  }, [userId, participants]);

  const loadingScreen = (
    <div className="flex flex-1 items-center justify-center h-full w-full text-lg  divide-x animate-pulse">
      <span className="text-2xl pr-2">Loading...</span>
    </div>
  );

  const activityRender = invoke(() => {
    // This shouldn't really happen
    if (!userId) {
      return showLoading ? loadingScreen : null;
    }

    if (!movexResource) {
      return showLoading ? loadingScreen : null;
    }
    const { activity } = movexResource.state;
    const commonActivityProps = {
      userId,
      roomId: toResourceIdentifierObj(rid).resourceId,
      dispatch: movexResource.dispatch,
      participants,
      iceServers,
    } as const;

    if (activity.activityType === 'learn') {
      return (
        <LearnActivity
          {...commonActivityProps}
          remoteState={activity.activityState}
          dispatch={movexResource?.dispatch}
        />
      );
    }
    if (activity.activityType === 'ailearn') {
      return (
        <LearnAiActivity
          {...commonActivityProps}
          remoteState={activity.activityState}
          dispatch={movexResource?.dispatch}
        />
      );
    }
    if (activity.activityType === 'dailylesson') {
      if (!lessonLangReady) return loadingScreen;
      return (
        <DailyLessonActivity
          {...commonActivityProps}
          remoteState={activity.activityState}
          dispatch={movexResource?.dispatch}
        />
      );
    }
    if (activity.activityType === 'puzzle') {
      return (
        <PuzzleActivity
          {...commonActivityProps}
          remoteState={activity.activityState}
          dispatch={movexResource?.dispatch}
        />
      );
    }

    if (activity.activityType === 'review') {
      return (
        <ReviewActivity
          {...commonActivityProps}
          remoteState={activity.activityState}
          dispatch={movexResource?.dispatch}
        />
      );
    }

    if (activity.activityType === 'meetup') {
      return (
        <MeetupActivity
          {...commonActivityProps}
          remoteState={activity.activityState}
        />
      );
    }

    if (activity.activityType === 'match' && activity.activityState) {
      return (
        <MatchActivity
          {...commonActivityProps}
          remoteState={activity.activityState}
        />
      );
    }

    return null;
  });

  if (!userId) {
    return showLoading ? loadingScreen : null;
  }

  return (
    <PeerStreamingProvider
      groupId={toResourceIdentifierStr(rid)}
      clientUserId={userId}
      iceServers={iceServers}
      peerUsersMap={peerUsersMap}
    >
      {activityRender}
      {movex.status === 'disconnected' && (
        <Modal>You got disconnected. Refresh the page!</Modal>
      )}
      {movex.status === 'connectionError' && (
        <Modal>Cannot connect. Check your Internet Connection!</Modal>
      )}
      <div className="flex-center">
        {activity !== 'match' && (
          <ChallengeNotification
            challenge={challengeNotification}
            onAccept={(challengeUuid) => {
              setChallengeNotification(null);
            }}
            onDecline={() => {
              setChallengeNotification(null);
            }}
          />
        )}
        {/* Dodajte ChallengeAcceptedNotification za match, i ailearn */}
        {(activity === 'match' ||
          activity === 'review' ||
          activity === 'ailearn') && (
          <ChallengeAcceptedNotification
            challenge={challengeAcceptedNotification}
            onAccept={() => {
              setChallengeAcceptedNotification(null);
            }}
            onDecline={() => {
              setChallengeAcceptedNotification(null);
            }}
          />
        )}
      </div>
    </PeerStreamingProvider>
  );
};
