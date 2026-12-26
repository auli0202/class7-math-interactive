import React from 'react';
import {
  Sparkles,
  BookOpen,
  GraduationCap,
  CheckCircle2,
  Target,
  Flame,
  Star,
  Award,
  Crown,
  Triangle,
  Trophy,
  Zap,
  Volume2,
  VolumeX,
  Lock,
} from 'lucide-react';
import type { ChapterData } from '../data/types';
import { computeBadges, DAILY_GOAL_XP, getLevelInfo, type RewardStats } from '../utils/rewards';
import { toBnDigits } from '../utils/bn';

const BadgeIcon: React.FC<{ name: string; className?: string }> = ({ name, className = 'h-5 w-5' }) => {
  switch (name) {
    case 'Sparkles': return <Sparkles className={className} />;
    case 'BookOpen': return <BookOpen className={className} />;
    case 'GraduationCap': return <GraduationCap className={className} />;
    case 'CheckCircle2': return <CheckCircle2 className={className} />;
    case 'Target': return <Target className={className} />;
    case 'Flame': return <Flame className={className} />;
    case 'Star': return <Star className={className} />;
    case 'Award': return <Award className={className} />;
    case 'Crown': return <Crown className={className} />;
    case 'Triangle': return <Triangle className={className} />;
    case 'Trophy': return <Trophy className={className} />;
    case 'Zap': return <Zap className={className} />;
    default: return <Star className={className} />;
  }
};

interface RewardsPageProps {
  stats: RewardStats;
  chapters: ChapterData[];
  soundOn: boolean;
  onToggleSound: () => void;
  onClaimDailyBonus?: () => void;
  dailyBonusClaimed: boolean;
}

