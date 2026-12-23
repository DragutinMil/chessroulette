'use client';
import { useEffect } from 'react';

const isTextField = (el: Element | null) =>
  !!el &&
  (el.tagName === 'INPUT' ||
    el.tagName === 'TEXTAREA' ||
    (el as HTMLElement).isContentEditable);

// Soba je fixed preko celog ekrana i dokument se nikad ne skroluje; skroluju se samo paneli unutra (chat).
// iOS (Safari i app WebView) pomeri dokument kad otvori tastaturu i posle zatvaranja (X / slanje u chat inputu)
// ga ponekad ne vrati: slika i dodir se raziđu, prevlacenje preko chata pogadja tablu/dugmad i skrol "zakoci".
// Zato: bez bounce-a cele strane, i dokument nazad na vrh cim nijedno polje nije u fokusu.
export const useLockRoomDocumentScroll = () => {
  useEffect(() => {
    const roots = [document.documentElement, document.body];
    const prevOverscroll = roots.map((el) => el.style.overscrollBehavior);
    roots.forEach((el) => (el.style.overscrollBehavior = 'none'));

    const vv = window.visualViewport;
    let raf = 0;
    // rAF: u focusout-u je activeElement privremeno body, i kad fokus samo prelazi u drugo polje
    const resetDocumentScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (isTextField(document.activeElement)) return;
        if (vv && vv.scale > 1.01) return;
        if (window.scrollY > 0 || window.scrollX > 0) window.scrollTo(0, 0);
      });
    };

    // focusout ne stigne kad se input ukloni dok je u fokusu - tad tastaturu zatvara iOS, pa hvata resize/scroll
    document.addEventListener('focusout', resetDocumentScroll);
    window.addEventListener('scroll', resetDocumentScroll, { passive: true });
    vv?.addEventListener('resize', resetDocumentScroll);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('focusout', resetDocumentScroll);
      window.removeEventListener('scroll', resetDocumentScroll);
      vv?.removeEventListener('resize', resetDocumentScroll);
      roots.forEach(
        (el, i) => (el.style.overscrollBehavior = prevOverscroll[i])
      );
    };
  }, []);
};
