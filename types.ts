export interface Team {
  id: string;
  name: string;
  gp: number; // Manual Games Played
  wins: number;
  losses: number;
  ties: number;
  points: number;
  goalsFor: number;
  goalsAgainst: number;
  logoColor: string;
  secondaryColor?: string;
  logoUrl?: string;
  regWins?: number;
  otWins?: number;
  otLosses?: number;
  regLosses?: number;
}

export interface Game {
  id: string;
  date: string;
  time: string;
  homeTeamId: string;
  awayTeamId: string;
  location: string;
  status: 'played' | 'scheduled' | 'cancelled';
  homeScore?: number;
  awayScore?: number;
  isPlayoff?: boolean;
  playoffRoundEn?: string;
  playoffRoundFr?: string;
  ending?: 'regulation' | 'ot' | 'so';
  isOvertime?: boolean;
  isShootout?: boolean;
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface PlayerStats {
  id: string;
  name: string;
  teamId: string;
  secondaryTeamIds?: string[];
  seasonTeamIds?: Record<string, string>;
  seasonSecondaryTeamIds?: Record<string, string[]>;
  gp: number; // Added manual GP
  goals: number;
  assists: number;
  points: number;
  rating?: string;
  goalieRating?: string;
  shoots?: string;
  birthDate?: string;
  weight?: string;
  height?: string;
  photoUrl?: string;
}

export interface GoalieStats {
  id: string;
  name: string;
  teamId: string;
  secondaryTeamIds?: string[];
  seasonTeamIds?: Record<string, string>;
  seasonSecondaryTeamIds?: Record<string, string[]>;
  gp: number; // Added manual GP
  wins: number;
  losses: number;
  draws: number;
  otLosses?: number;
  saves: number; // Calculated: shotsAgainst - goalsAgainst
  shotsAgainst: number;
  goalsAgainst: number;
  shutouts?: number;
  goals?: number;
  assists?: number;
  points?: number;
  rating?: string;
  goalieRating?: string;
  shoots?: string;
  birthDate?: string;
  weight?: string;
  height?: string;
  photoUrl?: string;
}

export interface GameEvent {
  id: string;
  type: 'goal' | 'penalty';
  period: number;
  time: string; // e.g., "12:30"
  teamId: string;
  player: string; // Player ID
  assist?: string; // Player ID
  assist2?: string; // Player ID
  details?: string; // For penalties (e.g., "Tripping")
  penaltyMinutes?: number;
}

export interface ShootoutAttempt {
  round: number;
  homePlayer: string;
  homeResult: 'goal' | 'miss';
  awayPlayer: string;
  awayResult: 'goal' | 'miss';
}

export interface GameRecapData {
  gameId: string;
  events: GameEvent[];
  shootout?: ShootoutAttempt[];
  goalieStats?: {
    homeGoalie?: { 
      playerId: string; 
      shotsFaced: number; 
      goalsAgainst: number; 
      saves: number; // Calculated
    };
    awayGoalie?: { 
      playerId: string; 
      shotsFaced: number; 
      goalsAgainst: number; 
      saves: number; // Calculated
    };
  };
  roster?: {
    homePlayers?: string[];
    awayPlayers?: string[];
  };
  referees?: string[];
  shots?: {
    home?: number;
    away?: number;
  };
  absentPlayers?: {
    homePlayers?: string[];
    awayPlayers?: string[];
  };
  playerNumbers?: Record<string, string | number>;
}

export interface GalleryImage {
  id: string;
  url: string;
  caption?: string;
}

export interface PlayerOfMonth {
  playerId: string;
  month: number; // 0-11
  year: number;
  gp: number;
  goals: number;
  assists: number;
  points: number;
  prizeEn: string;
  prizeFr: string;
  prize?: string;
  isGoalie?: boolean;
  wins?: number;
  losses?: number;
  draws?: number;
  savePct?: number;
  gaa?: number;
  shutouts?: number;
}