export const RewardsPage: React.FC<RewardsPageProps> = ({
  stats,
  chapters,
  soundOn,
  onToggleSound,
  onClaimDailyBonus,
  dailyBonusClaimed,
}) => {
  const levelInfo = getLevelInfo(stats.xp);
  const badges = computeBadges(stats, chapters);
  const unlockedCount = badges.filter((b) => b.unlocked).length;
  const dailyPct = Math.min(100, Math.round((stats.todayXp / DAILY_GOAL_XP) * 100));
  const dailyReady = stats.todayXp >= DAILY_GOAL_XP && !dailyBonusClaimed;

  return (
    <div className="space-y-6 pb-20">
      {/* Hero Level Card */}
      <section
        className="relative overflow-hidden rounded-3xl border-2 border-[#141e30] bg-[#14233d] bg-gradient-to-br from-[#14233d] via-[#4c1d95] to-[#0a685e] p-6 sm:p-8 text-white shadow-[5px_5px_0px_#141e30] dark:border-amber-300"
        style={{ backgroundColor: '#14233d', backgroundImage: 'linear-gradient(135deg, #14233d 0%, #4c1d95 52%, #0a685e 100%)' }}
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/60 bg-amber-400/20 px-3 py-1 text-xs font-extrabold text-amber-200">
              <Crown className="h-3.5 w-3.5" /> লেভেল {toBnDigits(levelInfo.level)} • {levelInfo.titleBn}
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold font-display text-white">
              তোমার অর্জন ও পুরস্কার
            </h1>
            <p className="text-sm font-medium text-amber-50">
              প্রতিটি পাঠ শেষ, উদাহরণ অনুশীলন ও সঠিক সমাধানে XP পাও, লেভেল বাড়াও এবং ১২টি বিশেষ ব্যাজ আনলক করো!
            </p>
          </div>

          <button
            onClick={onToggleSound}
            className="inline-flex items-center gap-1.5 rounded-xl border-2 border-white/60 bg-white/10 px-3.5 py-2 text-xs font-bold text-white hover:bg-white/20 cursor-pointer"
          >
            {soundOn ? <Volume2 className="h-4 w-4 text-amber-300" /> : <VolumeX className="h-4 w-4" />}
            <span>{soundOn ? 'শব্দ চালু' : 'শব্দ বন্ধ'}</span>
          </button>
        </div>

        {/* XP Progress to Next Level */}
        <div className="mt-6 rounded-2xl bg-black/25 p-4 border border-white/20">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-bold mb-2">
            <span>মোট XP: <strong className="text-amber-300">{toBnDigits(stats.xp)}</strong></span>
            <span>পরবর্তী লেভেল: {toBnDigits(levelInfo.nextXp)} XP ({toBnDigits(levelInfo.progressPct)}%)</span>
          </div>
          <div className="h-3.5 w-full overflow-hidden rounded-full bg-white/20">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-300 via-yellow-400 to-emerald-400 transition-all duration-500"
              style={{ width: `${levelInfo.progressPct}%` }}
            />
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          {[
            { label: 'দৈনিক স্ট্রিক', val: `${toBnDigits(stats.streak)} দিন` },
            { label: 'পড়া পাঠ', val: toBnDigits(stats.readLessonIds.length) },
            { label: 'সমাধানকৃত প্রশ্ন', val: toBnDigits(stats.solvedIds.length) },
            { label: 'ব্যাজ অর্জন', val: `${toBnDigits(unlockedCount)}/${toBnDigits(badges.length)}` },
          ].map((s) => (
            <div key={s.label} className="rounded-xl bg-white/12 p-3 border border-white/15">
              <div className="serif-numeral text-2xl font-extrabold text-amber-300 leading-none">{s.val}</div>
              <div className="mt-1 text-xs font-bold text-white">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Daily Goal Card */}
      <section className="atelier-card rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-2">
            <Flame className="h-5 w-5 text-[#ea580c]" />
            <h2 className="text-lg font-extrabold text-ink">আজকের লক্ষ্য ({toBnDigits(DAILY_GOAL_XP)} XP)</h2>
          </div>
          <p className="text-xs font-semibold text-ink-2">
            আজ অর্জন করেছ: <strong>{toBnDigits(stats.todayXp)} / {toBnDigits(DAILY_GOAL_XP)} XP</strong> — লক্ষ্য পূরণে অতিরিক্ত <strong>+২০ XP বোনাস!</strong>
          </p>
          <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
            <div
              className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400 transition-all duration-500"
              style={{ width: `${dailyPct}%` }}
            />
          </div>
        </div>
        <div className="shrink-0">
          {dailyBonusClaimed ? (
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-extrabold text-white">
              <CheckCircle2 className="h-4 w-4" /> বোনাস নেওয়া হয়েছে!
            </span>
          ) : dailyReady ? (
            <button
              onClick={onClaimDailyBonus}
              className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#141e30] bg-amber-400 px-4 py-2.5 text-xs font-extrabold text-[#141e30] shadow-[3px_3px_0px_#141e30] hover:bg-amber-300 cursor-pointer animate-pulse"
            >
              <Trophy className="h-4 w-4" /> +২০ XP বোনাস নাও!
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--paper-border)] bg-[var(--paper-subtle)] px-4 py-2.5 text-xs font-bold text-ink-2">
              আর {toBnDigits(Math.max(0, DAILY_GOAL_XP - stats.todayXp))} XP বাকি
            </span>
          )}
        </div>
      </section>

      {/* XP Rules Mini Guide */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'পাঠ পড়া শেষ', xp: '+৫ XP', color: '#0284c7' },
          { label: 'উদাহরণ সম্পন্ন', xp: '+৩ XP', color: '#0a685e' },
          { label: 'অনুশীলনী সমাধান', xp: '+১০ XP', color: '#059669' },
          { label: 'কুইজ সঠিক উত্তর', xp: '+১৫ XP', color: '#7c3aed' },
        ].map((item) => (
          <div key={item.label} className="atelier-card rounded-2xl p-3.5 text-center">
            <div className="text-lg font-extrabold" style={{ color: item.color }}>{item.xp}</div>
            <div className="text-xs font-bold text-ink-2">{item.label}</div>
          </div>
        ))}
      </section>

      {/* Badges Grid */}
      <section className="space-y-3">
        <h2 className="text-2xl font-extrabold text-ink">অর্জন ব্যাজসমূহ ({toBnDigits(unlockedCount)}/{toBnDigits(badges.length)})</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {badges.map((b) => {
            const p = Math.round((b.current / b.target) * 100);
            return (
              <article
                key={b.id}
                className={`atelier-card rounded-2xl p-4 transition ${
                  b.unlocked ? 'border-amber-500 ring-2 ring-amber-400/30' : 'opacity-85'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm"
                    style={{ backgroundColor: b.unlocked ? b.color : '#64748b' }}
                  >
                    {b.unlocked ? <BadgeIcon name={b.icon} className="h-6 w-6" /> : <Lock className="h-5 w-5" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-extrabold text-ink truncate">{b.titleBn}</h3>
                      {b.unlocked && (
                        <span className="shrink-0 rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-extrabold text-white">
                          অর্জিত ✓
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-ink-2">{b.descBn}</p>
                    <div className="mt-2.5 flex items-center gap-2">
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{ width: `${p}%`, backgroundColor: b.unlocked ? b.color : '#64748b' }}
                        />
                      </div>
                      <span className="text-[11px] font-extrabold text-ink-2">
                        {toBnDigits(b.current)}/{toBnDigits(b.target)}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};

/* Floating Celebration Toast */
export const RewardToast: React.FC<{ message: string; xp?: number; big?: boolean } | null> = (toast) => {
  if (!toast || !toast.message) return null;
  return (
    <div className="fixed top-20 right-4 z-50 pointer-events-none no-print">
      <div
        className={`flex items-center gap-2.5 rounded-2xl border-2 px-4 py-3 shadow-[4px_4px_0px_#141e30] animate-bounce ${
          toast.big
            ? 'border-[#141e30] bg-amber-400 text-[#141e30]'
            : 'border-emerald-700 bg-emerald-600 text-white'
        }`}
      >
        <Sparkles className="h-5 w-5 shrink-0" />
        <div className="text-sm font-extrabold leading-tight">
          <div>{toast.message}</div>
          {toast.xp !== undefined && toast.xp > 0 && (
            <div className="text-xs opacity-90">+{toBnDigits(toast.xp)} XP অর্জিত!</div>
          )}
        </div>
      </div>
    </div>
  );
};
