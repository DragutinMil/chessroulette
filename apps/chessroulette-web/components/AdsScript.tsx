'use client';

import { useEffect } from 'react';

// Reads is-eea cookie (set by middleware) and injects the ads script client-side,
// keeping the layout free of dynamic server functions so it can stay static.
export function AdsScript() {
  useEffect(() => {
    const isEEA = document.cookie.includes('is-eea=true');

    const script = document.createElement('script');
    script.async = true;
    // EEA dobija samo Google CMP bez oglasa - bez njega consent ostaje denied i GA4 ne meri nikad
    script.src = isEEA
      ? 'https://fundingchoicesmessages.google.com/i/pub-8396293609153065?ers=1'
      : 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8396293609153065';
    if (!isEEA) script.crossOrigin = 'anonymous';
    document.head.appendChild(script);
  }, []);

  return null;
}
