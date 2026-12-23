import React, { createContext, useContext, ReactNode, useState, useEffect } from 'react';
import { 
  TEAMS, 
  SCHEDULE, 
  ALL_PLAYERS, 
  GOALIE_STATS,
  GAME_RECAPS,
  PLAYER_OF_THE_MONTH
} from '../constants';
import { Team, Game, PlayerStats, GoalieStats, GameRecapData, GalleryImage, PlayerOfMonth } from '../types';

type Setter<T> = (data: T | ((prev: T) => T)) => void;

interface LeagueDataContextType {
  teams: Team[];
  schedule: Game[];
  players: PlayerStats[];
  goalies: GoalieStats[];
  gameRecaps: Record<string, GameRecapData>;
  gallery: GalleryImage[];
  playerOfMonth: PlayerOfMonth;
  loading: boolean;
  setTeams: Setter<Team[]>;
  setSchedule: Setter<Game[]>;
  setPlayers: Setter<PlayerStats[]>;
  setGoalies: Setter<GoalieStats[]>;
  setGameRecaps: Setter<Record<string, GameRecapData>>;
  setGallery: Setter<GalleryImage[]>;
  setPlayerOfMonth: Setter<PlayerOfMonth>;
  resetData: () => void;
}

const LeagueDataContext = createContext<LeagueDataContextType | undefined>(undefined);

