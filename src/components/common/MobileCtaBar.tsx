import { ArrowRight } from 'lucide-react';
import { CONFIG } from '../../lib/config';
import { useLanguage } from '../../hooks/useLanguage';
import { trackEvent } from '../../lib/trackEvent';

/**
 * Barre d'action fixe au bas de l'écran sur mobile seulement : le bouton
 * « Soumission gratuite » (fiche nouveau client) reste toujours visible.
 * Un espaceur de même hauteur évite que la barre couvre le bas de page.
 * Rendu uniquement sur les pages publiques (voir App.tsx).
 */
export function MobileCtaBar() {
  const { lang } = useLanguage();

  return (
    <>
      <div className="h-16 sm:hidden" aria-hidden="true" />
      <div className="print-hide fixed bottom-0 inset-x-0 z-[95] sm:hidden border-t border-gold/25 bg-noir/95 backdrop-blur-xl px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <a
          href={CONFIG.APP.INTAKE_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('intake_click', { source: 'mobile_cta_bar', lang })}
          className="flex items-center justify-center gap-2 w-full rounded-2xl bg-gold text-noir font-bold text-sm uppercase tracking-widest py-3.5 focus-ring"
        >
          {lang === 'en' ? 'Free quote' : lang === 'ar' ? 'عرض سعر مجاني' : 'Soumission gratuite'}
          <ArrowRight size={16} />
        </a>
      </div>
    </>
  );
}
