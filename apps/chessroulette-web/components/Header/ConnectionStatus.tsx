'use client';

import { MovexBoundResource, MovexConnection } from 'movex-react';
import { pluralize } from '@xmatter/util-kit';
import { Menu, Item, useContextMenu } from 'react-contexify';
import { config } from '@app/config';
import movexConfig from '@app/movex.config';
import { movexSubcribersToUserMap } from '../../providers/MovexProvider';
import { useRoomDetails } from '@app/modules/Room/hooks';

const MENU_ID = 'movex-participants-menu';

type Props = {
  showParticipantsCount?: boolean;
};

export default ({ showParticipantsCount = true }: Props) => {
  const { show } = useContextMenu({ id: MENU_ID });
  const roomDetails = useRoomDetails();

  if (!roomDetails?.roomId) {
    return null;
  }

  return (
    <MovexConnection
      render={({ status, client }) => (
        <div className="text-sm text-slate-300 text-right text-slate-600 items-end justify-end">
          <div className="flex gap-1 text-right justify-end">
            {status === 'connected' ? (
              <span className="flex gap-1 items-center ">
                <p className="hidden md:block">Connected </p>

                <span className="w-2 h-2 rounded-full bg-green-600 block" />
                {showParticipantsCount && roomDetails.roomId && (
                  <MovexBoundResource
                    movexDefinition={movexConfig}
                    rid={`room:${roomDetails.roomId}`}
                    render={({ boundResource: { subscribers } }) => {
                      const participants = Object.values(
                        movexSubcribersToUserMap(subscribers)
                      );
                      const participantsCount = participants.length;

                      // nowrap: kad "(2 users)" pukne u dva reda header poraste i u app-u izviri ispod nativnog headera
                      return (
                        <button
                          className="whitespace-nowrap"
                          onClick={(event) => show({ event })}
                        >
                          ({participantsCount}{' '}
                          {pluralize(!(participantsCount === 1), 'user')})
                          <Menu id={MENU_ID}>
                            {participants.map((p) => (
                              <Item key={p.id}>
                                {client.id === p.id
                                  ? `Me (${p.id})`
                                  : `${p.displayName || 'User'} (${p.id})`}
                              </Item>
                            ))}
                          </Menu>
                        </button>
                      );
                    }}
                  />
                )}
              </span>
            ) : (
              <span className="flex gap-1 items-center capitalize">
                {status}
                <span className="w-2 h-2 rounded-full bg-slate-600 block" />
              </span>
            )}
          </div>

          {config.DEBUG_MODE && (
            <div className="hidden md:block">Movex Client: {client?.id}</div>
          )}
        </div>
      )}
    />
  );
};
