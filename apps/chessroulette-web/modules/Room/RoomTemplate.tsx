'use client';
import Header from '../../components/Header/Header';
import { RoomSideMenu } from './components/RoomSideMenu';
import { OnboardingWidget } from '../Onboarding';
import { ActivityState } from './activities/movex';
import { type CustomSession } from '@app/services/Auth';
import { useEffect, useState } from 'react';
import { useLockRoomDocumentScroll } from '@app/hooks/useLockRoomDocumentScroll';

type Props = React.PropsWithChildren & {
  activity: ActivityState['activityType'];
  roomId?: string;
  contentClassname?: string;
  themeName?: string;
  session?: CustomSession;
};

const SOLO_ACTIVITIES: Props['activity'][] = [
  'dailylesson',
  'puzzle',
  'ailearn',
  'review',
];

export const RoomTemplate = (props: Props) => {
  const [isOutpost, setIsOutpost] = useState(false);
  useLockRoomDocumentScroll();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setIsOutpost(window.location.href.includes('theme=op'));
    }
  }, []);
  return (
    <div
      className={`
    flex
    h-screen w-screen
    ${
      // lekcija: vidljiva visina (100vh je na iOS Safari-ju visi od ekrana, dno chata ode ispod trake)
      props.activity === 'dailylesson'
        ? 'supports-[height:100dvh]:h-[100dvh]'
        : ''
    }
    ${props.activity === 'match' ? 'fixed top-0 left-0' : 'fixed top-0 left-0'}
  `}
      style={{
        background: isOutpost
          ? 'linear-gradient(112.99deg, #07DA63 -68.31%, #000000 23.1%, #01160A 73.92%, #06B251 154.15%)'
          : 'linear-gradient(112.99deg, #07DA63 -68.31%, #000000 23.1%, #01160A 73.92%, #06B251 154.15%)',
      }}
    >
      <div className="flex flex-col flex-1 ">
        <Header
          themeName={props.themeName}
          showSoundToggle
          // "Connected (1 user)" samo gde ima vise ljudi (partija, cas, meetup); u lekciji, puzzli, AI coach-u i review-u je korisnik sam
          showConnectionStatus={!SOLO_ACTIVITIES.includes(props.activity)}
          // u partiji bez "(2 users)": igraci znaju ko je tu, a tekst je dizao header koji onda izviri ispod nativnog u app-u
          showParticipantsCount={props.activity !== 'match'}
        />
        <div
          className={`
           ml-[max(env(safe-area-inset-left),0.5rem)]
           mr-[max(env(safe-area-inset-right),0.5rem)]
           mb-0 md:mb-[max(env(safe-area-inset-right),2rem)]
           md:mt-2
           mt-0
           flex-1 relative
           ${
             // Whole-screen scroll for review on mobile — disabled for now,
             // still deciding on the best approach (see ReviewActivity.tsx).
             // props.activity === 'review'
             //   ? 'overflow-y-auto no-scrollbar md:overflow-hidden'
             //   : 'overflow-hidden'
             'overflow-hidden'
           }
           ${props.contentClassname}`}
        >
          <div
            className={
              // props.activity === 'review'
              //   ? 'md:absolute md:inset-0'
              //   : 'absolute inset-0'
              'absolute inset-0'
            }
          >
            {props.children}
          </div>
        </div>
      </div>
      <menu
        className={`
          ${
            props.activity === 'match' ||
            props.activity === 'review' ||
            props.activity === 'puzzle' ||
            props.activity === 'ailearn' ||
            props.activity === 'dailylesson'
              ? 'md:hidden'
              : 'md:block'
          }
         hidden  bg-indigo-1300 flex-0 flex flex-col p-2 `}
      >
        <OnboardingWidget session={props.session} />
        <div className="pb-6 border-b border-slate-500 mb-4 " />
        {props.roomId && (
          <RoomSideMenu roomId={props.roomId} activity={props.activity} />
        )}
      </menu>
    </div>
  );
};
