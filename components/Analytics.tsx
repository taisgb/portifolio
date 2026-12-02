'use client';

import { useEffect } from 'react';
import Script from 'next/script';

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

/**
 * Google Analytics 4, ligado só quando NEXT_PUBLIC_GA_ID existe no build.
 * Consent Mode: começa com armazenamento negado (sem cookies). Para medir com cookies,
 * é preciso um aviso de consentimento que chame gtag('consent', 'update', ...).
 *
 * Eventos de contato: qualquer elemento com data-track="whatsapp|email|phone|cta-servicos"
 * dispara o evento generate_lead (ou select_content, nos CTAs) no dataLayer, sempre.
 */
export default function Analytics({ gaId }: { gaId: string }) {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const el = (event.target as Element | null)?.closest<HTMLElement>('[data-track]');
      if (!el) return;
      const method = el.dataset.track || 'unknown';
      const isLead = method === 'whatsapp' || method === 'email' || method === 'phone';
      const payload = isLead
        ? { event: 'generate_lead', method, page_path: location.pathname }
        : { event: 'select_content', content_type: method, page_path: location.pathname };
      (window.dataLayer = window.dataLayer || []).push(payload);
      if (window.gtag) {
        const { event: name, ...params } = payload;
        window.gtag('event', name, params);
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  if (!gaId) return null;
  return (
    <>
      <Script id="ga-consent" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
gtag('js',new Date());gtag('config','${gaId}');`}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
    </>
  );
}
