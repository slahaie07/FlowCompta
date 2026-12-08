import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

/**
 * Bouton discret « retour en haut », visible seulement après défilement.
 * Sur mobile, il flotte au-dessus de la barre d'action fixe.
 */
export function BackToTop() {
  const { lang } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={lang === 'en' ? 'Back to top' : 'Retour en haut'}
      className="print-hide fixed bottom-24 right-4 sm:bottom-6 sm:right-6 z-[90] w-11 h-11 rounded-full border border-gold/40 bg-noir/90 backdrop-blur text-gold flex items-center justify-center shadow-lg hover:bg-gold hover:text-noir transition-colors focus-ring"
    >
      <ArrowUp size={18} />
    </button>
  );
}
