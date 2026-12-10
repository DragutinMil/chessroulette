import { Metadata } from 'next';
import { cookies } from 'next/headers';
import Header from '../../components/Header/Header';
import { DailyLessonsSection } from '../../modules/Home/DailyLessonsSection';
import { LESSON_DATABASE_3 } from '../../modules/Room/activities/DailyLesson/lessonDatabase';
import {
  loadLessonLang,
  parseLang,
  translateLesson,
  trList,
} from '../../modules/Room/activities/DailyLesson/lessonI18n';
import { authOptions } from '../../services/Auth';
import { getCustomServerSession } from '../../services/Auth/getCustomServerSession';
import { metadata as rootMetadata } from '../page';

export const metadata: Metadata = {
  title: `Lessons 1200-1600 | ${rootMetadata.title}`,
};

export default async function Lessons3Page() {
  const session = await getCustomServerSession(authOptions);
  // isti kolacic `lang` kao u lekciji (postavlja ga middleware iz ?lang=)
  const lang = parseLang(cookies().get('lang')?.value);
  await loadLessonLang(lang);
  return (
    <>
      {/* lekcije se otvaraju sa theme=op, pa i stranica nosi Outpost izgled.
          Desktop: header zakucan na vrhu, traka preko cele sirine (zato je van
          container-a), poluprovidna da se gradient pozadine nazire.
          Na telefonu header crta DailyLessonsSection u zakucanom delu na vrhu. */}
      <div className="hidden md:block sticky top-0 z-30 bg-black/60 backdrop-blur-md">
        <div className="container mx-auto">
          <Header themeName="op" session={session} showUserActions />
        </div>
      </div>
      <div className="flex flex-col h-full container mx-auto">
        <DailyLessonsSection
          lessons={LESSON_DATABASE_3.map((l) => translateLesson(l, lang))}
          levelLabel={trList(lang, 'Level 1200–1600')}
          lang={lang}
          mobileHeader={<Header themeName="op" session={session} />}
        />
      </div>
    </>
  );
}
