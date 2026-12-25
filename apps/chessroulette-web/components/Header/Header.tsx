'use client';
import Link from 'next/link';
import { Logo } from '@app/components/Logo';
import { CustomSession } from '@app/services/Auth';
import ConnectionStatus from './ConnectionStatus';
import Image from 'next/image';
import GithubLogo from './assets/github-mark-white.svg';
import DiscordLogo from './assets/discord-icon-svgrepo-com.svg';
import { useRouter } from 'next/navigation';
import { HeaderUserActions } from './HeaderUserActions';
import { SoundToggle } from './SoundToggle';
import { lessonsReturnUrl } from '@app/modules/Room/activities/Puzzle/util';
import { goBackToApp } from './backToApp';
// import { useEffect } from 'react';
// import Cookies from 'js-cookie';
type Props = {
  themeName?: string;
  showConnectionStatus?: boolean;
  showParticipantsCount?: boolean;
  showSoundToggle?: boolean;
  showOnboarding?: boolean;
  session?: CustomSession;
  /** Vatrica, zvonce i profil (linkovi ka Web App-u), za sada samo na listi lekcija. */
  showUserActions?: boolean;
};

export default (props: Props) => {
  const router = useRouter();
  return (
    <header
      className=" 
      pl-[max(env(safe-area-inset-left),1.5rem)]
      pr-[max(env(safe-area-inset-right),1.5rem)]
      pt-2 md:pt-[max(env(safe-area-inset-top),1rem)]
      pb-0 md:pb-[1rem] 
      flex justify-between "
    >
      <div
        className="flex justify-center items-center"
        onClick={() => {
          goBackToApp(() =>
            router.push(
              lessonsReturnUrl() ?? 'https://app.outpostchess.com/online-list'
            )
          );
        }}
      >
        <svg
          className="md:hidden flex relative -left-3 cursor-pointer"
          xmlns="http://www.w3.org/2000/svg"
          height="24px"
          viewBox="0 -960 960 960"
          width="24px"
          fill="#FFFFFF"
        >
          <path d="m313-440 224 224-57 56-320-320 320-320 57 56-224 224h487v80H313Z" />
        </svg>
        <Logo themeName={props.themeName} />
      </div>

      <div className="flex gap-6 items-center justify-end">
        {props.showSoundToggle && <SoundToggle />}

        {props.showConnectionStatus && (
          <ConnectionStatus
            showParticipantsCount={props.showParticipantsCount ?? true}
          />
        )}

        {props.showUserActions && <HeaderUserActions />}

        {props.showOnboarding && (
          <>
            <Link
              href="https://github.com/movesthatmatter/chessroulette"
              target="_blank"
              title="GitHub"
              className="hover:opacity-80"
            >
              <Image src={GithubLogo} alt="Github" width={24} />
            </Link>
            <Link
              href="https://discord.gg/hudVbHH4m8"
              target="_blank"
              title="Discord"
              className="hover:opacity-80"
            >
              <Image src={DiscordLogo} alt="Discord" width={24} />
            </Link>
          </>
        )}

        {/* {props.showOnboarding && <OnboardingWidget session={props.session} />} */}
      </div>
    </header>
  );
};
