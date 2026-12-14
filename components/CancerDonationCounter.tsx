import React, { useMemo } from 'react';
import { Heart } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useLeagueData } from '../contexts/LeagueDataContext';
import { SOCCER_SCHEDULE } from '../soccerData';
import { PurpleRibbonIcon } from './icons/PurpleRibbonIcon';

const DONATION_PER_GOAL = 20;

interface CancerDonationCounterProps {
  className?: string;
}

export const CancerDonationCounter: React.FC<CancerDonationCounterProps> = ({ className = '' }) => {
  const { language } = useLanguage();
  const isFr = language === 'fr';
  const { schedule } = useLeagueData();

  const stats = useMemo(() => {
    const soccerCancerGames = SOCCER_SCHEDULE.filter(
      (m) => m.date === '2026-11-22' && m.status === 'completed'
    );
    const soccerGoals = soccerCancerGames.reduce(
      (sum, m) => sum + (m.homeScore || 0) + (m.awayScore || 0),
      0
    );

    const hockeyCancerGames = schedule.filter(
      (g) => (g.date === '2026-11-23' || g.date === '2026-11-24') && g.status === 'played'
    );
    const hockeyGoals = hockeyCancerGames.reduce(
      (sum, g) => sum + (g.homeScore || 0) + (g.awayScore || 0),
      0
    );

    const totalGoals = soccerGoals + hockeyGoals;
    const totalAmount = totalGoals * DONATION_PER_GOAL;

    return {
      soccerGoals,
      soccerAmount: soccerGoals * DONATION_PER_GOAL,
      hockeyGoals,
      hockeyAmount: hockeyGoals * DONATION_PER_GOAL,
      totalGoals,
      totalAmount,
    };
  }, [schedule]);

  const formatAmount = (amount: number) => (isFr ? `${amount} $` : `$${amount}`);

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-purple-500/30 bg-gradient-to-r from-purple-950/35 via-zinc-900/90 to-purple-950/25 px-3.5 py-2 sm:px-4 sm:py-2.5 shadow-md shadow-purple-950/15 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
        {/* Left: Compact Ribbon Icon, Title & Breakdown */}
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 min-w-0">
          <div className="flex items-center gap-2 shrink-0">
            <PurpleRibbonIcon className="w-4 h-4 shrink-0" />
            <span className="text-[11px] sm:text-xs font-black uppercase tracking-wider text-purple-200">
              {isFr ? 'Sensibilisation au Cancer' : 'Cancer Awareness'}
            </span>
          </div>

          <span className="hidden sm:inline text-zinc-600">•</span>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] text-zinc-400">
            <span>
              ⚽ {stats.soccerGoals} ({formatAmount(stats.soccerAmount)})
            </span>
            <span className="text-zinc-700">|</span>
            <span>
              🏒 {stats.hockeyGoals} ({formatAmount(stats.hockeyAmount)})
            </span>
          </div>
        </div>

        {/* Right: Compact Total Raised */}
        <div className="flex items-center gap-2 shrink-0 ml-auto">
          <Heart size={12} className="text-purple-400 fill-purple-400/30 shrink-0" />
          <span className="text-[11px] text-zinc-400 font-medium hidden sm:inline">
            {isFr
              ? `${stats.totalGoals} buts × 20 $`
              : `${stats.totalGoals} goals × $20`}
          </span>
          <span className="text-xs sm:text-sm font-black font-mono text-white bg-purple-500/15 border border-purple-400/30 px-2.5 py-0.5 rounded-md">
            {formatAmount(stats.totalAmount)} {isFr ? 'amassés' : 'raised'}
          </span>
        </div>
      </div>
    </div>
  );
};
