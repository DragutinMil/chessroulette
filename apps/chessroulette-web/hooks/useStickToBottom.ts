import { useCallback, useRef } from 'react';

const STICK_THRESHOLD_PX = 80;

// chat prati dno samo dok je korisnik na dnu - kad skroluje gore, typewriter ga vise ne vraca dole (na iOS-u to "zabode" skrol)
// kontejner ne sme imati scroll-smooth: animirani skrol salje usputne scroll evente i pogresno gasi pracenje
export const useStickToBottom = <T extends HTMLElement>() => {
  const ref = useRef<T>(null);
  const stickRef = useRef(true);

  const onScroll = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    stickRef.current =
      el.scrollHeight - el.scrollTop - el.clientHeight < STICK_THRESHOLD_PX;
  }, []);

  // force: nova poruka ili akcija korisnika - spusti na dno i kad je korisnik skrolovao gore
  const scrollToBottom = useCallback((force = false) => {
    const el = ref.current;
    if (!el || (!force && !stickRef.current)) return;
    el.scrollTop = el.scrollHeight - el.clientHeight;
    stickRef.current = true;
  }, []);

  const isStuckToBottom = useCallback(() => stickRef.current, []);

  return { ref, onScroll, scrollToBottom, isStuckToBottom };
};
