import { useCallback, useEffect, useRef, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { financialMoodService } from '../../services/financialMoodService';
import MoodFaceIcon from './MoodFaceIcon';
import HelpTip from '../ui/HelpTip';
import { HELP } from '../../content/helpContent';
import useLiveRefresh from '../../hooks/useLiveRefresh';
import { onFinancesChanged } from '../../utils/financesEvents';
import { usePreferences } from '../../context/PreferencesContext';

const TIER_STYLE = {
  GOOD: 'border-2 border-emerald-500/50 bg-emerald-400/20 text-blue-900 dark:text-blue-100',
  MEDIUM: 'border-2 border-amber-400/50 bg-amber-400/20 text-blue-900 dark:text-blue-100',
  LOW: 'border-2 border-red-500/50 bg-red-400/20 text-blue-900 dark:text-blue-100',
};

const TIER_DOT = {
  GOOD: 'bg-emerald-400',
  MEDIUM: 'bg-amber-500 dark:bg-amber-400',
  LOW: 'bg-red-400',
};

const MOOD_TEXT = {
  HEALTHY: 'text-emerald-500 dark:text-emerald-400',
  ON_TRACK: 'text-orange-500 dark:text-amber-400',
  NEEDS_ATTENTION: 'text-red-500 dark:text-red-400',
};

export default function ProfileMoodFace() {
  const { t } = usePreferences();
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const defaultMood = {
    level: 'ON_TRACK',
    score: 50,
    maxScore: 100,
    statusTitle: '—',
    statusDescription: t('mood.loading'),
    factors: [],
  };
  const [mood, setMood] = useState(defaultMood);

  const loadMood = useCallback(async (options = {}) => {
    const { silent = false } = options;
    try {
      const { data } = await financialMoodService.getMood();
      setMood(data);
    } catch {
      setMood({
        level: 'ON_TRACK',
        score: 50,
        maxScore: 100,
        statusTitle: '—',
        statusDescription: t('mood.error'),
        factors: [],
      });
    } finally {
      if (!silent) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    loadMood();
  }, [loadMood]);

  useLiveRefresh(
    () => loadMood({ silent: true }),
    { intervalMs: 6000 },
  );

  useEffect(() => onFinancesChanged(() => loadMood({ silent: true })), [loadMood]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (loading) {
    return (
      <div className="w-8 h-8 flex items-center justify-center">
        <Loader2 size={14} className="animate-spin text-amber-400/70" />
      </div>
    );
  }

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-1.5 min-h-8 px-1.5 rounded-full hover:bg-white/5 transition-colors"
        aria-label={t('layout.financialHealth')}
      >
        <MoodFaceIcon level={mood.level} size={26} />
        <span className={`text-xs font-semibold hidden sm:inline ${MOOD_TEXT[mood.level] || MOOD_TEXT.ON_TRACK}`}>
          {mood.score}/{mood.maxScore}
        </span>
      </button>

      {open && (
        <div className="fixed inset-x-0 top-[97px] bottom-0 z-50 flex flex-col bg-[#0f2543] border-t border-[#284567] shadow-2xl md:left-auto md:right-6 md:top-[53px] md:bottom-auto md:w-[26rem] md:max-h-[75vh] md:rounded-b-xl md:border md:overflow-hidden">
          <div className="px-4 py-3 border-b border-[#284567] shrink-0">
            <div className="flex items-center gap-3">
              <MoodFaceIcon level={mood.level} size={32} />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-100">
                  {['HEALTHY', 'ON_TRACK', 'NEEDS_ATTENTION'].includes(mood.level)
                    ? t(`mood.status.${mood.level}.title`)
                    : mood.statusTitle}
                </p>
                <p className="text-xs text-amber-300">{t('mood.scoreLabel', { score: mood.score, max: mood.maxScore })}</p>
              </div>
              <HelpTip title={HELP.mood.title} body={HELP.mood.body} align="right" />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto min-h-0 p-4 space-y-4">
            <p className="text-sm text-slate-300 leading-relaxed">
              {['HEALTHY', 'ON_TRACK', 'NEEDS_ATTENTION'].includes(mood.level)
                ? t(`mood.status.${mood.level}.description`)
                : mood.statusDescription}
            </p>

            <div className="space-y-2">
              <p className="text-xs uppercase tracking-wide text-slate-500">{t('mood.factorDetail')}</p>
              {(mood.factors || []).map((factor) => (
                <div
                  key={factor.key}
                  className={`rounded-lg border px-3 py-2.5 ${TIER_STYLE[factor.tier] || TIER_STYLE.MEDIUM}`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className={`w-2 h-2 rounded-full shrink-0 ${TIER_DOT[factor.tier]}`} />
                      <p className="text-sm font-medium truncate">
                        {['INCOME_BALANCE', 'GROUP_EXPENSES', 'GOALS', 'LIMITS'].includes(factor.key)
                          ? t(`mood.factor.${factor.key}`)
                          : factor.label}
                      </p>
                    </div>
                    <p className="text-xs font-semibold shrink-0">
                      {factor.points}/{factor.maxPoints} pts
                    </p>
                  </div>
                  <p className="text-xs leading-relaxed opacity-90 pl-4">{factor.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
