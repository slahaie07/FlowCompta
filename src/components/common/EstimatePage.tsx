import { useEffect } from 'react';
import { PricingQuestionnaire } from './PricingQuestionnaire';
import { FreeDiagnosticSection } from './FreeDiagnosticSection';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { useLanguage } from '../../hooks/useLanguage';
import { usePageMeta } from '../../hooks/usePageMeta';
import { SITE } from '../../lib/canadaNetwork';
import { CONFIG } from '../../lib/config';
import { trackEventOnce } from '../../lib/trackEvent';

export function EstimatePage() {
  const { lang } = useLanguage();
  const isFr = lang === 'fr';

  useEffect(() => {
    trackEventOnce('estimate_view', { lang });
  }, [lang]);

  usePageMeta({
    title: isFr
      ? 'Estimation gratuite de tenue de livres | ComptaFlow'
      : 'Free Bookkeeping Estimate | ComptaFlow',
    description: isFr
      ? 'Obtenez une estimation gratuite et personnalisée pour vos services de tenue de livres, taxes et paie au Canada. Réponse rapide, sans engagement.'
      : 'Get a free, personalized estimate for your bookkeeping, tax and payroll services in Canada. Fast response, no commitment.',
    lang: isFr ? 'fr' : 'en',
    canonical: `${SITE.url}/estimate`,
  });

  return (
    <div className="min-h-screen bg-noir text-ivoire">
      <SiteHeader />
      <div className="max-w-3xl mx-auto px-6 pt-32 pb-32">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-ivoire text-center mb-6">
          {isFr ? 'Estimez votre forfait en 1 minute' : 'Estimate your plan in 1 minute'}
        </h1>
        <p className="flex justify-center mb-10">
          <span className="inline-flex items-center gap-2 border border-gold/30 bg-gold/[0.06] rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-widest text-gold/90">
            {isFr ? 'Réponse en moins de 24 h ouvrables' : 'Reply within 24 business hours'}
          </span>
        </p>
        <PricingQuestionnaire showSignupCta />
        <FreeDiagnosticSection />
        <p className="mt-10 pt-8 border-t border-white/5 text-center text-sm text-silver font-light leading-relaxed">
          {isFr ? 'Vous préférez nous écrire directement ? Écrivez à ' : 'Prefer to write to us directly? Email '}
          <a href={`mailto:${CONFIG.APP.SUPPORT_EMAIL}`} className="text-gold hover:underline whitespace-nowrap">
            {CONFIG.APP.SUPPORT_EMAIL}
          </a>
          {isFr ? ' ou textez-nous au ' : ' or text us at '}
          <a href="sms:+18736552473" className="text-gold hover:underline whitespace-nowrap">
            873-655-2473
          </a>
          {isFr
            ? ' — réponse écrite sous 4 h ouvrables, sans aucun appel requis.'
            : ' — written reply within 4 business hours, no phone call required.'}
        </p>
      </div>
      <SiteFooter />
    </div>
  );
}
