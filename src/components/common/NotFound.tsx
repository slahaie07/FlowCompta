import { useNavigate } from 'react-router-dom';
import { ArrowLeft, FileText } from 'lucide-react';
import { Button } from '../ui/Button';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { useLanguage } from '../../hooks/useLanguage';
import { usePageMeta } from '../../hooks/usePageMeta';
import { CONFIG } from '../../lib/config';

/**
 * Page 404 sympathique : message clair, retour à l'accueil et accès direct
 * à la fiche nouveau client. Remplace l'ancienne redirection silencieuse.
 */
export function NotFound() {
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const isFr = lang === 'fr';

  usePageMeta({
    title: isFr ? 'Page introuvable (404) | ComptaFlow' : 'Page not found (404) | ComptaFlow',
    description: isFr
      ? 'Cette page n’existe pas. Retournez à l’accueil ou ouvrez votre dossier client en deux minutes.'
      : 'This page does not exist. Head back home or open your client file in two minutes.',
    lang: isFr ? 'fr' : 'en',
    robots: 'noindex, nofollow',
  });

  return (
    <div className="min-h-screen bg-noir text-ivoire font-sans selection:bg-gold selection:text-noir">
      <SiteHeader />
      <main className="max-w-3xl mx-auto px-6 pt-40 pb-24 text-center space-y-6">
        <p className="text-gold font-serif text-7xl md:text-8xl font-bold" aria-hidden="true">
          404
        </p>
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-ivoire">
          {isFr ? 'Cette page a pris le champ.' : 'This page is off the books.'}
        </h1>
        <p className="text-silver font-light leading-relaxed max-w-xl mx-auto">
          {isFr
            ? 'Le lien que vous avez suivi n’existe plus — ou n’a jamais existé. Pas de panique : vos chiffres, eux, sont toujours bien rangés.'
            : 'The link you followed no longer exists — or never did. No worries: your numbers are still neatly filed.'}
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <Button variant="gold" size="lg" onClick={() => navigate('/')} className="gap-2">
            <ArrowLeft size={16} />
            {isFr ? 'Retour à l’accueil' : 'Back to home'}
          </Button>
          <Button variant="secondary" size="lg" asChild className="glass-button border-gold/20">
            <a href={CONFIG.APP.INTAKE_FORM_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2">
              <FileText size={16} className="shrink-0" />
              {isFr ? 'Ouvrir mon dossier (2 min)' : 'Open my file (2 min)'}
            </a>
          </Button>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