export const LeagueDataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [teams, setTeamsState] = useState<Team[]>(TEAMS);
  const [schedule, setScheduleState] = useState<Game[]>(SCHEDULE);
  const [players, setPlayersState] = useState<PlayerStats[]>(ALL_PLAYERS);
  const [goalies, setGoaliesState] = useState<GoalieStats[]>(GOALIE_STATS);
  const [gameRecaps, setGameRecapsState] = useState<Record<string, GameRecapData>>(GAME_RECAPS);
  const [gallery, setGalleryState] = useState<GalleryImage[]>([]);
  const [playerOfMonth, setPlayerOfMonthState] = useState<PlayerOfMonth>(PLAYER_OF_THE_MONTH);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Prevent automatic clearing of local storage to protect user edits
    const hasReset = localStorage.getItem('ng_force_reset_v171_dec22_gw32_nums');
    if (!hasReset) {
      localStorage.setItem('ng_force_reset_v171_dec22_gw32_nums', 'true');
      // Clear key storage items to force re-initialize with current constants.ts values
      localStorage.removeItem('ng_teams');
      localStorage.removeItem('ng_schedule');
      localStorage.removeItem('ng_players');
      localStorage.removeItem('ng_goalies');
      localStorage.removeItem('ng_recaps');
      localStorage.removeItem('ng_pom');
      
      setTeamsState(TEAMS);
      setScheduleState(SCHEDULE);
      setPlayersState(ALL_PLAYERS);
      setGoaliesState(GOALIE_STATS);
      setGameRecapsState(GAME_RECAPS);
      setGalleryState([]);
      setPlayerOfMonthState(PLAYER_OF_THE_MONTH);
      setLoading(false);
      return;
    }

    const savedTeams = localStorage.getItem('ng_teams');
    const savedSchedule = localStorage.getItem('ng_schedule');
    const savedPlayers = localStorage.getItem('ng_players');
    const savedGoalies = localStorage.getItem('ng_goalies');
    const savedRecaps = localStorage.getItem('ng_recaps');
    const savedGallery = localStorage.getItem('ng_gallery');
    const savedPOM = localStorage.getItem('ng_pom');

    if (savedTeams) {
      const parsed = JSON.parse(savedTeams);
      setTeamsState(parsed);
    }
    
    if (savedSchedule) {
      const parsed: Game[] = JSON.parse(savedSchedule);
      const updatedSchedule = parsed.map(g => {
        // If official schedule in constants.ts has updated status (e.g. played or cancelled), respect official status
        const official = SCHEDULE.find(os => os.id === g.id);
        if (official && official.status !== 'scheduled' && g.status === 'scheduled') {
          return { ...g, ...official };
        }
        if (g.homeTeamId?.startsWith('w_') || g.awayTeamId?.startsWith('w_') || g.id?.startsWith('g_w_')) {
          return { ...g, location: 'Centre Sportif Delson' };
        }
        return g;
      });
      setScheduleState(updatedSchedule);
    } else {
      setScheduleState(SCHEDULE);
    }

    if (savedPlayers) {
      const parsed: PlayerStats[] = JSON.parse(savedPlayers);
      const merged = [...parsed];
      ALL_PLAYERS.forEach(defaultP => {
        const idx = merged.findIndex(p => p.id === defaultP.id || p.name.toLowerCase().trim() === defaultP.name.toLowerCase().trim());
        if (idx === -1) {
          merged.push(defaultP);
        } else {
          merged[idx] = {
            ...merged[idx],
            teamId: defaultP.id === 'p_1778475181683' ? 'w_timbits' : merged[idx].teamId,
            secondaryTeamIds: defaultP.id === 'p_1778475181683' ? [] : (merged[idx].secondaryTeamIds || []),
            seasonTeamIds: {
              ...(defaultP.seasonTeamIds || {}),
              ...(merged[idx].seasonTeamIds || {})
            },
            seasonSecondaryTeamIds: {
              ...(defaultP.seasonSecondaryTeamIds || {}),
              ...(merged[idx].seasonSecondaryTeamIds || {}),
              ...(defaultP.id === 'p_1778475181683' ? { winter_2026_2027: [] } : {})
            }
          };
        }
      });
      setPlayersState(merged);
    } else {
      setPlayersState(ALL_PLAYERS);
    }

    if (savedGoalies) {
      const parsed: GoalieStats[] = JSON.parse(savedGoalies);
      const merged = [...parsed];
      GOALIE_STATS.forEach(defaultG => {
        const idx = merged.findIndex(g => g.id === defaultG.id || g.name.toLowerCase().trim() === defaultG.name.toLowerCase().trim());
        if (idx === -1) {
          merged.push(defaultG);
        } else {
          merged[idx] = {
            ...merged[idx],
            seasonTeamIds: {
              ...(defaultG.seasonTeamIds || {}),
              ...(merged[idx].seasonTeamIds || {})
            },
            seasonSecondaryTeamIds: {
              ...(defaultG.seasonSecondaryTeamIds || {}),
              ...(merged[idx].seasonSecondaryTeamIds || {})
            }
          };
        }
      });
      setGoaliesState(merged);
    } else {
      setGoaliesState(GOALIE_STATS);
    }

    if (savedRecaps) {
      setGameRecapsState({
        ...GAME_RECAPS,
        ...JSON.parse(savedRecaps),
        ...(GAME_RECAPS['g_w_8'] ? { g_w_8: GAME_RECAPS['g_w_8'] } : {}),
        ...(GAME_RECAPS['g_w_9'] ? { g_w_9: GAME_RECAPS['g_w_9'] } : {}),
        ...(GAME_RECAPS['g_w_10'] ? { g_w_10: GAME_RECAPS['g_w_10'] } : {}),
        ...(GAME_RECAPS['g_w_7'] ? { g_w_7: GAME_RECAPS['g_w_7'] } : {}),
        ...(GAME_RECAPS['g_w_11'] ? { g_w_11: GAME_RECAPS['g_w_11'] } : {}),
        ...(GAME_RECAPS['g_w_12'] ? { g_w_12: GAME_RECAPS['g_w_12'] } : {}),
        ...(GAME_RECAPS['g_w_13'] ? { g_w_13: GAME_RECAPS['g_w_13'] } : {}),
        ...(GAME_RECAPS['g_w_14'] ? { g_w_14: GAME_RECAPS['g_w_14'] } : {}),
        ...(GAME_RECAPS['g_w_15'] ? { g_w_15: GAME_RECAPS['g_w_15'] } : {}),
        ...(GAME_RECAPS['g_w_16'] ? { g_w_16: GAME_RECAPS['g_w_16'] } : {}),
        ...(GAME_RECAPS['g_w_17'] ? { g_w_17: GAME_RECAPS['g_w_17'] } : {}),
        ...(GAME_RECAPS['g_w_18'] ? { g_w_18: GAME_RECAPS['g_w_18'] } : {}),
        ...(GAME_RECAPS['g_w_19'] ? { g_w_19: GAME_RECAPS['g_w_19'] } : {}),
        ...(GAME_RECAPS['g_w_20'] ? { g_w_20: GAME_RECAPS['g_w_20'] } : {}),
        ...(GAME_RECAPS['g_w_21'] ? { g_w_21: GAME_RECAPS['g_w_21'] } : {}),
        ...(GAME_RECAPS['g_w_22'] ? { g_w_22: GAME_RECAPS['g_w_22'] } : {}),
        ...(GAME_RECAPS['g_w_23'] ? { g_w_23: GAME_RECAPS['g_w_23'] } : {}),
        ...(GAME_RECAPS['g_w_24'] ? { g_w_24: GAME_RECAPS['g_w_24'] } : {}),
        ...(GAME_RECAPS['g_w_25'] ? { g_w_25: GAME_RECAPS['g_w_25'] } : {}),
        ...(GAME_RECAPS['g_w_26'] ? { g_w_26: GAME_RECAPS['g_w_26'] } : {}),
        ...(GAME_RECAPS['g_w_27'] ? { g_w_27: GAME_RECAPS['g_w_27'] } : {}),
        ...(GAME_RECAPS['g_w_28'] ? { g_w_28: GAME_RECAPS['g_w_28'] } : {}),
        ...(GAME_RECAPS['g_w_29'] ? { g_w_29: GAME_RECAPS['g_w_29'] } : {}),
        ...(GAME_RECAPS['g_w_30'] ? { g_w_30: GAME_RECAPS['g_w_30'] } : {}),
        ...(GAME_RECAPS['g_w_31'] ? { g_w_31: GAME_RECAPS['g_w_31'] } : {}),
        ...(GAME_RECAPS['g_w_32'] ? { g_w_32: GAME_RECAPS['g_w_32'] } : {})
      });
    } else {
      setGameRecapsState(GAME_RECAPS);
    }
    if (savedGallery) setGalleryState(JSON.parse(savedGallery));
    if (savedPOM) {
      try {
        const parsed = JSON.parse(savedPOM);
        if (parsed && (parsed.year > PLAYER_OF_THE_MONTH.year || (parsed.year === PLAYER_OF_THE_MONTH.year && parsed.month > PLAYER_OF_THE_MONTH.month))) {
          setPlayerOfMonthState(parsed);
        } else {
          setPlayerOfMonthState(PLAYER_OF_THE_MONTH);
        }
      } catch {
        setPlayerOfMonthState(PLAYER_OF_THE_MONTH);
      }
    } else {
      setPlayerOfMonthState(PLAYER_OF_THE_MONTH);
    }
    
    setLoading(false);
  }, []);

  const createSetter = <T,>(
    setter: React.Dispatch<React.SetStateAction<T>>, 
    storageKey: string
  ): Setter<T> => (data) => {
    setter(prev => {
      const next = typeof data === 'function' ? (data as (p: T) => T)(prev) : data;
      localStorage.setItem(storageKey, JSON.stringify(next));
      return next;
    });
  };

  const setTeams = createSetter(setTeamsState, 'ng_teams');
  const setSchedule = createSetter(setScheduleState, 'ng_schedule');
  const setPlayers = createSetter(setPlayersState, 'ng_players');
  const setGoalies = createSetter(setGoaliesState, 'ng_goalies');
  const setGameRecaps = createSetter(setGameRecapsState, 'ng_recaps');
  const setGallery = createSetter(setGalleryState, 'ng_gallery');
  const setPlayerOfMonth = createSetter(setPlayerOfMonthState, 'ng_pom');

  const resetData = () => {
    localStorage.clear();
    setTeamsState(TEAMS);
    setScheduleState(SCHEDULE);
    setPlayersState(ALL_PLAYERS);
    setGoaliesState(GOALIE_STATS);
    setGameRecapsState(GAME_RECAPS);
    setGalleryState([]);
    setPlayerOfMonthState(PLAYER_OF_THE_MONTH);
  };

  return (
    <LeagueDataContext.Provider value={{ 
      teams, 
      schedule, 
      players, 
      goalies, 
      gameRecaps,
      gallery,
      playerOfMonth,
      loading,
      setTeams,
      setSchedule,
      setPlayers,
      setGoalies,
      setGameRecaps,
      setGallery,
      setPlayerOfMonth,
      resetData
    }}>
      {children}
    </LeagueDataContext.Provider>
  );
};

export const useLeagueData = () => {
  const context = useContext(LeagueDataContext);
  if (context === undefined) {
    throw new Error('useLeagueData must be used within a LeagueDataProvider');
  }
  return context;
};