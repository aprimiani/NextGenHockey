import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trophy, Award, Shield, Search, Users, ArrowRight, Star } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { SOCCER_STANDINGS, SOCCER_PLAYER_STATS, SOCCER_GOALIE_STATS, SOCCER_TEAMS, SOCCER_FINAL_PLACEMENTS, SOCCER_SEASON_AWARDS } from '../../soccerData';
import { SEO } from '../SEO';

export const SoccerStats: React.FC = () => {
  const { language } = useLanguage();
  const isFr = language === 'fr';

  // Exactly ONE tab control for Standings, Player Statistics & Goalie Statistics
  const [activeTab, setActiveTab] = useState<'standings' | 'players' | 'goalies'>('standings');
  const [playerSearch, setPlayerSearch] = useState<string>('');
  const [playerSortBy, setPlayerSortBy] = useState<'points' | 'goals' | 'assists'>('points');
  const [selectedPlayerTeam, setSelectedPlayerTeam] = useState<string>('all');
  const [goalieSortBy, setGoalieSortBy] = useState<'wins' | 'gaa' | 'gp'>('wins');

  // Sorted Standings
  const sortedStandings = React.useMemo(() => {
    return [...SOCCER_STANDINGS].sort((a, b) => {
      if (b.pts !== a.pts) return b.pts - a.pts;
      const pctA = a.gp > 0 ? a.pts / (a.gp * 3) : 0;
      const pctB = b.gp > 0 ? b.pts / (b.gp * 3) : 0;
      if (pctB !== pctA) return pctB - pctA;
      if (b.wins !== a.wins) return b.wins - a.wins;
      if (b.gd !== a.gd) return b.gd - a.gd;
      return b.gf - a.gf;
    });
  }, []);

  const getTeamDotStyle = (teamId: string): React.CSSProperties => {
    const team = SOCCER_TEAMS.find(t => t.id === teamId);
    if (!team) return { backgroundColor: '#22c55e' };
    if (team.secondaryColor) {
      return {
        background: `linear-gradient(135deg, ${team.color} 50%, ${team.secondaryColor} 50%)`,
        boxShadow: '0 0 0 1px rgba(255, 255, 255, 0.3)'
      };
    }
    return {
      backgroundColor: team.color,
      boxShadow: team.color.toLowerCase() === '#ffffff'
        ? '0 0 0 1px rgba(161, 161, 170, 0.8)'
        : '0 0 0 1px rgba(255, 255, 255, 0.2)'
    };
  };

  // Ranked player stats according to active sort criteria and team filter
  const rankedPlayers = React.useMemo(() => {
    const teamFiltered =
      selectedPlayerTeam === 'all'
        ? SOCCER_PLAYER_STATS
        : SOCCER_PLAYER_STATS.filter(
            p => p.teamIds?.includes(selectedPlayerTeam) || p.teamId === selectedPlayerTeam
          );

    const list = [...teamFiltered].sort((a, b) => {
      if (playerSortBy === 'goals') {
        if (b.goals !== a.goals) return b.goals - a.goals;
        if (b.points !== a.points) return b.points - a.points;
        if (b.assists !== a.assists) return b.assists - a.assists;
      } else if (playerSortBy === 'assists') {
        if (b.assists !== a.assists) return b.assists - a.assists;
        if (b.points !== a.points) return b.points - a.points;
        if (b.goals !== a.goals) return b.goals - a.goals;
      } else {
        // default: points
        if (b.points !== a.points) return b.points - a.points;
        const aName = a.name.toLowerCase();
        const bName = b.name.toLowerCase();
        if (aName === 'moustapha amar' && bName === 'jacob deslauriers') return -1;
        if (aName === 'jacob deslauriers' && bName === 'moustapha amar') return 1;
        if (b.goals !== a.goals) return b.goals - a.goals;
        if (b.assists !== a.assists) return b.assists - a.assists;
      }
      if (a.gp !== b.gp) return a.gp - b.gp;
      return a.name.localeCompare(b.name);
    });

    return list.map((p, idx) => ({
      ...p,
      rank: idx + 1
    }));
  }, [playerSortBy, selectedPlayerTeam]);

  // Filtered player stats
  const filteredPlayers = React.useMemo(() => {
    if (!playerSearch) return rankedPlayers;
    const q = playerSearch.toLowerCase().trim();
    return rankedPlayers.filter(p =>
      p.name.toLowerCase().includes(q) || p.teamName.toLowerCase().includes(q)
    );
  }, [rankedPlayers, playerSearch]);

  // Ranked goalie stats according to active sort criteria
  const rankedGoalies = React.useMemo(() => {
    const list = [...SOCCER_GOALIE_STATS].sort((a, b) => {
      if (goalieSortBy === 'gaa') {
        if (a.gaa !== b.gaa) return a.gaa - b.gaa;
        if (b.wins !== a.wins) return b.wins - a.wins;
      } else if (goalieSortBy === 'gp') {
        if (b.gp !== a.gp) return b.gp - a.gp;
        if (b.wins !== a.wins) return b.wins - a.wins;
      } else {
        // default: wins
        if (b.wins !== a.wins) return b.wins - a.wins;
        if (a.gaa !== b.gaa) return a.gaa - b.gaa;
      }
      return a.name.localeCompare(b.name);
    });

    return list.map((g, idx) => ({
      ...g,
      rank: idx + 1
    }));
  }, [goalieSortBy]);

  return (
    <div className="min-h-screen bg-[#070b08] text-white py-6 sm:py-12 overflow-x-hidden max-w-full w-full">
      <SEO
        title={isFr ? 'Classement & Statistiques des Joueurs | Next Gen Soccer Rive-Sud' : 'Standings & Player Statistics | Next Gen Soccer South Shore'}
        description={isFr ? 'Classement officiel de la ligue de soccer 7v7, fiche des équipes et statistiques individuelles des joueurs au Complexe Sportif Delson.' : 'Official 7v7 soccer league standings, team records, and individual player statistics leaderboards at Complexe Sportif Delson.'}
        canonical="https://nxtgnsports.ca/soccer/statistiques"
        ogType="website"
      />

      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 w-full">
        {/* Header */}
        <div className="mb-6 sm:mb-10">
          <div className="inline-block px-3 py-1 rounded-full text-[11px] sm:text-xs font-black uppercase tracking-widest bg-lime-500/10 text-lime-400 border border-lime-500/30 mb-2.5 sm:mb-3">
            {isFr ? 'Ligue 7v7 Synthétique' : '7v7 Turf League'}
          </div>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black uppercase italic tracking-tight font-display mb-2 sm:mb-3">
            {isFr ? 'CLASSEMENT & STATISTIQUES' : 'STANDINGS & PLAYER STATISTICS'}
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm md:text-base max-w-2xl leading-relaxed">
            {isFr
              ? 'Consultez le classement général des équipes et les statistiques individuelles officielles des joueurs pour la saison 2026.'
              : 'Browse official team standings and individual player statistics leaderboards for the 2026 season.'}
          </p>
        </div>

        {/* Champions Banner */}
        <div className="mb-4 sm:mb-5 rounded-2xl bg-gradient-to-r from-amber-500/20 via-yellow-500/10 to-zinc-900/90 border border-amber-400/50 px-4 sm:px-6 py-3 sm:py-3.5 flex flex-wrap items-center justify-between gap-2 shadow-lg shadow-amber-500/10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-amber-400/20 border border-amber-400/50 flex items-center justify-center shrink-0">
              <Trophy size={16} className="text-amber-300" />
            </div>
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <span className="text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] text-amber-300">
                {isFr ? 'Champions 2026' : '2026 Champions'}
              </span>
              <span className="text-base sm:text-lg font-black uppercase italic tracking-tight text-white font-display">
                BlackJacks
              </span>
            </div>
          </div>
          <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-amber-200/90">
            {isFr ? 'Saison Terminée' : 'Season Complete'}
          </span>
        </div>

        {/* SINGLE TAB / NAVIGATION CONTROL (STANDINGS <-> PLAYER STATISTICS <-> GOALIES) */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 sm:gap-4 mb-5 sm:mb-6">
          <div className="grid grid-cols-3 sm:inline-flex items-center gap-1 p-1 bg-zinc-900/90 rounded-xl border border-zinc-800 w-full lg:w-auto">
            <button
              type="button"
              onClick={() => setActiveTab('standings')}
              className={`px-2 sm:px-5 py-2 sm:py-2.5 rounded-lg text-[11px] sm:text-xs font-black uppercase tracking-wide sm:tracking-wider transition-all flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer whitespace-nowrap ${
                activeTab === 'standings'
                  ? 'bg-lime-400 text-zinc-950 shadow-md shadow-lime-500/20'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Trophy size={14} className="shrink-0" />
              <span>{isFr ? 'Classement' : 'Standings'}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('players')}
              className={`px-2 sm:px-5 py-2 sm:py-2.5 rounded-lg text-[11px] sm:text-xs font-black uppercase tracking-wide sm:tracking-wider transition-all flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer whitespace-nowrap ${
                activeTab === 'players'
                  ? 'bg-lime-400 text-zinc-950 shadow-md shadow-lime-500/20'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Award size={14} className="shrink-0" />
              <span>{isFr ? 'Joueurs' : 'Players'}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('goalies')}
              className={`px-2 sm:px-5 py-2 sm:py-2.5 rounded-lg text-[11px] sm:text-xs font-black uppercase tracking-wide sm:tracking-wider transition-all flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer whitespace-nowrap ${
                activeTab === 'goalies'
                  ? 'bg-lime-400 text-zinc-950 shadow-md shadow-lime-500/20'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Shield size={14} className="shrink-0" />
              <span>{isFr ? 'Gardiens' : 'Goalies'}</span>
            </button>
          </div>

          {/* Search & Sort Controls */}
          {activeTab === 'players' && (
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto">
              <div className="flex items-center w-full sm:w-auto gap-1 p-1 bg-zinc-900/90 rounded-xl border border-zinc-800 text-xs">
                <span className="hidden sm:inline text-[10px] font-black uppercase text-gray-500 px-2 tracking-wider whitespace-nowrap">
                  {isFr ? 'Trier par :' : 'Rank by:'}
                </span>
                <button
                  type="button"
                  onClick={() => setPlayerSortBy('points')}
                  className={`flex-1 sm:flex-none px-2.5 py-1.5 sm:py-1 rounded-lg text-[11px] sm:text-xs font-bold transition-all cursor-pointer text-center whitespace-nowrap ${
                    playerSortBy === 'points'
                      ? 'bg-lime-400 text-zinc-950 font-black shadow-sm'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  PTS
                </button>
                <button
                  type="button"
                  onClick={() => setPlayerSortBy('goals')}
                  className={`flex-1 sm:flex-none px-2.5 py-1.5 sm:py-1 rounded-lg text-[11px] sm:text-xs font-bold transition-all cursor-pointer text-center whitespace-nowrap ${
                    playerSortBy === 'goals'
                      ? 'bg-lime-400 text-zinc-950 font-black shadow-sm'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {isFr ? 'Buteurs (B)' : 'Goals (G)'}
                </button>
                <button
                  type="button"
                  onClick={() => setPlayerSortBy('assists')}
                  className={`flex-1 sm:flex-none px-2.5 py-1.5 sm:py-1 rounded-lg text-[11px] sm:text-xs font-bold transition-all cursor-pointer text-center whitespace-nowrap ${
                    playerSortBy === 'assists'
                      ? 'bg-lime-400 text-zinc-950 font-black shadow-sm'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {isFr ? 'Passes (P)' : 'Assists (A)'}
                </button>
              </div>

              <div className="relative w-full sm:w-56">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={playerSearch}
                  onChange={(e) => setPlayerSearch(e.target.value)}
                  placeholder={isFr ? 'Rechercher un joueur...' : 'Search player or team...'}
                  className="w-full bg-zinc-950 border border-zinc-700 rounded-xl pl-9 pr-3 py-2 sm:py-1.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-lime-400"
                />
              </div>
            </div>
          )}

          {activeTab === 'goalies' && (
            <div className="flex items-center w-full sm:w-auto gap-1 p-1 bg-zinc-900/90 rounded-xl border border-zinc-800 text-xs sm:self-start lg:self-auto">
              <span className="hidden sm:inline text-[10px] font-black uppercase text-gray-500 px-2 tracking-wider whitespace-nowrap">
                {isFr ? 'Trier par :' : 'Rank by:'}
              </span>
              <button
                type="button"
                onClick={() => setGoalieSortBy('wins')}
                className={`flex-1 sm:flex-none px-2.5 py-1.5 sm:py-1 rounded-lg text-[11px] sm:text-xs font-bold transition-all cursor-pointer text-center whitespace-nowrap ${
                  goalieSortBy === 'wins'
                    ? 'bg-lime-400 text-zinc-950 font-black shadow-sm'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {isFr ? 'Victoires (V)' : 'Wins (W)'}
              </button>
              <button
                type="button"
                onClick={() => setGoalieSortBy('gaa')}
                className={`flex-1 sm:flex-none px-2.5 py-1.5 sm:py-1 rounded-lg text-[11px] sm:text-xs font-bold transition-all cursor-pointer text-center whitespace-nowrap ${
                  goalieSortBy === 'gaa'
                    ? 'bg-lime-400 text-zinc-950 font-black shadow-sm'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {isFr ? 'MOY (GAA)' : 'GAA'}
              </button>
              <button
                type="button"
                onClick={() => setGoalieSortBy('gp')}
                className={`flex-1 sm:flex-none px-2.5 py-1.5 sm:py-1 rounded-lg text-[11px] sm:text-xs font-bold transition-all cursor-pointer text-center whitespace-nowrap ${
                  goalieSortBy === 'gp'
                    ? 'bg-lime-400 text-zinc-950 font-black shadow-sm'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {isFr ? 'PJ' : 'GP'}
              </button>
            </div>
          )}
        </div>

        {/* ---------------------------------------------------- */}
        {/* VIEW 1: STANDINGS                                   */}
        {/* ---------------------------------------------------- */}
        {activeTab === 'standings' && (
          <div className="space-y-5">
            {/* Final Season Placements */}
            <div className="bg-zinc-900/70 border border-amber-400/30 rounded-2xl p-4 sm:p-5 shadow-xl">
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <div className="flex items-center gap-2">
                  <Trophy size={16} className="text-amber-400" />
                  <h2 className="text-xs sm:text-sm font-black uppercase tracking-widest text-amber-300">
                    {isFr ? 'Classement Final • Saison 2026' : 'Final Placements • 2026 Season'}
                  </h2>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  {isFr ? 'Après séries' : 'Post-Playoffs'}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {SOCCER_FINAL_PLACEMENTS.map((p) => {
                  const cardTone =
                    p.rank === 1
                      ? 'bg-gradient-to-br from-amber-500/15 via-zinc-950/80 to-zinc-950/80 border-amber-400/50'
                      : p.rank === 2
                      ? 'bg-zinc-950/70 border-slate-300/35'
                      : p.rank === 3
                      ? 'bg-zinc-950/70 border-amber-600/40'
                      : 'bg-zinc-950/60 border-zinc-800';
                  const badgeTone =
                    p.rank === 1
                      ? 'bg-amber-400/20 text-amber-300 border-amber-400/50'
                      : p.rank === 2
                      ? 'bg-slate-300/20 text-slate-200 border-slate-300/40'
                      : p.rank === 3
                      ? 'bg-amber-600/20 text-amber-400 border-amber-600/40'
                      : 'bg-zinc-800 text-gray-300 border-zinc-700';
                  const ord = isFr
                    ? (p.rank === 1 ? '1er' : `${p.rank}e`)
                    : (p.rank === 1 ? '1st' : p.rank === 2 ? '2nd' : p.rank === 3 ? '3rd' : '4th');
                  return (
                    <div
                      key={p.teamId}
                      className={`p-3.5 rounded-xl border flex items-center gap-3 ${cardTone}`}
                    >
                      <div className={`w-9 h-9 rounded-lg border flex items-center justify-center font-black font-mono text-xs shrink-0 ${badgeTone}`}>
                        {p.rank === 1 ? <Trophy size={16} /> : ord}
                      </div>
                      <div className="min-w-0">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                          {isFr ? p.labelFr : p.labelEn}
                        </div>
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="w-2.5 h-2.5 rounded-full shrink-0" style={getTeamDotStyle(p.teamId)} />
                          <span className="text-sm font-black uppercase italic text-white truncate">
                            {p.teamName}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Final Season Awards */}
            <div className="bg-zinc-900/70 border border-zinc-800 rounded-2xl p-4 sm:p-5 shadow-xl">
              <div className="flex items-center gap-2 mb-3.5">
                <Award size={16} className="text-lime-400" />
                <h2 className="text-xs sm:text-sm font-black uppercase tracking-widest text-lime-400">
                  {isFr ? 'Honneurs de Fin de Saison 2026' : '2026 Season Awards'}
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {SOCCER_SEASON_AWARDS.map((award) => {
                  const pStats = award.kind === 'player'
                    ? SOCCER_PLAYER_STATS.find(p => p.name.toLowerCase() === award.playerName.toLowerCase())
                    : undefined;
                  const gStats = award.kind === 'goalie'
                    ? SOCCER_GOALIE_STATS.find(g => g.name.toLowerCase() === award.playerName.toLowerCase())
                    : undefined;
                  const Icon = award.id === 'mvp' ? Star : award.id === 'golden_boot' ? Award : Shield;
                  const accentTone = award.id === 'mvp'
                    ? 'border-amber-400/40 bg-zinc-950/75'
                    : award.id === 'golden_boot'
                    ? 'border-lime-400/40 bg-zinc-950/75'
                    : 'border-sky-400/40 bg-zinc-950/75';
                  const iconTone = award.id === 'mvp'
                    ? 'bg-amber-400/20 text-amber-300 border-amber-400/40'
                    : award.id === 'golden_boot'
                    ? 'bg-lime-400/20 text-lime-300 border-lime-400/40'
                    : 'bg-sky-400/20 text-sky-300 border-sky-400/40';
                  const labelTone = award.id === 'mvp'
                    ? 'text-amber-300'
                    : award.id === 'golden_boot'
                    ? 'text-lime-400'
                    : 'text-sky-300';
                  return (
                    <div key={award.id} className={`p-4 rounded-xl border flex flex-col justify-between gap-3 ${accentTone}`}>
                      <div className="flex items-start gap-3">
                        <div className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${iconTone}`}>
                          <Icon size={17} />
                        </div>
                        <div className="min-w-0">
                          <div className={`text-[10px] font-black uppercase tracking-wider ${labelTone}`}>
                            {isFr ? award.titleFr : award.titleEn}
                          </div>
                          <div className="text-[10px] text-gray-400 mb-0.5">
                            {isFr ? award.subtitleFr : award.subtitleEn}
                          </div>
                          <div className="text-sm sm:text-base font-black uppercase italic text-white leading-tight truncate">
                            {award.playerName}
                          </div>
                          <div className="flex items-center gap-1.5 mt-0.5 text-[11px] text-gray-300 font-semibold">
                            <span className="w-2 h-2 rounded-full shrink-0" style={getTeamDotStyle(award.teamId)} />
                            <span>{award.teamName}</span>
                          </div>
                        </div>
                      </div>
                      {pStats && (
                        <div className="grid grid-cols-4 gap-1.5 pt-2.5 border-t border-zinc-800/80 text-center">
                          <div><div className="text-xs font-black font-mono text-white">{pStats.gp}</div><div className="text-[9px] text-gray-500 font-bold uppercase">{isFr ? 'PJ' : 'GP'}</div></div>
                          <div><div className="text-xs font-black font-mono text-white">{pStats.goals}</div><div className="text-[9px] text-gray-500 font-bold uppercase">{isFr ? 'B' : 'G'}</div></div>
                          <div><div className="text-xs font-black font-mono text-white">{pStats.assists}</div><div className="text-[9px] text-gray-500 font-bold uppercase">{isFr ? 'P' : 'A'}</div></div>
                          <div><div className="text-xs font-black font-mono text-lime-400">{pStats.points}</div><div className="text-[9px] text-gray-500 font-bold uppercase">PTS</div></div>
                        </div>
                      )}
                      {gStats && (
                        <div className="grid grid-cols-4 gap-1.5 pt-2.5 border-t border-zinc-800/80 text-center">
                          <div><div className="text-xs font-black font-mono text-white">{gStats.gp}</div><div className="text-[9px] text-gray-500 font-bold uppercase">{isFr ? 'PJ' : 'GP'}</div></div>
                          <div><div className="text-xs font-black font-mono text-sky-300">{gStats.wins}</div><div className="text-[9px] text-gray-500 font-bold uppercase">{isFr ? 'V' : 'W'}</div></div>
                          <div><div className="text-xs font-black font-mono text-white">{gStats.gaa.toFixed(2)}</div><div className="text-[9px] text-gray-500 font-bold uppercase">{isFr ? 'MOY' : 'GAA'}</div></div>
                          <div><div className="text-xs font-black font-mono text-white">{gStats.cleanSheets}</div><div className="text-[9px] text-gray-500 font-bold uppercase">{isFr ? 'BL' : 'CS'}</div></div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Regular Season Standings Table */}
            <div className="bg-zinc-900/70 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl w-full max-w-full">
              <div className="px-4 sm:px-6 py-3 border-b border-zinc-800 bg-[#080d09] flex items-center justify-between">
                <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-gray-400">
                  {isFr ? 'Classement de la Saison Régulière' : 'Regular Season Standings'}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                  {isFr ? '10 matchs' : '10 games'}
                </span>
              </div>
              <div className="overflow-x-auto w-full max-w-full scrollbar-thin">
                <table className="w-full text-left border-collapse sm:min-w-[560px]">
                <thead>
                  <tr className="border-b border-zinc-800 bg-[#090f0a] text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-lime-400">
                    <th className="py-3 sm:py-4 px-2 sm:px-4 text-center w-8 sm:w-12">#</th>
                    <th className="py-3 sm:py-4 px-2 sm:px-6">{isFr ? 'Équipe' : 'Team'}</th>
                    <th className="py-3 sm:py-4 px-1.5 sm:px-3 text-center whitespace-nowrap">PJ</th>
                    {/* Full columns on tablet/desktop */}
                    <th className="py-3 sm:py-4 px-2 sm:px-3 text-center hidden sm:table-cell">V</th>
                    <th className="py-3 sm:py-4 px-2 sm:px-3 text-center hidden sm:table-cell">N</th>
                    <th className="py-3 sm:py-4 px-2 sm:px-3 text-center hidden sm:table-cell">D</th>
                    {/* Compact W-D-L on mobile */}
                    <th className="py-3 sm:py-4 px-1.5 text-center sm:hidden whitespace-nowrap">V-N-D</th>
                    <th className="py-3 sm:py-4 px-2 sm:px-3 text-center hidden md:table-cell">BP</th>
                    <th className="py-3 sm:py-4 px-2 sm:px-3 text-center hidden md:table-cell">BC</th>
                    <th className="py-3 sm:py-4 px-1.5 sm:px-3 text-center whitespace-nowrap">DIFF</th>
                    <th className="py-3 sm:py-4 px-2.5 sm:px-5 text-center font-black text-white bg-lime-500/10 whitespace-nowrap">PTS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/80 text-xs sm:text-sm">
                  {sortedStandings.map((team, idx) => (
                    <tr
                      key={team.teamId}
                      className="hover:bg-white/5 transition-colors group"
                    >
                      <td className="py-3 sm:py-4 px-2 sm:px-4 text-center font-mono font-bold text-gray-400">
                        {idx + 1}
                      </td>
                      <td className="py-3 sm:py-4 px-2 sm:px-6">
                        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                          <span
                            className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full shrink-0"
                            style={getTeamDotStyle(team.teamId)}
                          />
                          <span className="font-black uppercase italic text-white group-hover:text-lime-300 transition-colors leading-tight">
                            {team.teamName}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 sm:py-4 px-1.5 sm:px-3 text-center font-mono text-gray-300 whitespace-nowrap">{team.gp}</td>
                      {/* Full columns on tablet/desktop */}
                      <td className="py-3 sm:py-4 px-2 sm:px-3 text-center font-mono text-gray-300 hidden sm:table-cell">{team.wins}</td>
                      <td className="py-3 sm:py-4 px-2 sm:px-3 text-center font-mono text-gray-300 hidden sm:table-cell">{team.draws}</td>
                      <td className="py-3 sm:py-4 px-2 sm:px-3 text-center font-mono text-gray-300 hidden sm:table-cell">{team.losses}</td>
                      {/* Compact V-N-D on mobile */}
                      <td className="py-3 sm:py-4 px-1.5 text-center font-mono text-gray-300 sm:hidden whitespace-nowrap">
                        {team.wins}-{team.draws}-{team.losses}
                      </td>
                      <td className="py-3 sm:py-4 px-2 sm:px-3 text-center font-mono text-gray-300 hidden md:table-cell">{team.gf}</td>
                      <td className="py-3 sm:py-4 px-2 sm:px-3 text-center font-mono text-gray-300 hidden md:table-cell">{team.ga}</td>
                      <td className="py-3 sm:py-4 px-1.5 sm:px-3 text-center font-mono text-gray-300 whitespace-nowrap">
                        {team.gd > 0 ? `+${team.gd}` : team.gd}
                      </td>
                      <td className="py-3 sm:py-4 px-2.5 sm:px-5 text-center font-mono font-black text-lime-400 bg-lime-500/5 text-sm sm:text-base whitespace-nowrap">
                        {team.pts}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Legend */}
            <div className="p-3 sm:p-4 bg-zinc-950/60 border-t border-zinc-800/80 text-[10px] sm:text-[11px] text-gray-400 flex flex-wrap gap-x-4 gap-y-1.5 sm:gap-6 justify-center">
              <span>PJ: Parties Jouées</span>
              <span>V: Victoires (3 pts)</span>
              <span>N: Matchs Nuls (1 pt)</span>
              <span>D: Défaites (0 pt)</span>
              <span>DIFF: Différence de Buts</span>
            </div>
            </div>
          </div>
        )}

        {/* ---------------------------------------------------- */}
        {/* VIEW 2: PLAYER STATISTICS                           */}
        {/* ---------------------------------------------------- */}
        {activeTab === 'players' && (
          <div className="space-y-4">
            {/* Team / League Filter Bar */}
            <div className="flex flex-wrap items-center gap-2 p-1.5 bg-zinc-900/70 rounded-xl border border-zinc-800">
              <span className="text-[10px] font-black uppercase tracking-wider text-gray-500 px-2">
                {isFr ? 'Équipe :' : 'Team:'}
              </span>
              <button
                type="button"
                onClick={() => setSelectedPlayerTeam('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  selectedPlayerTeam === 'all'
                    ? 'bg-lime-400 text-zinc-950 font-black shadow-sm'
                    : 'bg-zinc-950/70 text-gray-400 hover:text-white border border-zinc-800 hover:border-zinc-700'
                }`}
              >
                {isFr ? 'Ligue (Toutes)' : 'Whole League'}
              </button>
              {SOCCER_TEAMS.map((team) => {
                const isSelected = selectedPlayerTeam === team.id;
                return (
                  <button
                    key={team.id}
                    type="button"
                    onClick={() => setSelectedPlayerTeam(team.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                      isSelected
                        ? 'bg-white text-zinc-950 font-black shadow-sm ring-2 ring-lime-400'
                        : 'bg-zinc-950/70 text-gray-300 hover:text-white border border-zinc-800 hover:border-zinc-700'
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={getTeamDotStyle(team.id)}
                    />
                    <span>{team.name}</span>
                  </button>
                );
              })}
            </div>

            <div className="bg-zinc-900/70 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl w-full max-w-full">
            <div className="overflow-x-auto w-full max-w-full scrollbar-thin">
              <table className="w-full text-left border-collapse sm:min-w-[560px]">
                <thead>
                  <tr className="border-b border-zinc-800 bg-[#090f0a] text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-lime-400">
                    <th className="py-3 sm:py-4 px-1.5 sm:px-4 text-center w-8 sm:w-14">#</th>
                    <th className="py-3 sm:py-4 px-2 sm:px-6">{isFr ? 'Joueur' : 'Player'}</th>
                    <th className="py-3 sm:py-4 px-3 sm:px-6 hidden sm:table-cell">{isFr ? 'Équipe' : 'Team'}</th>
                    <th className="py-3 sm:py-4 px-1.5 sm:px-4 text-center whitespace-nowrap">PJ</th>
                    <th 
                      onClick={() => setPlayerSortBy('goals')}
                      className={`py-3 sm:py-4 px-1.5 sm:px-4 text-center cursor-pointer transition-colors select-none whitespace-nowrap ${
                        playerSortBy === 'goals' ? 'text-white bg-lime-500/15' : 'hover:text-white'
                      }`}
                      title={isFr ? 'Trier par Buts' : 'Sort by Goals'}
                    >
                      <div className="flex items-center justify-center gap-0.5 sm:gap-1">
                        <span>B</span>
                        {playerSortBy === 'goals' && <span className="text-[9px] text-lime-400">▼</span>}
                      </div>
                    </th>
                    <th 
                      onClick={() => setPlayerSortBy('assists')}
                      className={`py-3 sm:py-4 px-1.5 sm:px-4 text-center cursor-pointer transition-colors select-none whitespace-nowrap ${
                        playerSortBy === 'assists' ? 'text-white bg-lime-500/15' : 'hover:text-white'
                      }`}
                      title={isFr ? 'Trier par Passes Décisives' : 'Sort by Assists'}
                    >
                      <div className="flex items-center justify-center gap-0.5 sm:gap-1">
                        <span>P</span>
                        {playerSortBy === 'assists' && <span className="text-[9px] text-lime-400">▼</span>}
                      </div>
                    </th>
                    <th 
                      onClick={() => setPlayerSortBy('points')}
                      className={`py-3 sm:py-4 px-2 sm:px-5 text-center font-black cursor-pointer transition-colors select-none whitespace-nowrap ${
                        playerSortBy === 'points' ? 'text-white bg-lime-500/25' : 'text-white bg-lime-500/10 hover:bg-lime-500/20'
                      }`}
                      title={isFr ? 'Trier par Points' : 'Sort by Points'}
                    >
                      <div className="flex items-center justify-center gap-0.5 sm:gap-1">
                        <span>PTS</span>
                        {playerSortBy === 'points' && <span className="text-[9px] text-lime-400">▼</span>}
                      </div>
                    </th>
                    <th className="py-3 sm:py-4 px-1.5 sm:px-3 text-center text-amber-400 whitespace-nowrap" title={isFr ? 'Cartons Jaunes' : 'Yellow Cards'}>
                      {isFr ? 'CJ' : 'YC'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/80 text-xs sm:text-sm">
                  {filteredPlayers.length > 0 ? (
                    filteredPlayers.map((player) => (
                      <tr key={player.id} className="hover:bg-white/5 transition-colors">
                        <td className="py-3 sm:py-4 px-1.5 sm:px-4 text-center font-mono font-bold text-xs sm:text-sm">
                          {player.rank === 1 ? (
                            <span className="inline-flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/40 text-[11px] sm:text-xs font-black shadow-[0_0_8px_rgba(251,191,36,0.25)]">
                              1
                            </span>
                          ) : player.rank === 2 ? (
                            <span className="inline-flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-slate-300/20 text-slate-200 border border-slate-300/40 text-[11px] sm:text-xs font-bold">
                              2
                            </span>
                          ) : player.rank === 3 ? (
                            <span className="inline-flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-amber-600/20 text-amber-500 border border-amber-600/40 text-[11px] sm:text-xs font-bold">
                              3
                            </span>
                          ) : (
                            <span className="text-gray-400">{player.rank}</span>
                          )}
                        </td>
                        <td className="py-3 sm:py-4 px-2 sm:px-6 font-bold text-white leading-snug">
                          <div className="leading-snug">{player.name}</div>
                          {/* Inline Team Subtitle on Mobile (<sm) */}
                          <div className="sm:hidden flex flex-wrap items-center gap-x-1.5 gap-y-0.5 mt-1 text-[10px] font-medium text-gray-400">
                            {player.teamIds && player.teamIds.length > 1 ? (
                              player.teamIds.map((tid, tIdx) => {
                                const tName = player.teamNames?.[tIdx] || SOCCER_TEAMS.find(t => t.id === tid)?.name || tid;
                                return (
                                  <span key={tid} className="inline-flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 rounded-full shrink-0" style={getTeamDotStyle(tid)} />
                                    <span>{tName}</span>
                                    {tIdx < (player.teamIds?.length || 0) - 1 && (
                                      <span className="text-gray-600">/</span>
                                    )}
                                  </span>
                                );
                              })
                            ) : (
                              <span className="inline-flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full shrink-0" style={getTeamDotStyle(player.teamId)} />
                                <span>{player.teamName}</span>
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="py-3 sm:py-4 px-3 sm:px-6 text-gray-300 hidden sm:table-cell">
                          {player.teamIds && player.teamIds.length > 1 ? (
                            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                              {player.teamIds.map((tid, tIdx) => {
                                const tName = player.teamNames?.[tIdx] || SOCCER_TEAMS.find(t => t.id === tid)?.name || tid;
                                return (
                                  <div key={tid} className="flex items-center gap-1.5 shrink-0">
                                    <span className="w-2 h-2 rounded-full shrink-0" style={getTeamDotStyle(tid)} />
                                    <span className="break-words leading-snug">{tName}</span>
                                    {tIdx < (player.teamIds?.length || 0) - 1 && (
                                      <span className="text-gray-500 font-bold text-xs ml-0.5">/</span>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          ) : (
                            <div className="flex items-center gap-1.5 sm:gap-2">
                              <span className="w-2 h-2 rounded-full shrink-0" style={getTeamDotStyle(player.teamId)} />
                              <span className="break-words leading-snug">{player.teamName}</span>
                            </div>
                          )}
                        </td>
                        <td className="py-3 sm:py-4 px-1.5 sm:px-4 text-center font-mono text-gray-400 whitespace-nowrap">{player.gp}</td>
                        <td className={`py-3 sm:py-4 px-1.5 sm:px-4 text-center font-mono whitespace-nowrap ${playerSortBy === 'goals' ? 'font-bold text-white bg-lime-500/5' : 'text-gray-400'}`}>
                          {player.goals}
                        </td>
                        <td className={`py-3 sm:py-4 px-1.5 sm:px-4 text-center font-mono whitespace-nowrap ${playerSortBy === 'assists' ? 'font-bold text-white bg-lime-500/5' : 'text-gray-400'}`}>
                          {player.assists}
                        </td>
                        <td className="py-3 sm:py-4 px-2 sm:px-5 text-center font-mono font-black text-lime-400 bg-lime-500/5 text-sm sm:text-base whitespace-nowrap">
                          {player.points}
                        </td>
                        <td className="py-3 sm:py-4 px-1.5 sm:px-3 text-center font-mono whitespace-nowrap">
                          {player.yellowCards > 0 ? (
                            <span className="inline-flex items-center justify-center px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-300 border border-amber-400/40 font-black text-[11px] sm:text-xs">
                              {player.yellowCards}
                            </span>
                          ) : (
                            <span className="text-gray-600">0</span>
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={8} className="py-8 text-center text-xs text-gray-400">
                        {isFr ? 'Aucun joueur trouvé.' : 'No players found.'}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Footer Notice */}
            <div className="p-3 sm:p-4 bg-zinc-950/60 border-t border-zinc-800/80 text-[10px] sm:text-[11px] text-gray-400 flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-6 justify-between items-start sm:items-center">
              <span>{isFr ? '#: Rang • PJ: Parties Jouées • B: Buts • P: Passes Décisives • PTS: Points • CJ: Cartons Jaunes' : '#: Rank • PJ: Games Played • B: Goals • P: Assists • PTS: Points • YC: Yellow Cards'}</span>
              <span className="text-lime-400 font-bold">{isFr ? 'Coup d’envoi : 4 octobre 2026' : 'Season kickoff: October 4, 2026'}</span>
            </div>
            </div>
          </div>
        )}

        {/* ---------------------------------------------------- */}
        {/* VIEW 3: GOALIE STATISTICS                           */}
        {/* ---------------------------------------------------- */}
        {activeTab === 'goalies' && (
          <div className="bg-zinc-900/70 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl w-full max-w-full">
            <div className="overflow-x-auto w-full max-w-full scrollbar-thin">
              <table className="w-full text-left border-collapse sm:min-w-[560px]">
                <thead>
                  <tr className="border-b border-zinc-800 bg-[#090f0a] text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-lime-400">
                    <th className="py-3 sm:py-4 px-1.5 sm:px-4 text-center w-8 sm:w-14">#</th>
                    <th className="py-3 sm:py-4 px-2 sm:px-6">{isFr ? 'Gardien' : 'Goalie'}</th>
                    <th className="py-3 sm:py-4 px-3 sm:px-6 hidden sm:table-cell">{isFr ? 'Équipe' : 'Team'}</th>
                    <th
                      onClick={() => setGoalieSortBy('gp')}
                      className={`py-3 sm:py-4 px-1.5 sm:px-3 text-center cursor-pointer transition-colors select-none whitespace-nowrap ${
                        goalieSortBy === 'gp' ? 'text-white bg-lime-500/15' : 'hover:text-white'
                      }`}
                    >
                      {isFr ? 'PJ' : 'GP'}
                    </th>
                    {/* Compact W-D-L on mobile */}
                    <th
                      onClick={() => setGoalieSortBy('wins')}
                      className={`py-3 px-1.5 text-center font-black cursor-pointer transition-colors select-none sm:hidden whitespace-nowrap ${
                        goalieSortBy === 'wins' ? 'text-white bg-lime-500/25' : 'text-white bg-lime-500/10'
                      }`}
                    >
                      {isFr ? 'V-N-D' : 'W-D-L'}
                    </th>
                    {/* Separate W / D / L on tablet+ */}
                    <th
                      onClick={() => setGoalieSortBy('wins')}
                      className={`py-3 sm:py-4 px-2 sm:px-4 text-center font-black cursor-pointer transition-colors select-none hidden sm:table-cell ${
                        goalieSortBy === 'wins' ? 'text-white bg-lime-500/25' : 'text-white bg-lime-500/10 hover:bg-lime-500/20'
                      }`}
                    >
                      {isFr ? 'V' : 'W'}
                    </th>
                    <th className="py-3 sm:py-4 px-2 sm:px-3 text-center hidden sm:table-cell">{isFr ? 'N' : 'D'}</th>
                    <th className="py-3 sm:py-4 px-2 sm:px-3 text-center hidden sm:table-cell">{isFr ? 'D' : 'L'}</th>
                    <th className="py-3 sm:py-4 px-2 sm:px-3 text-center hidden sm:table-cell">{isFr ? 'BC' : 'GA'}</th>
                    <th
                      onClick={() => setGoalieSortBy('gaa')}
                      className={`py-3 sm:py-4 px-2 sm:px-4 text-center cursor-pointer transition-colors select-none whitespace-nowrap ${
                        goalieSortBy === 'gaa' ? 'text-white bg-lime-500/15' : 'hover:text-white'
                      }`}
                    >
                      {isFr ? 'MOY' : 'GAA'}
                    </th>
                    <th className="py-3 sm:py-4 px-2 sm:px-3 text-center hidden md:table-cell">{isFr ? 'BL' : 'CS'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/80 text-xs sm:text-sm">
                  {rankedGoalies.map((goalie) => (
                    <tr key={goalie.id} className="hover:bg-white/5 transition-colors">
                      <td className="py-3 sm:py-4 px-1.5 sm:px-4 text-center font-mono font-bold text-xs sm:text-sm">
                        {goalie.rank === 1 ? (
                          <span className="inline-flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/40 text-[11px] sm:text-xs font-black shadow-[0_0_8px_rgba(251,191,36,0.25)]">
                            1
                          </span>
                        ) : goalie.rank === 2 ? (
                          <span className="inline-flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-slate-300/20 text-slate-200 border border-slate-300/40 text-[11px] sm:text-xs font-bold">
                            2
                          </span>
                        ) : (
                          <span className="inline-flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-amber-600/20 text-amber-500 border border-amber-600/40 text-[11px] sm:text-xs font-bold">
                            3
                          </span>
                        )}
                      </td>
                      <td className="py-3 sm:py-4 px-2 sm:px-6 font-bold text-white leading-snug">
                        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                          <span>{goalie.name}</span>
                          <span className="inline-block text-sky-300 font-black px-1.5 py-0.5 rounded bg-sky-500/20 border border-sky-500/30 text-[9px] uppercase tracking-wider">
                            G
                          </span>
                        </div>
                        {/* Inline Team Subtitle on Mobile (<sm) */}
                        <div className="sm:hidden flex flex-wrap items-center gap-x-1.5 gap-y-0.5 mt-1 text-[10px] font-medium text-gray-400">
                          {goalie.teamIds.length > 1 ? (
                            goalie.teamIds.map((tid, tIdx) => {
                              const tName = goalie.teamNames[tIdx] || SOCCER_TEAMS.find(t => t.id === tid)?.name || tid;
                              return (
                                <span key={tid} className="inline-flex items-center gap-1">
                                  <span className="w-1.5 h-1.5 rounded-full shrink-0" style={getTeamDotStyle(tid)} />
                                  <span>{tName}</span>
                                  {tIdx < goalie.teamIds.length - 1 && (
                                    <span className="text-gray-600">/</span>
                                  )}
                                </span>
                              );
                            })
                          ) : (
                            <span className="inline-flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full shrink-0" style={getTeamDotStyle(goalie.teamId)} />
                              <span>{goalie.teamName}</span>
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 sm:py-4 px-3 sm:px-6 text-gray-300 hidden sm:table-cell">
                        {goalie.teamIds.length > 1 ? (
                          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                            {goalie.teamIds.map((tid, tIdx) => {
                              const tName = goalie.teamNames[tIdx] || SOCCER_TEAMS.find(t => t.id === tid)?.name || tid;
                              return (
                                <div key={tid} className="flex items-center gap-1.5 shrink-0">
                                  <span className="w-2 h-2 rounded-full shrink-0" style={getTeamDotStyle(tid)} />
                                  <span className="break-words leading-snug">{tName}</span>
                                  {tIdx < goalie.teamIds.length - 1 && (
                                    <span className="text-gray-500 font-bold text-xs ml-0.5">/</span>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        ) : (
                          <div className="flex items-center gap-1.5 sm:gap-2">
                            <span className="w-2 h-2 rounded-full shrink-0" style={getTeamDotStyle(goalie.teamId)} />
                            <span className="break-words leading-snug">{goalie.teamName}</span>
                          </div>
                        )}
                      </td>
                      <td className="py-3 sm:py-4 px-1.5 sm:px-3 text-center font-mono text-gray-300 whitespace-nowrap">{goalie.gp}</td>
                      {/* Compact W-D-L on mobile */}
                      <td className="py-3 px-1.5 text-center font-mono sm:hidden whitespace-nowrap">
                        <span className="font-black text-lime-400">{goalie.wins}</span>
                        <span className="text-gray-500">-{goalie.draws}-{goalie.losses}</span>
                      </td>
                      {/* Separate W / D / L on tablet+ */}
                      <td className="py-3 sm:py-4 px-2 sm:px-4 text-center font-mono font-black text-lime-400 bg-lime-500/5 text-sm sm:text-base hidden sm:table-cell">
                        {goalie.wins}
                      </td>
                      <td className="py-3 sm:py-4 px-2 sm:px-3 text-center font-mono text-gray-400 hidden sm:table-cell">{goalie.draws}</td>
                      <td className="py-3 sm:py-4 px-2 sm:px-3 text-center font-mono text-gray-400 hidden sm:table-cell">{goalie.losses}</td>
                      <td className="py-3 sm:py-4 px-2 sm:px-3 text-center font-mono text-gray-400 hidden sm:table-cell">{goalie.goalsAgainst}</td>
                      <td className={`py-3 sm:py-4 px-2 sm:px-4 text-center font-mono whitespace-nowrap ${goalieSortBy === 'gaa' ? 'font-bold text-white bg-lime-500/5' : 'text-gray-300'}`}>
                        {goalie.gaa.toFixed(2)}
                      </td>
                      <td className="py-3 sm:py-4 px-2 sm:px-3 text-center font-mono text-gray-400 hidden md:table-cell">{goalie.cleanSheets}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Footer Notice */}
            <div className="p-3 sm:p-4 bg-zinc-950/60 border-t border-zinc-800/80 text-[10px] sm:text-[11px] text-gray-400 flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-6 justify-between items-start sm:items-center">
              <span>
                {isFr
                  ? 'PJ: Parties Jouées • V: Victoires • N: Nuls • D: Défaites • BC: Buts Contre • MOY: Moyenne de buts alloués • BL: Blanchissages'
                  : 'GP: Games Played • W: Wins • D: Draws • L: Losses • GA: Goals Against • GAA: Goals Against Average • CS: Clean Sheets'}
              </span>
              <span className="text-lime-400 font-bold">{isFr ? 'Coup d’envoi : 4 octobre 2026' : 'Season kickoff: October 4, 2026'}</span>
            </div>
          </div>
        )}

        {/* Bottom Navigation Link to Team Lineups */}
        <div className="mt-8 sm:mt-12 p-4 sm:p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 w-full max-w-full">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-lime-500/10 border border-lime-500/20 text-lime-400 flex items-center justify-center shrink-0">
              <Users size={20} />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-black uppercase italic text-white">
                {isFr ? 'Alignements Officiels des Équipes' : 'Official Team Lineups'}
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                {isFr
                  ? 'Consultez la composition complète des effectifs de chaque équipe pour la saison 7v7.'
                  : 'Check the complete registered player rosters for each team in the 7v7 league.'}
              </p>
            </div>
          </div>

          <Link
            to="/soccer/alignements"
            className="w-full sm:w-auto justify-center inline-flex items-center gap-2 px-5 py-3 sm:py-2.5 rounded-xl font-black text-xs uppercase tracking-wider bg-lime-400 hover:bg-lime-300 text-zinc-950 shadow-md shadow-lime-500/20 transition-all shrink-0"
          >
            <span>{isFr ? 'Voir les Alignements' : 'View Team Lineups'}</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
};
