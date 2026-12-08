import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Calculator } from 'lucide-react';
import { calculateTaxFromNet, formatMoney, type ProvinceCode } from '../../lib/financeUtils';
import { CANADIAN_REGIONS } from '../../lib/canadaNetwork';
import { useLanguage } from '../../hooks/useLanguage';

const parseAmount = (raw: string): number => {
  const value = parseFloat(raw.replace(/\s/g, '').replace(',', '.'));
  return Number.isFinite(value) && value > 0 ? value : 0;
};

/**
 * Mini-calculatrice de taxes compacte pour l'accueil : montant avant taxes
 * → détail des taxes et total. Québec par défaut (TPS 5 % + TVQ 9,975 %).
 * L'outil complet, toutes provinces et modes, vit à /calculateur-taxes.
 */
export function MiniTaxCalculator() {
  const { lang } = useLanguage();
  const navigate = useNavigate();
  const isFr = lang === 'fr';
  const langKey: 'fr' | 'en' = isFr ? 'fr' : 'en';

  const [amountInput, setAmountInput] = useState('100');
  const [province, setProvince] = useState<ProvinceCode>('QC');

  const result = useMemo(
    () => calculateTaxFromNet(parseAmount(amountInput), province),
    [amountInput, province],
  );

  return (
    <section className="py-16 bg-noir relative overflow-hidden" aria-label={isFr ? 'Mini-calculatrice de taxes' : 'Mini tax calculator'}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="rounded-3xl border border-gold/20 bg-white/[0.02] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/25 flex items-center justify-center text-gold">
              <Calculator size={18} aria-hidden />
            </span>
            <div>
              <h2 className="text-xl font-serif font-bold text-ivoire">
                {isFr ? 'Mini-calculatrice de taxes' : 'Mini tax calculator'}
              </h2>
              <p className="text-xs text-slate-400 font-light">
                {isFr
                  ? 'Un montant avant taxes, vos taxes et le total — en direct.'
                  : 'An amount before taxes, your taxes and the total — live.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="mini-tax-amount" className="block text-xs font-mono uppercase tracking-wider text-slate-400">
                  {isFr ? 'Montant avant taxes' : 'Amount before taxes'}
                </label>
                <div className="relative">
                  <input
                    id="mini-tax-amount"
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    value={amountInput}
                    onChange={(e) => setAmountInput(e.target.value.replace(/[^0-9.,]/g, ''))}
                    className="w-full bg-black/50 border border-gold/25 focus:border-gold rounded-xl py-3 px-4 pr-10 text-2xl font-mono focus:outline-none focus:ring-1 focus:ring-gold text-ivoire transition-all"
                    placeholder="0"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 font-mono text-lg text-gold">$</span>
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="mini-tax-province" className="block text-xs font-mono uppercase tracking-wider text-slate-400">
                  {isFr ? 'Province ou territoire' : 'Province or territory'}
                </label>
                <select
                  id="mini-tax-province"
                  value={province}
                  onChange={(e) => setProvince(e.target.value as ProvinceCode)}
                  className="w-full bg-black/50 border border-gold/25 focus:border-gold rounded-xl py-3 px-4 font-mono text-sm focus:outline-none focus:ring-1 focus:ring-gold text-ivoire transition-all appearance-none cursor-pointer"
                >
                  {Object.entries(CANADIAN_REGIONS).map(([code, reg]) => (
                    <option key={code} value={code} className="bg-noir text-ivoire">
                      {isFr ? reg.nameFr : reg.nameEn} ({code}) — {isFr ? reg.taxLabelFr : reg.taxLabelEn}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-3 font-mono text-sm p-5 rounded-2xl bg-black/30 border border-white/5" aria-live="polite">
              <div className="flex justify-between border-b border-white/5 pb-2.5">
                <span className="text-slate-400">{isFr ? 'Avant taxes' : 'Before taxes'}</span>
                <span className="text-ivoire">{formatMoney(result.net, langKey)}</span>
              </div>
              {result.lines.map((line) => (
                <div key={line.kind} className="flex justify-between border-b border-white/5 pb-2.5">
                  <span className="text-slate-400">
                    {isFr ? line.labelFr : line.labelEn} ({isFr ? line.rateLabelFr : line.rateLabelEn})
                  </span>
                  <span className="text-ivoire">+{formatMoney(line.amount, langKey)}</span>
                </div>
              ))}
              <div className="flex justify-between items-baseline pt-1">
                <span className="text-gold font-serif text-base font-bold">{isFr ? 'Total' : 'Total'}</span>
                <span className="text-gold font-serif text-xl font-bold">{formatMoney(result.gross, langKey)}</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => navigate('/calculateur-taxes')}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gold hover:underline focus-ring"
          >
            {isFr ? 'Calculateur complet, toutes les provinces' : 'Full calculator, every province'}
            <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </section>
  );
}
