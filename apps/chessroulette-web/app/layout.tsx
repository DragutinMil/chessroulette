import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/react';
import { Metadata } from 'next';
import { Sora } from 'next/font/google';
import { AdsScript } from '../components/AdsScript';
import { RECORD_ENTRY_FROM_APP_SCRIPT } from '../components/Header/backToApp';
import { EEA_COUNTRY_CODES } from '../middleware';
import '../styles.css';

// Consent Mode v2 default - mora pre GTM-a i AdSense-a, Google CMP posle salje update po odgovoru
const CONSENT_DEFAULT_SCRIPT = `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('consent', 'default', { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted' });
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied', wait_for_update: 500, region: ${JSON.stringify([...EEA_COUNTRY_CODES])} });
  // izbor iz Outpost banera (sajt i web app), kolacic vazi za sve poddomene
  var outpostConsent = document.cookie.match(/(?:^|; )outpost_consent=(granted|denied)/);
  if (outpostConsent) gtag('consent', 'update', { ad_storage: outpostConsent[1], ad_user_data: outpostConsent[1], ad_personalization: outpostConsent[1], analytics_storage: outpostConsent[1] });
`;

// Google plutajuce dugme "Privacy and cookie settings" samo pri prvoj poseti - div bez id-a i klase sa shadow root-om; veliki prozor (.fc-consent-root) ne diramo
const FC_BUTTON_ONCE_SCRIPT = `
  (function () {
    var KEY = 'fcRevocationSeen';
    var seen = localStorage.getItem(KEY) === '1';
    var check = function () {
      Array.prototype.forEach.call(document.body.children, function (el) {
        if (el.tagName !== 'DIV' || el.id || el.className || !el.shadowRoot) return;
        if (seen) el.style.setProperty('display', 'none', 'important');
        else localStorage.setItem(KEY, '1');
      });
    };
    document.addEventListener('DOMContentLoaded', function () {
      new MutationObserver(check).observe(document.body, { childList: true });
      var tries = 0;
      var timer = setInterval(function () { check(); if (++tries >= 60) clearInterval(timer); }, 1000);
    });
  })();
`;

// next/font self-hosta fond i racuna fallback metrike (size-adjust) - eliminise FOUT skok
const sora = Sora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sora',
});

export const metadata: Metadata = {
  title: 'Home | Chessroulette',
  description: '',
};

export default function RootLayout({
  // Layouts must accept a children prop.
  // This will be populated with nested layouts or pages
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={sora.variable}>
      <head>
        <meta
          name="viewport"
          content="width=device-width,initial-scale=1.0,maximum-scale=1.0"
        />
        <script dangerouslySetInnerHTML={{ __html: CONSENT_DEFAULT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: FC_BUTTON_ONCE_SCRIPT }} />
        <script
          dangerouslySetInnerHTML={{ __html: RECORD_ENTRY_FROM_APP_SCRIPT }}
        />
        <AdsScript />
      </head>
      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MPCPHM7"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {children}
        <SpeedInsights />
        <script
          dangerouslySetInnerHTML={{
            __html: `
            (function(w,d,s,l,i){
              w[l]=w[l]||[];
              w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});
              var f=d.getElementsByTagName(s)[0],
                  j=d.createElement(s),
                  dl=l!='dataLayer'?'&l='+l:'';
              j.async=true;
              j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
              f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-MPCPHM7');
          `,
          }}
        />
      </body>

      {/* Simple Analytics */}
      <script
        data-collect-dnt="true"
        async
        src="https://scripts.simpleanalyticscdn.com/latest.js"
      />

      <Analytics />
    </html>
  );
}
