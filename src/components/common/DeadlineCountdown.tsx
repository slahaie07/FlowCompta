import { useMemo } from 'react';
import { CalendarClock } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

interface FiscalDeadline {
  /** Mois en base 0 (0 = janvier). */
  month: number;
  day: number;
  fr: string;
  en: string;
  ar: string;
}

/** Échéances fiscales annuelles récurrentes (particuliers et autonomes). */
const FISCAL_DEADLINES: FiscalDeadline[] = [
  { month: 2, day: 15, fr: 'acomptes provisionnels', en: 'quarterly instalments', ar: 'الأقساط الفصلية' },
  { month: 3, day: 30, fr: 'impôts des particuliers — paiement et production', en: 'personal taxes — payment & filing', ar: 'ضرائب الأفراد — الدفع والإيداع' },
  { month: 5, day: 15, fr: 'acomptes provisionnels et impôts des travailleurs autonomes — production', en: 'quarterly instalments & self-employed taxes — filing', ar: 'الأقساط الفصلية وضرائب العاملين لحسابهم — الإيداع' },
  { month: 8, day: 15, fr: 'acomptes provisionnels', en: 'quarterly instalments', ar: 'الأقساط الفصلية' },
  { month: 11, day: 15, fr: 'acomptes provisionnels', en: 'quarterly instalments', ar: 'الأقساط الفصلية' },
];

function nextDeadline(now: Date): { date: Date; deadline: FiscalDeadline; days: number } {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let best: { date: Date; deadline: FiscalDeadline } | null = null;

  for (const year of [now.getFullYear(), now.getFullYear() + 1]) {
    for (const deadline of FISCAL_DEADLINES) {
      const date = new Date(year, deadline.month, deadline.day);
      if (date >= today && (!best || date < best.date)) {
        best = { date, deadline };
      }
    }
  }

  const found = best as { date: Date; deadline: FiscalDeadline };
  const days = Math.round((found.date.getTime() - today.getTime()) / 86_400_000);
  return { ...found, days };
}

/**
 * Petit compte à rebours discret vers la prochaine échéance fiscale
 * (acomptes trimestriels, 30 avril, 15 juin), calculé en JavaScript.
 */
export function DeadlineCountdown() {
  const { lang } = useLanguage();
  const { date, deadline, days } = useMemo(() => nextDeadline(new Date()), []);

  const locale = lang === 'en' ? 'en-CA' : lang === 'ar' ? 'ar-CA' : 'fr-CA';
  const dateLabel = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long' }).format(date);
  const name = lang === 'en' ? deadline.en : lang === 'ar' ? deadline.ar : deadline.fr;

  const when =
    days === 0
      ? lang === 'en'
        ? 'today'
        : lang === 'ar'
          ? 'اليوم'
          : "aujourd'hui"
      : days === 1
        ? lang === 'en'
          ? 'tomorrow'
          : lang === 'ar'
            ? 'غداً'
            : 'demain'
        : lang === 'en'
          ? `in ${days} days`
          : lang === 'ar'
            ? `خلال ${days} يوم`
            : `dans ${days} jours`;

  return (
    <p className="inline-flex flex-wrap items-center justify-center gap-2 text-xs text-slate-400">
      <CalendarClock size={14} className="text-gold shrink-0" aria-hidden />
      <span>
        {lang === 'en' ? 'Next tax deadline: ' : lang === 'ar' ? 'الاستحقاق الضريبي القادم: ' : 'Prochaine échéance fiscale : '}
        <span className="text-silver font-semibold">
          {dateLabel} — {name}
        </span>{' '}
        · {when}
      </span>
    </p>
  );
}
