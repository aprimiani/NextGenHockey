export interface SoccerTeam {
  id: string;
  name: string;
  shortName: string;
  logoUrl?: string;
  color: string;
  secondaryColor?: string;
  division: string;
}

export interface SoccerGoalEvent {
  teamId: string;
  scorer: string;
  number?: number;
  assists?: string[];
}

export interface SoccerCardEvent {
  teamId: string;
  player: string;
  number?: number;
  type: 'yellow' | 'red';
}

export interface SoccerMatchRecap {
  summaryEn: string;
  summaryFr: string;
  goals: SoccerGoalEvent[];
  cards: SoccerCardEvent[];
  homeRoster: { number?: number; name: string; isGoalie?: boolean; isSub?: boolean }[];
  awayRoster: { number?: number; name: string; isGoalie?: boolean; isSub?: boolean }[];
}

export interface SoccerMatch {
  id: string;
  date: string;
  time: string;
  homeTeamId: string;
  awayTeamId: string;
  homeTeamName: string;
  awayTeamName: string;
  pitch: string;
  location: string;
  status: 'upcoming' | 'completed' | 'live';
  homeScore?: number;
  awayScore?: number;
  division: string;
  week: number;
  stage?: string;
  recap?: SoccerMatchRecap;
}

export interface SoccerRosterPlayer {
  id: string;
  firstName: string;
  lastName: string;
  name: string;
  teamId: string;
  isGoalie?: boolean;
  isSub?: boolean;
}

export interface SoccerGoalieStat {
  id: string;
  name: string;
  teamName: string;
  teamId: string;
  teamIds: string[];
  teamNames: string[];
  gp: number;
  wins: number;
  draws: number;
  losses: number;
  goalsAgainst: number;
  gaa: number;
  cleanSheets: number;
}

export interface SoccerPlayerStat {
  id: string;
  name: string;
  teamName: string;
  teamId: string;
  teamIds?: string[];
  teamNames?: string[];
  secondaryTeamId?: string;
  secondaryTeamName?: string;
  number?: number;
  gp: number;
  goals: number;
  assists: number;
  points: number;
  yellowCards: number;
  redCards: number;
}

export interface SoccerTeamStanding {
  teamId: string;
  teamName: string;
  gp: number;
  wins: number;
  draws: number;
  losses: number;
  gf: number;
  ga: number;
  gd: number;
  pts: number;
}

export interface SoccerRuleItem {
  en: string;
  fr: string;
  detailEn?: string;
  detailFr?: string;
  subheadingEn?: string;
  subheadingFr?: string;
  badgeEn?: string;
  badgeFr?: string;
  badgeType?: 'yellow' | 'red' | 'orange' | 'lime' | 'blue' | 'zinc';
}

export interface SoccerRuleCategory {
  id: string;
  titleEn: string;
  titleFr: string;
  icon: string;
  rules: SoccerRuleItem[];
}

export interface SoccerPlayerOfMonth {
  playerId: string;
  name: string;
  teamId: string;
  teamName: string;
  monthEn: string;
  monthFr: string;
  year: number;
  gp: number;
  goals: number;
  assists: number;
  points: number;
  prizeEn: string;
  prizeFr: string;
}

export const SOCCER_PLAYER_OF_THE_MONTH: SoccerPlayerOfMonth = {
  playerId: 'bj_12',
  name: 'Jacob Deslauriers',
  teamId: 's_blackjacks',
  teamName: 'BlackJacks',
  monthEn: 'November',
  monthFr: 'Novembre',
  year: 2026,
  gp: 5,
  goals: 9,
  assists: 5,
  points: 14,
  prizeEn: 'Free 6-inch trio from Subway Delson & Free Haircut from CutsByMigz!',
  prizeFr: 'Trio sandwich 6 pouces gratuit de Subway Delson & Coupe de cheveux gratuite de CutsByMigz !'
};

export const SOCCER_CURRENT_SEASON = {
  id: 'fall_2026',
  nameEn: 'Fall 2026',
  nameFr: 'Automne 2026',
  startDate: '2026-10-04',
  location: 'Complexe Sportif Delson | Sainte-Catherine',
  address: '75 Bd Georges Gagné N, Delson, QC J5B 2E5',
  registrationOpen: true,
  formatEn: '7 vs 7 Turf League (6 Outfield + 1 Goalkeeper)',
  formatFr: 'Ligue Synthétique 7 c 7 (6 Joueurs + 1 Gardien)',
};

export const SOCCER_TEAMS: SoccerTeam[] = [
  {
    id: 's_faahh_united',
    name: 'Faahh United',
    shortName: 'FU',
    color: '#6b7280',
    secondaryColor: '#22c55e',
    division: '7v7 Open'
  },
  {
    id: 's_turf_terrors',
    name: 'Turf Terrors',
    shortName: 'TT',
    color: '#16a34a',
    division: '7v7 Open'
  },
  {
    id: 's_blackjacks',
    name: 'BlackJacks',
    shortName: 'BJ',
    color: '#0a0a0a',
    secondaryColor: '#22c55e',
    division: '7v7 Open'
  },
  {
    id: 's_team_4',
    name: 'Mumford & Sons',
    shortName: 'M&S',
    color: '#ffffff',
    division: '7v7 Open'
  }
];

export const SOCCER_STANDINGS: SoccerTeamStanding[] = [
  { teamId: 's_blackjacks', teamName: 'BlackJacks', gp: 10, wins: 6, draws: 0, losses: 4, gf: 48, ga: 44, gd: 4, pts: 18 },
  { teamId: 's_team_4', teamName: 'Mumford & Sons', gp: 10, wins: 5, draws: 3, losses: 2, gf: 51, ga: 35, gd: 16, pts: 18 },
  { teamId: 's_faahh_united', teamName: 'Faahh United', gp: 10, wins: 5, draws: 2, losses: 3, gf: 45, ga: 33, gd: 12, pts: 17 },
  { teamId: 's_turf_terrors', teamName: 'Turf Terrors', gp: 10, wins: 1, draws: 1, losses: 8, gf: 26, ga: 58, gd: -32, pts: 4 }
];

export const SOCCER_FINAL_PLACEMENTS = [
  { rank: 1, teamId: 's_blackjacks', teamName: 'BlackJacks', labelEn: 'Champions', labelFr: 'Champions' },
  { rank: 2, teamId: 's_team_4', teamName: 'Mumford & Sons', labelEn: 'Finalist • 2nd Place', labelFr: 'Finalistes • 2e place' },
  { rank: 3, teamId: 's_turf_terrors', teamName: 'Turf Terrors', labelEn: 'Bronze • 3rd Place', labelFr: 'Bronze • 3e place' },
  { rank: 4, teamId: 's_faahh_united', teamName: 'Faahh United', labelEn: '4th Place', labelFr: '4e place' }
];

export const SOCCER_SEASON_AWARDS = [
  {
    id: 'mvp',
    titleEn: 'MVP',
    titleFr: 'MVP',
    subtitleEn: 'Most Valuable to His Team',
    subtitleFr: 'Joueur le plus utile à son équipe',
    playerName: 'Simon Yelle',
    teamId: 's_team_4',
    teamName: 'Mumford & Sons',
    kind: 'player' as const
  },
  {
    id: 'golden_boot',
    titleEn: 'Golden Boot',
    titleFr: 'Soulier d’Or',
    subtitleEn: 'Most Points on the Season',
    subtitleFr: 'Meilleur pointeur de la saison',
    playerName: 'Moustapha Amar',
    teamId: 's_blackjacks',
    teamName: 'BlackJacks',
    kind: 'player' as const
  },
  {
    id: 'goalkeeper_of_year',
    titleEn: 'Goalkeeper of the Year',
    titleFr: 'Gardien de l’Année',
    subtitleEn: 'Best Goalie',
    subtitleFr: 'Meilleur gardien',
    playerName: 'Nicolas Primiani',
    teamId: 's_blackjacks',
    teamName: 'BlackJacks',
    kind: 'goalie' as const
  }
];

export const SOCCER_ROSTERS: Record<string, SoccerRosterPlayer[]> = {
  s_faahh_united: [
    { id: 'fu_1', firstName: 'Michael-Joseph', lastName: 'Primiani', name: 'Michael-Joseph Primiani', teamId: 's_faahh_united' },
    { id: 'fu_2', firstName: 'Gabriel', lastName: 'Savard', name: 'Gabriel Savard', teamId: 's_faahh_united' },
    { id: 'fu_3', firstName: 'Éliane', lastName: 'Martel', name: 'Éliane Martel', teamId: 's_faahh_united' },
    { id: 'fu_4', firstName: 'Benjamin', lastName: 'St-Cyr', name: 'Benjamin St-Cyr', teamId: 's_faahh_united' },
    { id: 'fu_5', firstName: 'Todd', lastName: 'Mumford', name: 'Todd Mumford', teamId: 's_faahh_united', isGoalie: true },
    { id: 'fu_6', firstName: 'Simon', lastName: 'Yelle', name: 'Simon Yelle', teamId: 's_faahh_united' },
    { id: 'fu_7', firstName: 'Meagan', lastName: 'St-Cyr', name: 'Meagan St-Cyr', teamId: 's_faahh_united' },
    { id: 'fu_8', firstName: 'Thomas', lastName: 'Yelle', name: 'Thomas Yelle', teamId: 's_faahh_united' },
    { id: 'fu_9', firstName: 'Simon', lastName: 'Berthiaume', name: 'Simon Berthiaume', teamId: 's_faahh_united' },
    { id: 'fu_10', firstName: 'Alessandro', lastName: 'Primiani', name: 'Alessandro Primiani', teamId: 's_faahh_united' },
    { id: 'fu_11', firstName: 'Meagan', lastName: 'Boutler', name: 'Meagan Boutler', teamId: 's_faahh_united' },
    { id: 'fu_12', firstName: 'Ismaele', lastName: 'Rusconi', name: 'Ismaele Rusconi', teamId: 's_faahh_united', isSub: true },
    { id: 'fu_sub_1', firstName: 'Guillaume', lastName: 'St-Pierre', name: 'Guillaume St-Pierre', teamId: 's_faahh_united', isSub: true },
    { id: 'fu_sub_2', firstName: 'Patrick', lastName: 'Savard', name: 'Patrick Savard', teamId: 's_faahh_united', isSub: true },
    { id: 'fu_sub_3', firstName: 'Lucas', lastName: 'Savard', name: 'Lucas Savard', teamId: 's_faahh_united', isSub: true },
    { id: 'fu_sub_4', firstName: 'Santiago', lastName: 'Ballan', name: 'Santiago Ballan', teamId: 's_faahh_united', isSub: true },
    { id: 'fu_sub_5', firstName: 'Jonathan', lastName: 'Primiani', name: 'Jonathan Primiani', teamId: 's_faahh_united', isSub: true },
    { id: 'fu_sub_6', firstName: 'Zachary', lastName: 'Savard', name: 'Zachary Savard', teamId: 's_faahh_united', isSub: true },
  ],
  s_blackjacks: [
    { id: 'bj_1', firstName: 'Nicolas', lastName: 'Primiani', name: 'Nicolas Primiani', teamId: 's_blackjacks', isGoalie: true },
    { id: 'bj_2', firstName: 'Moustapha', lastName: 'Amar', name: 'Moustapha Amar', teamId: 's_blackjacks' },
    { id: 'bj_3', firstName: 'Nathan', lastName: 'Essono', name: 'Nathan Essono', teamId: 's_blackjacks' },
    { id: 'bj_4', firstName: 'Amelia', lastName: 'Benabid', name: 'Amelia Benabid', teamId: 's_blackjacks' },
    { id: 'bj_5', firstName: 'Émy', lastName: 'Larivière', name: 'Émy Larivière', teamId: 's_blackjacks' },
    { id: 'bj_6', firstName: 'Alessandro', lastName: 'Primiani', name: 'Alessandro Primiani', teamId: 's_blackjacks' },
    { id: 'bj_7', firstName: 'Meagan', lastName: 'Boutler', name: 'Meagan Boutler', teamId: 's_blackjacks' },
    { id: 'bj_8', firstName: 'Brandon', lastName: 'De Sousa', name: 'Brandon De Sousa', teamId: 's_blackjacks' },
    { id: 'bj_10', firstName: 'Brenden', lastName: 'Thomas-Bynoe', name: 'Brenden Thomas-Bynoe', teamId: 's_blackjacks' },
    { id: 'bj_11', firstName: 'Miguel', lastName: 'Lelievre', name: 'Miguel Lelievre', teamId: 's_blackjacks' },
    { id: 'bj_12', firstName: 'Jacob', lastName: 'Deslauriers', name: 'Jacob Deslauriers', teamId: 's_blackjacks' },
    { id: 'bj_sub_4', firstName: 'Jassir', lastName: 'Chaibi', name: 'Jassir Chaibi', teamId: 's_blackjacks' },
    { id: 'bj_sub_1', firstName: 'Alexander', lastName: 'Lowden', name: 'Alexander Lowden', teamId: 's_blackjacks', isSub: true },
    { id: 'bj_sub_2', firstName: 'Emma', lastName: 'Fernandes', name: 'Emma Fernandes', teamId: 's_blackjacks', isSub: true },
    { id: 'bj_sub_3', firstName: 'Jack', lastName: 'Barriault', name: 'Jack Barriault', teamId: 's_blackjacks', isSub: true },
    { id: 'bj_sub_5', firstName: 'Jonathan', lastName: 'Primiani', name: 'Jonathan Primiani', teamId: 's_blackjacks', isSub: true },
  ],
  s_turf_terrors: [
    { id: 'tt_1', firstName: 'Evan', lastName: 'Sinclair', name: 'Evan Sinclair', teamId: 's_turf_terrors', isGoalie: true },
    { id: 'tt_2', firstName: 'Zachary', lastName: 'Bailey', name: 'Zachary Bailey', teamId: 's_turf_terrors' },
    { id: 'tt_3', firstName: 'Joshua', lastName: 'Bubis', name: 'Joshua Bubis', teamId: 's_turf_terrors' },
    { id: 'tt_4', firstName: 'Benjamin', lastName: 'Morton', name: 'Benjamin Morton', teamId: 's_turf_terrors' },
    { id: 'tt_5', firstName: 'Timothy', lastName: 'Gilmore', name: 'Timothy Gilmore', teamId: 's_turf_terrors' },
    { id: 'tt_6', firstName: 'Jean Luc', lastName: 'Feliciano', name: 'Jean Luc Feliciano', teamId: 's_turf_terrors' },
    { id: 'tt_7', firstName: 'Phenix', lastName: 'Mangerpan', name: 'Phenix Mangerpan', teamId: 's_turf_terrors' },
    { id: 'tt_8', firstName: 'Tristan', lastName: 'Snowden', name: 'Tristan Snowden', teamId: 's_turf_terrors' },
    { id: 'tt_9', firstName: 'Abigael', lastName: 'O\'Rourke', name: 'Abigael O\'Rourke', teamId: 's_turf_terrors' },
    { id: 'tt_10', firstName: 'Ciera', lastName: 'MacDavid', name: 'Ciera MacDavid', teamId: 's_turf_terrors' },
    { id: 'tt_11', firstName: 'Shawn', lastName: 'Chiniah', name: 'Shawn Chiniah', teamId: 's_turf_terrors' },
    { id: 'tt_12', firstName: 'Lydia', lastName: 'Côté', name: 'Lydia Côté', teamId: 's_turf_terrors' },
    { id: 'tt_sub_1', firstName: 'Melanie', lastName: 'Drapeau', name: 'Melanie Drapeau', teamId: 's_turf_terrors', isSub: true },
    { id: 'tt_sub_2', firstName: 'Ilya', lastName: 'Naumkin', name: 'Ilya Naumkin', teamId: 's_turf_terrors', isSub: true },
    { id: 'tt_sub_3', firstName: 'Luna', lastName: 'Gendron', name: 'Luna Gendron', teamId: 's_turf_terrors', isSub: true },
    { id: 'tt_sub_4', firstName: 'Antoine', lastName: 'Cyr', name: 'Antoine Cyr', teamId: 's_turf_terrors', isSub: true },
    { id: 'tt_sub_5', firstName: 'Alexis', lastName: 'Rondeau', name: 'Alexis Rondeau', teamId: 's_turf_terrors', isSub: true },
  ],
  s_team_4: [
    { id: 't4_1', firstName: 'Alexandre', lastName: 'Stefanson', name: 'Alexandre Stefanson', teamId: 's_team_4' },
    { id: 't4_2', firstName: 'Calvin', lastName: 'Watt', name: 'Calvin Watt', teamId: 's_team_4' },
    { id: 't4_3', firstName: 'Todd', lastName: 'Mumford', name: 'Todd Mumford', teamId: 's_team_4', isGoalie: true },
    { id: 't4_4', firstName: 'Simon', lastName: 'Yelle', name: 'Simon Yelle', teamId: 's_team_4' },
    { id: 't4_5', firstName: 'Michael-Joseph', lastName: 'Primiani', name: 'Michael-Joseph Primiani', teamId: 's_team_4' },
    { id: 't4_6', firstName: 'Alexis', lastName: 'Watt', name: 'Alexis Watt', teamId: 's_team_4' },
    { id: 't4_7', firstName: 'Pierre-Luc', lastName: 'Tremblay', name: 'Pierre-Luc Tremblay', teamId: 's_team_4' },
    { id: 't4_12', firstName: 'Brandon', lastName: 'Garcia', name: 'Brandon Garcia', teamId: 's_team_4' },
    { id: 't4_13', firstName: 'Samuel', lastName: 'Courville', name: 'Samuel Courville', teamId: 's_team_4' },
    { id: 't4_10', firstName: 'Ismaele', lastName: 'Rusconi', name: 'Ismaele Rusconi', teamId: 's_team_4', isSub: true },
    { id: 't4_11', firstName: 'Nolan', lastName: 'Snowman-Brooks', name: 'Nolan Snowman-Brooks', teamId: 's_team_4', isSub: true },
    { id: 't4_sub_1', firstName: 'Matthew', lastName: 'Vasquez', name: 'Matthew Vasquez', teamId: 's_team_4', isSub: true },
    { id: 't4_sub_2', firstName: 'Sean', lastName: 'Nicolie', name: 'Sean Nicolie', teamId: 's_team_4', isSub: true },
    { id: 't4_sub_3', firstName: 'Jonathan', lastName: 'Primiani', name: 'Jonathan Primiani', teamId: 's_team_4', isSub: true },
    { id: 't4_sub_4', firstName: 'Gab', lastName: 'Duquette', name: 'Gab Duquette', teamId: 's_team_4', isSub: true },
    { id: 't4_sub_5', firstName: 'Daniel', lastName: 'Donici', name: 'Daniel Donici', teamId: 's_team_4', isSub: true },
    { id: 't4_sub_6', firstName: 'Santiago', lastName: 'Ballan', name: 'Santiago Ballan', teamId: 's_team_4', isSub: true },
    { id: 't4_sub_7', firstName: 'Sophie', lastName: 'Lefebvre-Gagon', name: 'Sophie Lefebvre-Gagon', teamId: 's_team_4', isSub: true },
    { id: 't4_sub_8', firstName: 'Joao', lastName: 'Riveros', name: 'Joao Riveros', teamId: 's_team_4', isSub: true },
  ]
};

export const ALL_SOCCER_PLAYERS: SoccerRosterPlayer[] = Object.values(SOCCER_ROSTERS).flat();

const RECORDED_PLAYER_STATS: Record<string, { gp: number; goals: number; assists: number; yellowCards?: number; redCards?: number }> = {
  // Goals leaders & contributors
  'alexandre stefanson': { gp: 9, goals: 19, assists: 0 },
  'jacob deslauriers': { gp: 10, goals: 13, assists: 8 },
  'michael-joseph primiani': { gp: 16, goals: 10, assists: 8 },
  'moustapha amar': { gp: 12, goals: 8, assists: 13 },
  'meagan boutler': { gp: 16, goals: 6, assists: 8 },
  'alessandro primiani': { gp: 22, goals: 11, assists: 5 },
  'matthew vasquez': { gp: 4, goals: 6, assists: 1 },
  'ilya naumkin': { gp: 11, goals: 9, assists: 10 },
  'benjamin morton': { gp: 10, goals: 11, assists: 1 },
  'ismaele rusconi': { gp: 2, goals: 5, assists: 0 },
  'nolan snowman-brooks': { gp: 3, goals: 5, assists: 0 },
  'gabriel savard': { gp: 13, goals: 6, assists: 6 },
  'lucas savard': { gp: 6, goals: 13, assists: 1 },
  'brenden thomas-bynoe': { gp: 10, goals: 4, assists: 1 },
  'miguel lelievre': { gp: 4, goals: 5, assists: 3 },
  'brandon garcia': { gp: 11, goals: 7, assists: 0 },
  'timothy gilmore': { gp: 9, goals: 3, assists: 1 },
  'jonathan primiani': { gp: 10, goals: 5, assists: 2 },
  'simon berthiaume': { gp: 9, goals: 5, assists: 0 },
  'amelia benabid': { gp: 11, goals: 3, assists: 0 },
  'amelia banabid': { gp: 11, goals: 3, assists: 0 },
  'simon yelle': { gp: 18, goals: 5, assists: 4 },
  'jean luc feliciano': { gp: 10, goals: 5, assists: 0 },
  'nathan essono': { gp: 10, goals: 4, assists: 2 },
  'antoine cyr': { gp: 1, goals: 2, assists: 0 },
  'jassir chaibi': { gp: 6, goals: 3, assists: 2 },
  'santiago ballan': { gp: 4, goals: 3, assists: 0 },
  'samuel courville': { gp: 6, goals: 2, assists: 0 },
  'calvin watt': { gp: 7, goals: 3, assists: 2 },
  'brandon de sousa': { gp: 9, goals: 6, assists: 0 },
  'jack barriault': { gp: 1, goals: 1, assists: 0 },
  'guillaume st-pierre': { gp: 5, goals: 5, assists: 0 },
  'zachary savard': { gp: 3, goals: 1, assists: 1 },
  'joao riveros': { gp: 2, goals: 2, assists: 0 },
  'daniel donici': { gp: 3, goals: 2, assists: 1 },
  'alexis watt': { gp: 7, goals: 1, assists: 2 },
  'shawn chiniah': { gp: 9, goals: 0, assists: 1 },
  'nicolas primiani': { gp: 7, goals: 0, assists: 1 },
  'evan sinclair': { gp: 13, goals: 0, assists: 2 },
  'ciera macdavid': { gp: 12, goals: 0, assists: 1 },
  'joshua bubis': { gp: 13, goals: 0, assists: 1, yellowCards: 1 },
  'éliane martel': { gp: 13, goals: 1, assists: 1 },
  'lydia côté': { gp: 10, goals: 1, assists: 1 },
  'pierre-luc tremblay': { gp: 10, goals: 0, assists: 2 },
  'émy larivière': { gp: 10, goals: 1, assists: 0 },
  'gab duquette': { gp: 3, goals: 0, assists: 1 },
  'phenix mangerpan': { gp: 11, goals: 0, assists: 1 },
  // Players with 0 points
  'todd mumford': { gp: 14, goals: 0, assists: 0 },
  'thomas yelle': { gp: 14, goals: 0, assists: 0 },
  'benjamin st-cyr': { gp: 12, goals: 0, assists: 0 },
  'tristan snowden': { gp: 9, goals: 0, assists: 0 },
  'zachary bailey': { gp: 10, goals: 0, assists: 0 },
  'abigael o\'rourke': { gp: 5, goals: 0, assists: 0 },
  'meagan st-cyr': { gp: 9, goals: 0, assists: 0 },
  'luna gendron': { gp: 7, goals: 0, assists: 0 },
  'patrick savard': { gp: 6, goals: 0, assists: 0 },
  'alexis rondeau': { gp: 2, goals: 0, assists: 0 },
  'sean nicolie': { gp: 1, goals: 0, assists: 0 },
  'melanie drapeau': { gp: 1, goals: 0, assists: 0 },
  'alexander lowden': { gp: 1, goals: 0, assists: 0 },
  'emma fernandes': { gp: 1, goals: 0, assists: 0 },
  'sophie lefebvre-gagon': { gp: 1, goals: 0, assists: 0 },
};

export const SOCCER_PLAYER_STATS: SoccerPlayerStat[] = (() => {
  const grouped = new Map<string, { fullTime: SoccerRosterPlayer[]; subs: SoccerRosterPlayer[] }>();

  ALL_SOCCER_PLAYERS.forEach(p => {
    const key = p.name.trim().toLowerCase();
    if (!grouped.has(key)) {
      grouped.set(key, { fullTime: [], subs: [] });
    }
    const bucket = grouped.get(key)!;
    if (p.isSub) {
      bucket.subs.push(p);
    } else {
      bucket.fullTime.push(p);
    }
  });

  const result: SoccerPlayerStat[] = [];

  grouped.forEach(({ fullTime, subs }, key) => {
    // Prefer full-time teams if the player belongs to any; only use sub teams if player is exclusively a sub
    const primaryEntries = fullTime.length > 0 ? fullTime : subs;
    const first = primaryEntries[0];
    if (!first) return;

    const stats = RECORDED_PLAYER_STATS[key] || { gp: 0, goals: 0, assists: 0 };
    const teamIds: string[] = [];
    const teamNames: string[] = [];

    primaryEntries.forEach(entry => {
      if (!teamIds.includes(entry.teamId)) {
        teamIds.push(entry.teamId);
        const tName = SOCCER_TEAMS.find(t => t.id === entry.teamId)?.name || '';
        if (tName && !teamNames.includes(tName)) {
          teamNames.push(tName);
        }
      }
    });

    result.push({
      id: first.id,
      name: first.name,
      teamId: teamIds[0] || first.teamId,
      teamName: teamNames.join(' / '),
      teamIds,
      teamNames,
      secondaryTeamId: teamIds[1],
      secondaryTeamName: teamNames[1],
      gp: stats.gp,
      goals: stats.goals,
      assists: stats.assists,
      points: stats.goals + stats.assists,
      yellowCards: stats.yellowCards || 0,
      redCards: stats.redCards || 0
    });
  });

  return result;
})();

export const SOCCER_SCHEDULE: SoccerMatch[] = [
  // Week 2 - Sunday, October 11, 2026
  {
    id: 's_m_w2_1',
    week: 2,
    date: '2026-10-11',
    time: '20:00',
    homeTeamId: 's_faahh_united',
    awayTeamId: 's_team_4',
    homeTeamName: 'Faah United',
    awayTeamName: 'Mumford & Sons',
    pitch: 'Complexe Sportif Delson | Sainte-Catherine',
    location: 'Complexe Sportif Delson | Sainte-Catherine',
    status: 'completed',
    homeScore: 4,
    awayScore: 5,
    division: '7v7 Open',
    recap: {
      summaryEn: 'Mumford & Sons edged Faah United 5–4 in an electric Week 2 encounter. Matthew Vasquez led Mumford & Sons with 4 goals alongside a goal from Alexandre Stefanson. Faah United countered with tallies from Guillaume St-Pierre, Alessandro Primiani, Gabriel Savard, and Meagan Boutler in a tightly contested match.',
      summaryFr: 'Mumford & Sons s\'est imposé 5–4 face à Faah United lors d\'un duel très disputé de la Semaine 2. Matthew Vasquez a mené Mumford & Sons avec 4 buts aux côtés d\'un but d\'Alexandre Stefanson. Faah United a répliqué avec des réussites de Guillaume St-Pierre, Alessandro Primiani, Gabriel Savard et Meagan Boutler.',
      goals: [
        { teamId: 's_faahh_united', scorer: 'Guillaume St-Pierre', number: 2 },
        { teamId: 's_faahh_united', scorer: 'Alessandro Primiani', number: 5 },
        { teamId: 's_faahh_united', scorer: 'Gabriel Savard', number: 8 },
        { teamId: 's_faahh_united', scorer: 'Meagan Boutler', number: 4 },
        { teamId: 's_team_4', scorer: 'Matthew Vasquez', number: 3 },
        { teamId: 's_team_4', scorer: 'Matthew Vasquez', number: 3 },
        { teamId: 's_team_4', scorer: 'Matthew Vasquez', number: 3 },
        { teamId: 's_team_4', scorer: 'Matthew Vasquez', number: 3 },
        { teamId: 's_team_4', scorer: 'Alexandre Stefanson', number: 37 },
      ],
      cards: [],
      homeRoster: [
        { number: 5, name: 'Alessandro Primiani' },
        { number: 8, name: 'Gabriel Savard' },
        { number: 4, name: 'Meagan Boutler' },
        { number: 9, name: 'Éliane Martel' },
        { number: 3, name: 'Benjamin St-Cyr' },
        { number: 2, name: 'Guillaume St-Pierre', isSub: true },
      ],
      awayRoster: [
        { number: 73, name: 'Todd Mumford', isGoalie: true },
        { number: 4, name: 'Simon Yelle' },
        { number: 5, name: 'Brandon Garcia' },
        { number: 37, name: 'Alexandre Stefanson' },
        { number: 3, name: 'Matthew Vasquez', isSub: true },
        { number: 11, name: 'Thomas Yelle', isSub: true },
        { number: 8, name: 'Sean Nicolie', isSub: true },
      ]
    }
  },
  {
    id: 's_m_w2_2',
    week: 2,
    date: '2026-10-11',
    time: '21:00',
    homeTeamId: 's_blackjacks',
    awayTeamId: 's_turf_terrors',
    homeTeamName: 'BlackJacks',
    awayTeamName: 'Turf Terrors',
    pitch: 'Complexe Sportif Delson | Sainte-Catherine',
    location: 'Complexe Sportif Delson | Sainte-Catherine',
    status: 'completed',
    homeScore: 0,
    awayScore: 3,
    division: '7v7 Open',
    recap: {
      summaryEn: 'Turf Terrors secured their first win of the season with a 3–0 shutout over BlackJacks. After a defensive battle in the opening half, Turf Terrors erupted in the second period with a brace from Antoine Cyr and a clinical finish from Ilya Naumkin to capture all three points.',
      summaryFr: 'Turf Terrors a signé sa première victoire de la saison en blanchissant les BlackJacks 3–0. Après une première demie défensive et serrée, Turf Terrors a débloqué en deuxième période grâce à un doublé d\'Antoine Cyr et un but opportun d\'Ilya Naumkin pour empocher les trois points.',
      goals: [
        { teamId: 's_turf_terrors', scorer: 'Ilya Naumkin', number: 6 },
        { teamId: 's_turf_terrors', scorer: 'Antoine Cyr', number: 5 },
        { teamId: 's_turf_terrors', scorer: 'Antoine Cyr', number: 5 },
      ],
      cards: [],
      homeRoster: [
        { number: 2, name: 'Moustapha Amar' },
        { number: 3, name: 'Amelia Benabid' },
        { number: 11, name: 'Émy Larivière' },
        { number: 4, name: 'Meagan Boutler' },
        { number: 10, name: 'Brandon De Sousa' },
        { number: 9, name: 'Charlotte Soucy' },
        { number: 6, name: 'Brenden Thomas-Bynoe' },
        { number: 5, name: 'Alessandro Primiani' },
        { number: 12, name: 'Alexander Lowden', isSub: true },
        { number: 1, name: 'Emma Fernandes', isGoalie: true, isSub: true },
      ],
      awayRoster: [
        { number: 3, name: 'Joshua Bubis' },
        { number: 10, name: 'Timothy Gilmore' },
        { number: 12, name: 'Jean Luc Feliciano' },
        { number: 11, name: 'Phenix Mangerpan' },
        { number: 9, name: 'Tristan Snowden' },
        { number: 8, name: 'Ciera MacDavid' },
        { number: 2, name: 'Melanie Drapeau', isSub: true },
        { number: 6, name: 'Ilya Naumkin', isSub: true },
        { number: 4, name: 'Luna Gendron', isSub: true },
        { number: 5, name: 'Antoine Cyr', isSub: true },
      ]
    }
  },
  // Week 1 - Sunday, October 4, 2026
  {
    id: 's_m_w1_1',
    week: 1,
    date: '2026-10-04',
    time: '20:00',
    homeTeamId: 's_faahh_united',
    awayTeamId: 's_turf_terrors',
    homeTeamName: 'Faah United',
    awayTeamName: 'Turf Terrors',
    pitch: 'Complexe Sportif Delson | Sainte-Catherine',
    location: 'Complexe Sportif Delson | Sainte-Catherine',
    status: 'completed',
    homeScore: 7,
    awayScore: 2,
    division: '7v7 Open',
    recap: {
      summaryEn: 'Faah United opened the Fall 2026 season with a decisive 7–2 victory over Turf Terrors. Simon Berthiaume and Ismaele Rusconi each netted a brace (2 goals), while Simon Yelle, Michael-Joseph Primiani, and Meagan Boutler added single tallies. Timothy Gilmore and Benjamin Morton scored for Turf Terrors.',
      summaryFr: 'Faah United a lancé la saison Automne 2026 avec une victoire convaincante de 7–2 contre Turf Terrors. Simon Berthiaume et Ismaele Rusconi ont chacun inscrit un doublé (2 buts), tandis que Simon Yelle, Michael-Joseph Primiani et Meagan Boutler ont ajouté un but chacun. Timothy Gilmore et Benjamin Morton ont marqué pour Turf Terrors.',
      goals: [
        { teamId: 's_faahh_united', scorer: 'Simon Yelle', number: 9 },
        { teamId: 's_faahh_united', scorer: 'Simon Berthiaume', number: 12 },
        { teamId: 's_faahh_united', scorer: 'Michael-Joseph Primiani', number: 6 },
        { teamId: 's_faahh_united', scorer: 'Ismaele Rusconi', number: 11 },
        { teamId: 's_faahh_united', scorer: 'Ismaele Rusconi', number: 11 },
        { teamId: 's_faahh_united', scorer: 'Meagan Boutler', number: 4 },
        { teamId: 's_faahh_united', scorer: 'Simon Berthiaume', number: 12 },
        { teamId: 's_turf_terrors', scorer: 'Timothy Gilmore', number: 5 },
        { teamId: 's_turf_terrors', scorer: 'Benjamin Morton', number: 4 },
      ],
      cards: [
        { teamId: 's_turf_terrors', player: 'Joshua Bubis', number: 3, type: 'yellow' }
      ],
      homeRoster: [
        { number: 6, name: 'Michael-Joseph Primiani' },
        { number: 8, name: 'Gabriel Savard' },
        { number: 3, name: 'Éliane Martel' },
        { number: 2, name: 'Benjamin St-Cyr' },
        { number: 73, name: 'Todd Mumford', isGoalie: true },
        { number: 9, name: 'Simon Yelle' },
        { number: 10, name: 'Meagan St-Cyr' },
        { number: 7, name: 'Thomas Yelle' },
        { number: 12, name: 'Simon Berthiaume' },
        { number: 5, name: 'Alessandro Primiani' },
        { number: 4, name: 'Meagan Boutler' },
        { number: 11, name: 'Ismaele Rusconi', isSub: true },
      ],
      awayRoster: [
        { number: 1, name: 'Evan Sinclair', isGoalie: true },
        { number: 2, name: 'Zachary Bailey' },
        { number: 3, name: 'Joshua Bubis' },
        { number: 4, name: 'Benjamin Morton' },
        { number: 5, name: 'Timothy Gilmore' },
        { number: 6, name: 'Jean Luc Feliciano' },
        { number: 7, name: 'Phenix Mangerpan' },
        { number: 8, name: 'Tristan Snowden' },
        { number: 9, name: 'Abigael O\'Rourke' },
        { number: 10, name: 'Ciera MacDavid' },
        { number: 11, name: 'Shawn Chiniah' },
        { number: 12, name: 'Lydia Côté' },
      ]
    }
  },
  {
    id: 's_m_w1_2',
    week: 1,
    date: '2026-10-04',
    time: '21:00',
    homeTeamId: 's_blackjacks',
    awayTeamId: 's_team_4',
    homeTeamName: 'BlackJacks',
    awayTeamName: 'Mumford & Sons',
    pitch: 'Complexe Sportif Delson | Sainte-Catherine',
    location: 'Complexe Sportif Delson | Sainte-Catherine',
    status: 'completed',
    homeScore: 3,
    awayScore: 12,
    division: '7v7 Open',
    recap: {
      summaryEn: 'Mumford & Sons powered past BlackJacks 12–3 in a high-scoring Week 1 showdown. Alexandre Stefanson (4 goals) and Nolan Snowman-Brooks (4 goals) led the offensive surge alongside a hat trick from Ismaele Rusconi (3 goals) and a brace from Michael-Joseph Primiani (2 goals). For BlackJacks, Brenden Thomas-Bynoe, Moustapha Amar, and Nathan Essono found the back of the net, with Amar and Meagan Boutler each recording 2 assists.',
      summaryFr: 'Mumford & Sons s\'est imposé 12–3 face aux BlackJacks lors d\'un duel offensif de la Semaine 1. Alexandre Stefanson (4 buts) et Nolan Snowman-Brooks (4 buts) ont mené l\'attaque, appuyés par un tour du chapeau d\'Ismaele Rusconi (3 buts) et un doublé de Michael-Joseph Primiani (2 buts). Du côté des BlackJacks, Brenden Thomas-Bynoe, Moustapha Amar et Nathan Essono ont trouvé le fond du filet, avec 2 passes décisives chacun pour Amar et Meagan Boutler.',
      goals: [
        { teamId: 's_team_4', scorer: 'Alexandre Stefanson', number: 37 },
        { teamId: 's_team_4', scorer: 'Alexandre Stefanson', number: 37 },
        { teamId: 's_team_4', scorer: 'Alexandre Stefanson', number: 37 },
        { teamId: 's_team_4', scorer: 'Alexandre Stefanson', number: 37 },
        { teamId: 's_team_4', scorer: 'Ismaele Rusconi', number: 17 },
        { teamId: 's_team_4', scorer: 'Michael-Joseph Primiani', number: 13 },
        { teamId: 's_team_4', scorer: 'Michael-Joseph Primiani', number: 13 },
        { teamId: 's_team_4', scorer: 'Ismaele Rusconi', number: 17 },
        { teamId: 's_team_4', scorer: 'Ismaele Rusconi', number: 17 },
        { teamId: 's_team_4', scorer: 'Nolan Snowman-Brooks', number: 32 },
        { teamId: 's_team_4', scorer: 'Nolan Snowman-Brooks', number: 32 },
        { teamId: 's_team_4', scorer: 'Nolan Snowman-Brooks', number: 32 },
        { teamId: 's_team_4', scorer: 'Nolan Snowman-Brooks', number: 32 },
        { teamId: 's_blackjacks', scorer: 'Brenden Thomas-Bynoe', number: 9, assists: ['Moustapha Amar', 'Meagan Boutler'] },
        { teamId: 's_blackjacks', scorer: 'Moustapha Amar', number: 2, assists: ['Nicolas Primiani'] },
        { teamId: 's_blackjacks', scorer: 'Nathan Essono', number: 3, assists: ['Moustapha Amar', 'Meagan Boutler'] },
      ],
      cards: [],
      homeRoster: [
        { number: 1, name: 'Nicolas Primiani', isGoalie: true },
        { number: 2, name: 'Moustapha Amar' },
        { number: 3, name: 'Nathan Essono' },
        { number: 4, name: 'Amelia Benabid' },
        { number: 5, name: 'Émy Larivière' },
        { number: 6, name: 'Meagan Boutler' },
        { number: 7, name: 'Brandon De Sousa' },
        { number: 8, name: 'Charlotte Soucy' },
        { number: 9, name: 'Brenden Thomas-Bynoe' },
        { number: 10, name: 'Alessandro Primiani' },
      ],
      awayRoster: [
        { number: 37, name: 'Alexandre Stefanson' },
        { number: 2, name: 'Calvin Watt' },
        { number: 3, name: 'Todd Mumford', isGoalie: true },
        { number: 4, name: 'Simon Yelle' },
        { number: 13, name: 'Michael-Joseph Primiani' },
        { number: 6, name: 'Alexis Watt' },
        { number: 7, name: 'Pierre-Luc Tremblay' },
        { number: 8, name: 'Gabriel Savard' },
        { number: 9, name: 'Éliane Martel' },
        { number: 17, name: 'Ismaele Rusconi', isSub: true },
        { number: 32, name: 'Nolan Snowman-Brooks' },
      ]
    }
  },
  // Week 3 - Sunday, October 25, 2026
  {
    id: 's_m_w3_1',
    week: 3,
    date: '2026-10-25',
    time: '20:00',
    homeTeamId: 's_faahh_united',
    awayTeamId: 's_blackjacks',
    homeTeamName: 'Faahh United',
    awayTeamName: 'BlackJacks',
    pitch: 'Complexe Sportif Delson | Sainte-Catherine',
    location: 'Complexe Sportif Delson | Sainte-Catherine',
    status: 'completed',
    homeScore: 1,
    awayScore: 5,
    division: '7v7 Open',
    stage: 'Regular Season',
    recap: {
      summaryEn: 'BlackJacks delivered a sensational performance to capture their first victory of the season with a commanding 5–1 win over Faahh United. Jack Barriault, Matthew Vasquez, and Alessandro Primiani fired BlackJacks to a 3–1 halftime lead, while Brandon De Sousa and Jacob Deslauriers rounded out the scoring in the second half. Lucas Savard tallied the solitary goal for Faahh United.',
      summaryFr: 'Les BlackJacks ont livré une performance éclatante pour signer leur première victoire de la saison en l\'emportant 5–1 contre Faahh United. Jack Barriault, Matthew Vasquez et Alessandro Primiani ont propulsé les BlackJacks avec une avance de 3–1 à la mi-temps, avant que Brandon De Sousa et Jacob Deslauriers n\'ajoutent d\'autres buts en deuxième demie. Lucas Savard a inscrit le seul but de Faahh United.',
      goals: [
        { teamId: 's_blackjacks', scorer: 'Jack Barriault', number: 3 },
        { teamId: 's_blackjacks', scorer: 'Matthew Vasquez', number: 9 },
        { teamId: 's_blackjacks', scorer: 'Alessandro Primiani', number: 94 },
        { teamId: 's_faahh_united', scorer: 'Lucas Savard', number: 11 },
        { teamId: 's_blackjacks', scorer: 'Brandon De Sousa', number: 5 },
        { teamId: 's_blackjacks', scorer: 'Jacob Deslauriers', number: 1 },
      ],
      cards: [],
      homeRoster: [
        { name: 'Patrick Savard', isGoalie: true, isSub: true },
        { number: 8, name: 'Gabriel Savard' },
        { number: 21, name: 'Éliane Martel' },
        { number: 66, name: 'Benjamin St-Cyr' },
        { number: 17, name: 'Simon Yelle' },
        { number: 15, name: 'Meagan St-Cyr' },
        { number: 26, name: 'Thomas Yelle' },
        { number: 61, name: 'Simon Berthiaume' },
        { number: 13, name: 'Michael-Joseph Primiani' },
        { number: 11, name: 'Lucas Savard', isSub: true },
        { number: 4, name: 'Guillaume St-Pierre', isSub: true },
      ],
      awayRoster: [
        { name: 'Todd Mumford', isGoalie: true, isSub: true },
        { number: 8, name: 'Moustapha Amar' },
        { number: 2, name: 'Nathan Essono' },
        { number: 6, name: 'Amelia Benabid' },
        { number: 4, name: 'Meagan Boutler' },
        { number: 5, name: 'Brandon De Sousa' },
        { number: 0, name: 'Miguel Lelievre' },
        { number: 15, name: 'Brenden Thomas-Bynoe' },
        { number: 94, name: 'Alessandro Primiani' },
        { number: 1, name: 'Jacob Deslauriers' },
        { number: 3, name: 'Jack Barriault', isSub: true },
        { number: 9, name: 'Matthew Vasquez', isSub: true },
      ]
    }
  },
  {
    id: 's_m_w3_2',
    week: 3,
    date: '2026-10-25',
    time: '21:00',
    homeTeamId: 's_turf_terrors',
    awayTeamId: 's_team_4',
    homeTeamName: 'Turf Terrors',
    awayTeamName: 'Mumford & Sons',
    pitch: 'Complexe Sportif Delson | Sainte-Catherine',
    location: 'Complexe Sportif Delson | Sainte-Catherine',
    status: 'completed',
    homeScore: 4,
    awayScore: 6,
    division: '7v7 Open',
    stage: 'Regular Season',
    recap: {
      summaryEn: 'Mumford & Sons maintained their perfect record with an electric 6–4 triumph over Turf Terrors. Alexandre Stefanson starred with a four-goal masterclass, supported by tallies from Calvin Watt and Brandon Garcia. Turf Terrors mounted a ferocious attack with braces from both Jean Luc Feliciano and Benjamin Morton.',
      summaryFr: 'Mumford & Sons a conservé sa fiche parfaite grâce à un triomphe endiablé de 6–4 face aux Turf Terrors. Alexandre Stefanson a brillé de tous ses feux avec un retentissant quadruplé (4 buts), épaulé par les filets de Calvin Watt et Brandon Garcia. Les Turf Terrors ont répliqué avec vigueur grâce à des doublés signés Jean Luc Feliciano et Benjamin Morton.',
      goals: [
        { teamId: 's_turf_terrors', scorer: 'Jean Luc Feliciano', number: 11, assists: ['Shawn Chiniah'] },
        { teamId: 's_team_4', scorer: 'Alexandre Stefanson', number: 10 },
        { teamId: 's_team_4', scorer: 'Alexandre Stefanson', number: 10 },
        { teamId: 's_team_4', scorer: 'Calvin Watt', number: 1 },
        { teamId: 's_turf_terrors', scorer: 'Benjamin Morton', number: 4, assists: ['Ilya Naumkin'] },
        { teamId: 's_turf_terrors', scorer: 'Jean Luc Feliciano', number: 11, assists: ['Timothy Gilmore'] },
        { teamId: 's_turf_terrors', scorer: 'Benjamin Morton', number: 4 },
        { teamId: 's_team_4', scorer: 'Alexandre Stefanson', number: 10 },
        { teamId: 's_team_4', scorer: 'Brandon Garcia', number: 5 },
        { teamId: 's_team_4', scorer: 'Alexandre Stefanson', number: 10 },
      ],
      cards: [],
      homeRoster: [
        { number: 13, name: 'Evan Sinclair', isGoalie: true },
        { number: 3, name: 'Joshua Bubis' },
        { number: 4, name: 'Benjamin Morton' },
        { number: 2, name: 'Timothy Gilmore' },
        { number: 11, name: 'Jean Luc Feliciano' },
        { number: 16, name: 'Phenix Mangerpan' },
        { number: 9, name: 'Tristan Snowden' },
        { number: 97, name: 'Ciera MacDavid' },
        { number: 21, name: 'Shawn Chiniah' },
        { number: 69, name: 'Lydia Côté' },
        { number: 20, name: 'Ilya Naumkin', isSub: true },
      ],
      awayRoster: [
        { number: 73, name: 'Todd Mumford', isGoalie: true },
        { number: 1, name: 'Calvin Watt' },
        { number: 10, name: 'Alexandre Stefanson' },
        { number: 7, name: 'Simon Yelle' },
        { number: 8, name: 'Michael-Joseph Primiani' },
        { number: 2, name: 'Alexis Watt' },
        { number: 6, name: 'Pierre-Luc Tremblay' },
        { number: 5, name: 'Brandon Garcia' },
        { number: 3, name: 'Samuel Courville' },
        { number: 11, name: 'Jonathan Primiani', isSub: true },
        { number: 4, name: 'Alessandro Primiani', isSub: true },
      ]
    }
  },
  // Week 4 - Sunday, November 1, 2026
  {
    id: 's_m_w4_1',
    week: 4,
    date: '2026-11-01',
    time: '20:00',
    homeTeamId: 's_faahh_united',
    awayTeamId: 's_turf_terrors',
    homeTeamName: 'Faahh United',
    awayTeamName: 'Turf Terrors',
    pitch: 'Complexe Sportif Delson | Sainte-Catherine',
    location: 'Complexe Sportif Delson | Sainte-Catherine',
    status: 'completed',
    homeScore: 6,
    awayScore: 1,
    division: '7v7 Open',
    stage: 'Regular Season',
    recap: {
      summaryEn: 'Faahh United delivered a clinical performance to defeat Turf Terrors 6–1 in Week 4. Jonathan Primiani paced the attack with a brace, complemented by goals from Simon Yelle, Gabriel Savard, Alessandro Primiani, and Santiago Ballan, alongside two assists from Michael-Joseph Primiani. Timothy Gilmore scored the lone consolation goal for Turf Terrors.',
      summaryFr: 'Faahh United a offert une prestation clinique pour vaincre les Turf Terrors 6–1 lors de la Semaine 4. Jonathan Primiani a mené la charge avec un doublé, soutenu par des filets de Simon Yelle, Gabriel Savard, Alessandro Primiani et Santiago Ballan, en plus de deux passes décisives de Michael-Joseph Primiani. Timothy Gilmore a marqué l\'unique filet des Turf Terrors.',
      goals: [
        { teamId: 's_faahh_united', scorer: 'Simon Yelle', number: 17 },
        { teamId: 's_faahh_united', scorer: 'Gabriel Savard', number: 8 },
        { teamId: 's_faahh_united', scorer: 'Alessandro Primiani', number: 94, assists: ['Michael-Joseph Primiani'] },
        { teamId: 's_faahh_united', scorer: 'Santiago Ballan', number: 1 },
        { teamId: 's_faahh_united', scorer: 'Jonathan Primiani', number: 11, assists: ['Michael-Joseph Primiani'] },
        { teamId: 's_faahh_united', scorer: 'Jonathan Primiani', number: 11 },
        { teamId: 's_turf_terrors', scorer: 'Timothy Gilmore', number: 2 },
      ],
      cards: [],
      homeRoster: [
        { name: 'Todd Mumford', isGoalie: true },
        { number: 8, name: 'Gabriel Savard' },
        { number: 21, name: 'Éliane Martel' },
        { number: 66, name: 'Benjamin St-Cyr' },
        { number: 17, name: 'Simon Yelle' },
        { number: 94, name: 'Alessandro Primiani' },
        { number: 13, name: 'Michael-Joseph Primiani' },
        { number: 11, name: 'Jonathan Primiani', isSub: true },
        { number: 1, name: 'Santiago Ballan', isSub: true },
      ],
      awayRoster: [
        { number: 13, name: 'Evan Sinclair', isGoalie: true },
        { number: 8, name: 'Zachary Bailey' },
        { number: 3, name: 'Joshua Bubis' },
        { number: 4, name: 'Benjamin Morton' },
        { number: 2, name: 'Timothy Gilmore' },
        { number: 11, name: 'Jean Luc Feliciano' },
        { number: 16, name: 'Phenix Mangerpan' },
        { number: 9, name: 'Tristan Snowden' },
        { number: 20, name: 'Abigael O\'Rourke' },
        { number: 97, name: 'Ciera MacDavid' },
        { number: 21, name: 'Shawn Chiniah' },
        { number: 69, name: 'Lydia Côté' },
        { name: 'Alexis Rondeau', isSub: true },
      ]
    }
  },
  {
    id: 's_m_w4_2',
    week: 4,
    date: '2026-11-01',
    time: '21:00',
    homeTeamId: 's_blackjacks',
    awayTeamId: 's_team_4',
    homeTeamName: 'BlackJacks',
    awayTeamName: 'Mumford & Sons',
    pitch: 'Complexe Sportif Delson | Sainte-Catherine',
    location: 'Complexe Sportif Delson | Sainte-Catherine',
    status: 'completed',
    homeScore: 4,
    awayScore: 2,
    division: '7v7 Open',
    stage: 'Regular Season',
    recap: {
      summaryEn: 'BlackJacks secured an impressive 4–2 victory over Mumford & Sons in Week 4. Jacob Deslauriers powered the BlackJacks attack with a spectacular hat trick, supported by an assist from Alessandro Primiani and a crucial goal from substitute Jonathan Primiani. Mumford & Sons found the net through Michael-Joseph Primiani and Samuel Courville.',
      summaryFr: 'Les BlackJacks ont décroché une brillante victoire de 4–2 face à Mumford & Sons lors de la Semaine 4. Jacob Deslauriers a mené l\'offensive des BlackJacks avec un spectaculaire tour du chapeau (3 buts), appuyé par une mention d\'aide d\'Alessandro Primiani et un but décisif du substitut Jonathan Primiani. Mumford & Sons a répliqué par l\'entremise de Michael-Joseph Primiani et Samuel Courville.',
      goals: [
        { teamId: 's_blackjacks', scorer: 'Jacob Deslauriers', number: 24, assists: ['Alessandro Primiani'] },
        { teamId: 's_blackjacks', scorer: 'Jacob Deslauriers', number: 24 },
        { teamId: 's_blackjacks', scorer: 'Jacob Deslauriers', number: 24 },
        { teamId: 's_blackjacks', scorer: 'Jonathan Primiani', number: 12 },
        { teamId: 's_team_4', scorer: 'Michael-Joseph Primiani', number: 8 },
        { teamId: 's_team_4', scorer: 'Samuel Courville', number: 3 },
      ],
      cards: [],
      homeRoster: [
        { number: 99, name: 'Nicolas Primiani', isGoalie: true },
        { number: 8, name: 'Moustapha Amar' },
        { number: 2, name: 'Nathan Essono' },
        { number: 6, name: 'Amelia Benabid' },
        { number: 19, name: 'Émy Larivière' },
        { number: 4, name: 'Meagan Boutler' },
        { number: 5, name: 'Brandon De Sousa' },
        { number: 15, name: 'Brenden Thomas-Bynoe' },
        { number: 94, name: 'Alessandro Primiani' },
        { number: 24, name: 'Jacob Deslauriers' },
        { number: 0, name: 'Jassir Chaibi', isSub: true },
        { number: 12, name: 'Jonathan Primiani', isSub: true },
      ],
      awayRoster: [
        { number: 73, name: 'Todd Mumford', isGoalie: true },
        { number: 1, name: 'Calvin Watt' },
        { number: 10, name: 'Alexandre Stefanson' },
        { number: 7, name: 'Simon Yelle' },
        { number: 8, name: 'Michael-Joseph Primiani' },
        { number: 2, name: 'Alexis Watt' },
        { number: 6, name: 'Pierre-Luc Tremblay' },
        { number: 5, name: 'Brandon Garcia' },
        { number: 3, name: 'Samuel Courville' },
      ]
    }
  },
  // Week 5 - Sunday, November 8, 2026
  {
    id: 's_m_w5_1',
    week: 5,
    date: '2026-11-08',
    time: '20:00',
    homeTeamId: 's_faahh_united',
    awayTeamId: 's_team_4',
    homeTeamName: 'Faahh United',
    awayTeamName: 'Mumford & Sons',
    pitch: 'Complexe Sportif Delson | Sainte-Catherine',
    location: 'Complexe Sportif Delson | Sainte-Catherine',
    status: 'completed',
    homeScore: 3,
    awayScore: 3,
    division: '7v7 Open',
    stage: 'Regular Season',
    recap: {
      summaryEn: 'Faahh United and Mumford & Sons battled to a thrilling 3–3 draw in Week 5. Gabriel Savard, Simon Berthiaume, and Alessandro Primiani scored for Faahh United, while Alexandre Stefanson struck twice alongside a goal from Nolan Snowman-Brooks for Mumford & Sons.',
      summaryFr: 'Faahh United et Mumford & Sons se sont livré un duel serré qui s\'est soldé par un match nul de 3–3 lors de la Semaine 5. Gabriel Savard, Simon Berthiaume et Alessandro Primiani ont marqué pour Faahh United, tandis qu\'Alexandre Stefanson a inscrit un doublé accompagné d\'un but de Nolan Snowman-Brooks pour Mumford & Sons.',
      goals: [
        { teamId: 's_faahh_united', scorer: 'Gabriel Savard', number: 8 },
        { teamId: 's_faahh_united', scorer: 'Simon Berthiaume', number: 61 },
        { teamId: 's_faahh_united', scorer: 'Alessandro Primiani', number: 94 },
        { teamId: 's_team_4', scorer: 'Nolan Snowman-Brooks', number: 8 },
        { teamId: 's_team_4', scorer: 'Alexandre Stefanson', number: 10 },
        { teamId: 's_team_4', scorer: 'Alexandre Stefanson', number: 10 },
      ],
      cards: [],
      homeRoster: [
        { name: 'Todd Mumford', isGoalie: true },
        { number: 8, name: 'Gabriel Savard' },
        { number: 21, name: 'Éliane Martel' },
        { number: 66, name: 'Benjamin St-Cyr' },
        { number: 17, name: 'Simon Yelle' },
        { number: 15, name: 'Meagan St-Cyr' },
        { number: 26, name: 'Thomas Yelle' },
        { number: 61, name: 'Simon Berthiaume' },
        { number: 94, name: 'Alessandro Primiani' },
      ],
      awayRoster: [
        { number: 73, name: 'Todd Mumford', isGoalie: true },
        { number: 1, name: 'Calvin Watt' },
        { number: 10, name: 'Alexandre Stefanson' },
        { number: 7, name: 'Simon Yelle' },
        { number: 8, name: 'Michael-Joseph Primiani' },
        { number: 2, name: 'Alexis Watt' },
        { number: 6, name: 'Pierre-Luc Tremblay' },
        { number: 5, name: 'Brandon Garcia' },
        { number: 3, name: 'Samuel Courville' },
        { name: 'Thomas Yelle' },
        { number: 8, name: 'Nolan Snowman-Brooks', isSub: true },
        { name: 'Jonathan Primiani', isSub: true },
      ]
    }
  },
  {
    id: 's_m_w5_2',
    week: 5,
    date: '2026-11-08',
    time: '21:00',
    homeTeamId: 's_blackjacks',
    awayTeamId: 's_turf_terrors',
    homeTeamName: 'BlackJacks',
    awayTeamName: 'Turf Terrors',
    pitch: 'Complexe Sportif Delson | Sainte-Catherine',
    location: 'Complexe Sportif Delson | Sainte-Catherine',
    status: 'completed',
    homeScore: 8,
    awayScore: 2,
    division: '7v7 Open',
    stage: 'Regular Season',
    recap: {
      summaryEn: 'BlackJacks put on a dominant display in Week 5 with an 8–2 victory over Turf Terrors. Moustapha Amar and Miguel Lelievre each erupted for 2 goals and 2 assists, supported by a brace from Jacob Deslauriers (2G, 1A), 1 goal and 1 assist from Brenden Thomas-Bynoe, a tally from Amelia Benabid, and an assist from Alessandro Primiani. Ilya Naumkin (1G, 1A) and Benjamin Morton (1G) replied for Turf Terrors, with goalkeeper Evan Sinclair adding an assist.',
      summaryFr: 'Les BlackJacks ont offert une démonstration offensive lors de la Semaine 5 en l\'emportant 8–2 face aux Turf Terrors. Moustapha Amar et Miguel Lelievre ont chacun explosé avec 2 buts et 2 passes décisives, appuyés par un doublé de Jacob Deslauriers (2B, 1P), un but et une passe de Brenden Thomas-Bynoe, un filet d\'Amelia Benabid et une aide d\'Alessandro Primiani. Ilya Naumkin (1B, 1P) et Benjamin Morton (1B) ont répliqué pour Turf Terrors, avec une mention d\'aide pour le gardien Evan Sinclair.',
      goals: [
        { teamId: 's_blackjacks', scorer: 'Miguel Lelievre', number: 0, assists: ['Alessandro Primiani', 'Moustapha Amar'] },
        { teamId: 's_blackjacks', scorer: 'Moustapha Amar', number: 8, assists: ['Miguel Lelievre'] },
        { teamId: 's_blackjacks', scorer: 'Moustapha Amar', number: 8, assists: ['Miguel Lelievre'] },
        { teamId: 's_blackjacks', scorer: 'Miguel Lelievre', number: 0, assists: ['Moustapha Amar'] },
        { teamId: 's_blackjacks', scorer: 'Jacob Deslauriers', number: 24 },
        { teamId: 's_blackjacks', scorer: 'Jacob Deslauriers', number: 24 },
        { teamId: 's_blackjacks', scorer: 'Brenden Thomas-Bynoe', number: 15, assists: ['Jacob Deslauriers'] },
        { teamId: 's_blackjacks', scorer: 'Amelia Benabid', number: 6, assists: ['Brenden Thomas-Bynoe'] },
        { teamId: 's_turf_terrors', scorer: 'Ilya Naumkin', number: 6, assists: ['Evan Sinclair'] },
        { teamId: 's_turf_terrors', scorer: 'Benjamin Morton', number: 4, assists: ['Ilya Naumkin'] },
      ],
      cards: [],
      homeRoster: [
        { number: 99, name: 'Nicolas Primiani', isGoalie: true },
        { number: 8, name: 'Moustapha Amar' },
        { number: 6, name: 'Amelia Benabid' },
        { number: 5, name: 'Brandon De Sousa' },
        { number: 0, name: 'Miguel Lelievre' },
        { number: 15, name: 'Brenden Thomas-Bynoe' },
        { number: 94, name: 'Alessandro Primiani' },
        { number: 24, name: 'Jacob Deslauriers' },
        { number: 12, name: 'Jonathan Primiani', isSub: true },
      ],
      awayRoster: [
        { number: 13, name: 'Evan Sinclair', isGoalie: true },
        { number: 8, name: 'Zachary Bailey' },
        { number: 3, name: 'Joshua Bubis' },
        { number: 4, name: 'Benjamin Morton' },
        { number: 2, name: 'Timothy Gilmore' },
        { number: 11, name: 'Jean Luc Feliciano' },
        { number: 16, name: 'Phenix Mangerpan' },
        { number: 9, name: 'Tristan Snowden' },
        { number: 20, name: 'Abigael O\'Rourke' },
        { number: 97, name: 'Ciera MacDavid' },
        { number: 21, name: 'Shawn Chiniah' },
        { number: 69, name: 'Lydia Côté' },
        { number: 6, name: 'Ilya Naumkin', isSub: true },
      ]
    }
  },
  // Week 6 - Monday, November 16, 2026
  {
    id: 's_m_w6_1',
    week: 6,
    date: '2026-11-16',
    time: '20:00',
    homeTeamId: 's_blackjacks',
    awayTeamId: 's_faahh_united',
    homeTeamName: 'BlackJacks',
    awayTeamName: 'Faahh United',
    pitch: 'Complexe Sportif Delson | Sainte-Catherine',
    location: 'Complexe Sportif Delson | Sainte-Catherine',
    status: 'completed',
    homeScore: 5,
    awayScore: 3,
    division: '7v7 Open',
    stage: 'Regular Season',
    recap: {
      summaryEn: 'BlackJacks earned a 5–3 victory over Faahh United in Week 6 action at 8:00 PM. Jacob Deslauriers netted a brace alongside single goals from Nathan Essono, Alessandro Primiani, and Amelia Benabid, with assists from Jassir Chaibi, Meagan Boutler, and Moustapha Amar, while substitute goalkeeper Evan Sinclair anchored BlackJacks in net. Lucas Savard struck twice and Gabriel Savard added a goal for Faahh United, with Michael-Joseph Primiani adding an assist.',
      summaryFr: 'Les BlackJacks ont remporté une victoire de 5–3 face à Faahh United lors du match de la Semaine 6 à 20h00. Jacob Deslauriers a inscrit un doublé aux côtés des buts de Nathan Essono, Alessandro Primiani et Amelia Benabid, avec des passes décisives de Jassir Chaibi, Meagan Boutler et Moustapha Amar, tandis que le gardien substitut Evan Sinclair a solidement gardé le filet des BlackJacks. Lucas Savard a marqué un doublé et Gabriel Savard a ajouté un but pour Faahh United, avec une passe de Michael-Joseph Primiani.',
      goals: [
        { teamId: 's_blackjacks', scorer: 'Nathan Essono', number: 2, assists: ['Jassir Chaibi'] },
        { teamId: 's_blackjacks', scorer: 'Alessandro Primiani', number: 94, assists: ['Meagan Boutler'] },
        { teamId: 's_blackjacks', scorer: 'Amelia Benabid', number: 6, assists: ['Moustapha Amar'] },
        { teamId: 's_blackjacks', scorer: 'Jacob Deslauriers', number: 24 },
        { teamId: 's_blackjacks', scorer: 'Jacob Deslauriers', number: 24 },
        { teamId: 's_faahh_united', scorer: 'Lucas Savard', number: 12, assists: ['Michael-Joseph Primiani'] },
        { teamId: 's_faahh_united', scorer: 'Lucas Savard', number: 12 },
        { teamId: 's_faahh_united', scorer: 'Gabriel Savard', number: 8 },
      ],
      cards: [],
      homeRoster: [
        { number: 8, name: 'Moustapha Amar' },
        { number: 2, name: 'Nathan Essono' },
        { number: 6, name: 'Amelia Benabid' },
        { number: 19, name: 'Émy Larivière' },
        { number: 4, name: 'Meagan Boutler' },
        { number: 5, name: 'Brandon De Sousa' },
        { number: 94, name: 'Alessandro Primiani' },
        { number: 24, name: 'Jacob Deslauriers' },
        { number: 0, name: 'Jassir Chaibi' },
        { name: 'Evan Sinclair', isGoalie: true, isSub: true },
      ],
      awayRoster: [
        { name: 'Todd Mumford', isGoalie: true },
        { number: 8, name: 'Gabriel Savard' },
        { number: 21, name: 'Éliane Martel' },
        { number: 66, name: 'Benjamin St-Cyr' },
        { number: 17, name: 'Simon Yelle' },
        { number: 15, name: 'Meagan St-Cyr' },
        { number: 26, name: 'Thomas Yelle' },
        { number: 61, name: 'Simon Berthiaume' },
        { number: 13, name: 'Michael-Joseph Primiani' },
        { number: 12, name: 'Lucas Savard', isSub: true },
      ]
    }
  },
  {
    id: 's_m_w6_2',
    week: 6,
    date: '2026-11-16',
    time: '21:00',
    homeTeamId: 's_team_4',
    awayTeamId: 's_turf_terrors',
    homeTeamName: 'Mumford & Sons',
    awayTeamName: 'Turf Terrors',
    pitch: 'Complexe Sportif Delson | Sainte-Catherine',
    location: 'Complexe Sportif Delson | Sainte-Catherine',
    status: 'completed',
    homeScore: 7,
    awayScore: 3,
    division: '7v7 Open',
    stage: 'Regular Season',
    recap: {
      summaryEn: 'Mumford & Sons pulled away for a 7–3 win over Turf Terrors in the 9:00 PM Week 6 matchup. Brandon Garcia powered the offense with a hat trick (3 goals), Alexandre Stefanson added a brace (2 goals), and Michael-Joseph Primiani plus substitute Jassir Chaibi rounded out the scoring. Turf Terrors replied through Ilya Naumkin, Timothy Gilmore (assisted by Joshua Bubis), and Benjamin Morton (assisted by Ciera MacDavid).',
      summaryFr: 'Mumford & Sons s\'est imposé 7–3 face aux Turf Terrors lors du match de 21h00 de la Semaine 6. Brandon Garcia a mené l\'attaque avec un tour du chapeau (3 buts), Alexandre Stefanson a ajouté un doublé (2 buts), et Michael-Joseph Primiani ainsi que le substitut Jassir Chaibi ont complété la marque. Turf Terrors a répliqué grâce à Ilya Naumkin, Timothy Gilmore (sur une passe de Joshua Bubis) et Benjamin Morton (sur une passe de Ciera MacDavid).',
      goals: [
        { teamId: 's_team_4', scorer: 'Brandon Garcia', number: 5 },
        { teamId: 's_team_4', scorer: 'Brandon Garcia', number: 5 },
        { teamId: 's_team_4', scorer: 'Brandon Garcia', number: 5 },
        { teamId: 's_team_4', scorer: 'Alexandre Stefanson', number: 10 },
        { teamId: 's_team_4', scorer: 'Alexandre Stefanson', number: 10 },
        { teamId: 's_team_4', scorer: 'Jassir Chaibi', number: 12 },
        { teamId: 's_team_4', scorer: 'Michael-Joseph Primiani', number: 8 },
        { teamId: 's_turf_terrors', scorer: 'Ilya Naumkin', number: 0 },
        { teamId: 's_turf_terrors', scorer: 'Timothy Gilmore', number: 2, assists: ['Joshua Bubis'] },
        { teamId: 's_turf_terrors', scorer: 'Benjamin Morton', number: 4, assists: ['Ciera MacDavid'] },
      ],
      cards: [],
      homeRoster: [
        { number: 73, name: 'Todd Mumford', isGoalie: true },
        { number: 10, name: 'Alexandre Stefanson' },
        { number: 8, name: 'Michael-Joseph Primiani' },
        { number: 6, name: 'Pierre-Luc Tremblay' },
        { number: 5, name: 'Brandon Garcia' },
        { number: 3, name: 'Samuel Courville' },
        { number: 11, name: 'Matthew Vasquez', isSub: true },
        { number: 12, name: 'Jassir Chaibi', isSub: true },
        { number: 7, name: 'Thomas Yelle', isSub: true },
      ],
      awayRoster: [
        { number: 13, name: 'Evan Sinclair', isGoalie: true },
        { number: 8, name: 'Zachary Bailey' },
        { number: 3, name: 'Joshua Bubis' },
        { number: 4, name: 'Benjamin Morton' },
        { number: 2, name: 'Timothy Gilmore' },
        { number: 11, name: 'Jean Luc Feliciano' },
        { number: 16, name: 'Phenix Mangerpan' },
        { number: 20, name: 'Abigael O\'Rourke' },
        { number: 97, name: 'Ciera MacDavid' },
        { number: 21, name: 'Shawn Chiniah' },
        { number: 69, name: 'Lydia Côté' },
        { number: 0, name: 'Ilya Naumkin', isSub: true },
        { name: 'Luna Gendron', isSub: true },
      ]
    }
  },
  // Week 7 - Sunday, November 22, 2026
  {
    id: 's_m_w7_1',
    week: 7,
    date: '2026-11-22',
    time: '20:00',
    homeTeamId: 's_blackjacks',
    awayTeamId: 's_turf_terrors',
    homeTeamName: 'BlackJacks',
    awayTeamName: 'Turf Terrors',
    pitch: 'Complexe Sportif Delson | Sainte-Catherine',
    location: 'Complexe Sportif Delson | Sainte-Catherine',
    status: 'completed',
    homeScore: 7,
    awayScore: 2,
    division: '7v7 Open',
    stage: 'Regular Season',
    recap: {
      summaryEn: 'BlackJacks rolled past Turf Terrors 7–2 in Week 7 action at 8:00 PM. Jacob Deslauriers orchestrated the offense with 1 goal and 3 assists, Moustapha Amar powered the attack with 2 goals and 1 assist, Brenden Thomas-Bynoe scored twice, Meagan Boutler posted 1 goal and 1 assist, and Miguel Lelievre added a tally while substitute goalkeeper Jonathan Primiani anchored BlackJacks in net. Ilya Naumkin (1G, 1A) and Benjamin Morton (1G) replied for Turf Terrors, with Lydia Côté adding an assist.',
      summaryFr: 'Les BlackJacks ont dominé les Turf Terrors 7–2 lors du match de la Semaine 7 à 20h00. Jacob Deslauriers a mené l\'attaque avec 1 but et 3 passes décisives, Moustapha Amar a brillé avec 2 buts et 1 passe, Brenden Thomas-Bynoe a signé un doublé, Meagan Boutler a ajouté 1 but et 1 passe, et Miguel Lelievre a complété la marque devant le gardien substitut Jonathan Primiani. Ilya Naumkin (1B, 1P) et Benjamin Morton (1B) ont répliqué pour Turf Terrors, avec une passe décisive de Lydia Côté.',
      goals: [
        { teamId: 's_blackjacks', scorer: 'Meagan Boutler', number: 4 },
        { teamId: 's_blackjacks', scorer: 'Brenden Thomas-Bynoe', number: 15, assists: ['Jacob Deslauriers'] },
        { teamId: 's_blackjacks', scorer: 'Jacob Deslauriers', number: 24, assists: ['Moustapha Amar'] },
        { teamId: 's_blackjacks', scorer: 'Moustapha Amar', number: 8 },
        { teamId: 's_blackjacks', scorer: 'Brenden Thomas-Bynoe', number: 15, assists: ['Meagan Boutler'] },
        { teamId: 's_blackjacks', scorer: 'Miguel Lelievre', number: 0, assists: ['Jacob Deslauriers'] },
        { teamId: 's_blackjacks', scorer: 'Moustapha Amar', number: 8, assists: ['Jacob Deslauriers'] },
        { teamId: 's_turf_terrors', scorer: 'Ilya Naumkin', number: 11, assists: ['Lydia Côté'] },
        { teamId: 's_turf_terrors', scorer: 'Benjamin Morton', number: 4, assists: ['Ilya Naumkin'] },
      ],
      cards: [],
      homeRoster: [
        { name: 'Jonathan Primiani', isGoalie: true, isSub: true },
        { number: 8, name: 'Moustapha Amar' },
        { number: 2, name: 'Nathan Essono' },
        { number: 6, name: 'Amelia Benabid' },
        { number: 19, name: 'Émy Larivière' },
        { number: 4, name: 'Meagan Boutler' },
        { number: 0, name: 'Miguel Lelievre' },
        { number: 15, name: 'Brenden Thomas-Bynoe' },
        { number: 94, name: 'Alessandro Primiani' },
        { number: 24, name: 'Jacob Deslauriers' },
      ],
      awayRoster: [
        { number: 13, name: 'Evan Sinclair', isGoalie: true },
        { number: 8, name: 'Zachary Bailey' },
        { number: 3, name: 'Joshua Bubis' },
        { number: 4, name: 'Benjamin Morton' },
        { number: 2, name: 'Timothy Gilmore' },
        { number: 16, name: 'Phenix Mangerpan' },
        { number: 9, name: 'Tristan Snowden' },
        { number: 97, name: 'Ciera MacDavid' },
        { number: 21, name: 'Shawn Chiniah' },
        { number: 69, name: 'Lydia Côté' },
        { number: 11, name: 'Ilya Naumkin', isSub: true },
        { name: 'Luna Gendron', isSub: true },
      ]
    }
  },
  {
    id: 's_m_w7_2',
    week: 7,
    date: '2026-11-22',
    time: '21:00',
    homeTeamId: 's_faahh_united',
    awayTeamId: 's_team_4',
    homeTeamName: 'Faahh United',
    awayTeamName: 'Mumford & Sons',
    pitch: 'Complexe Sportif Delson | Sainte-Catherine',
    location: 'Complexe Sportif Delson | Sainte-Catherine',
    status: 'completed',
    homeScore: 3,
    awayScore: 1,
    division: '7v7 Open',
    stage: 'Regular Season',
    recap: {
      summaryEn: 'Faahh United earned a 3–1 victory over Mumford & Sons in Week 7 action at 9:00 PM. Substitute Lucas Savard led Faahh United with a brace (2 goals) alongside a goal and an assist from Matthew Vasquez and an assist from Éliane Martel, while Patrick Savard stood tall in net. Michael-Joseph Primiani scored the lone goal for Mumford & Sons off an assist from Pierre-Luc Tremblay.',
      summaryFr: 'Faahh United a remporté une victoire de 3–1 face à Mumford & Sons lors du match de la Semaine 7 à 21h00. Le substitut Lucas Savard a mené Faahh United avec un doublé (2 buts) aux côtés d\'un but et d\'une passe de Matthew Vasquez et d\'une aide d\'Éliane Martel, devant le gardien substitut Patrick Savard. Michael-Joseph Primiani a inscrit l\'unique but de Mumford & Sons sur une passe de Pierre-Luc Tremblay.',
      goals: [
        { teamId: 's_faahh_united', scorer: 'Lucas Savard', number: 13, assists: ['Matthew Vasquez'] },
        { teamId: 's_faahh_united', scorer: 'Lucas Savard', number: 13, assists: ['Éliane Martel'] },
        { teamId: 's_faahh_united', scorer: 'Matthew Vasquez', number: 0 },
        { teamId: 's_team_4', scorer: 'Michael-Joseph Primiani', number: 8, assists: ['Pierre-Luc Tremblay'] },
      ],
      cards: [],
      homeRoster: [
        { name: 'Patrick Savard', isGoalie: true, isSub: true },
        { number: 8, name: 'Gabriel Savard' },
        { number: 21, name: 'Éliane Martel' },
        { number: 66, name: 'Benjamin St-Cyr' },
        { number: 26, name: 'Thomas Yelle' },
        { number: 61, name: 'Simon Berthiaume' },
        { name: 'Alessandro Primiani' },
        { name: 'Meagan Boutler' },
        { number: 13, name: 'Lucas Savard', isSub: true },
        { number: 0, name: 'Matthew Vasquez', isSub: true },
      ],
      awayRoster: [
        { name: 'Evan Sinclair', isGoalie: true, isSub: true },
        { number: 10, name: 'Alexandre Stefanson' },
        { number: 8, name: 'Michael-Joseph Primiani' },
        { number: 6, name: 'Pierre-Luc Tremblay' },
        { number: 5, name: 'Brandon Garcia' },
        { name: 'Nolan Snowman-Brooks', isSub: true },
        { number: 13, name: 'Jonathan Primiani', isSub: true },
        { number: 2, name: 'Gab Duquette', isSub: true },
        { name: 'Joshua Bubis', isSub: true },
      ]
    }
  },
  // Week 8 - Sunday, November 29, 2026
  {
    id: 's_m_w8_1',
    week: 8,
    date: '2026-11-29',
    time: '20:00',
    homeTeamId: 's_blackjacks',
    awayTeamId: 's_team_4',
    homeTeamName: 'BlackJacks',
    awayTeamName: 'Mumford & Sons',
    pitch: 'Complexe Sportif Delson | Sainte-Catherine',
    location: 'Complexe Sportif Delson | Sainte-Catherine',
    status: 'completed',
    homeScore: 4,
    awayScore: 8,
    division: '7v7 Open',
    stage: 'Regular Season',
    recap: {
      summaryEn: 'Mumford & Sons defeated BlackJacks 8–4 in Week 8 action at 8:00 PM. Alexandre Stefanson exploded for 5 goals, substitute Santiago Ballan netted a brace (2 goals), Calvin Watt posted 1 goal and 1 assist, Michael-Joseph Primiani dished out 3 assists, and Simon Yelle, Alexis Watt, and substitute Daniel Donici each added an assist behind substitute goalkeeper Evan Sinclair. Moustapha Amar led BlackJacks with 2 goals and 1 assist, while Jacob Deslauriers and Nathan Essono each recorded 1 goal and 1 assist.',
      summaryFr: 'Mumford & Sons a vaincu les BlackJacks 8–4 lors du match de la Semaine 8 à 20h00. Alexandre Stefanson a explosé avec 5 buts, le substitut Santiago Ballan a inscrit un doublé (2 buts), Calvin Watt a récolté 1 but et 1 passe, Michael-Joseph Primiani a distribué 3 passes décisives, et Simon Yelle, Alexis Watt ainsi que le substitut Daniel Donici ont chacun ajouté une aide devant le gardien substitut Evan Sinclair. Moustapha Amar a mené les BlackJacks avec 2 buts et 1 passe, tandis que Jacob Deslauriers et Nathan Essono ont chacun amassé 1 but et 1 passe.',
      goals: [
        { teamId: 's_team_4', scorer: 'Santiago Ballan', number: 90, assists: ['Simon Yelle'] },
        { teamId: 's_team_4', scorer: 'Alexandre Stefanson', number: 10, assists: ['Alexis Watt'] },
        { teamId: 's_team_4', scorer: 'Alexandre Stefanson', number: 10, assists: ['Michael-Joseph Primiani'] },
        { teamId: 's_team_4', scorer: 'Santiago Ballan', number: 90, assists: ['Michael-Joseph Primiani'] },
        { teamId: 's_team_4', scorer: 'Calvin Watt', number: 1, assists: ['Michael-Joseph Primiani'] },
        { teamId: 's_team_4', scorer: 'Alexandre Stefanson', number: 10, assists: ['Calvin Watt'] },
        { teamId: 's_team_4', scorer: 'Alexandre Stefanson', number: 10 },
        { teamId: 's_team_4', scorer: 'Alexandre Stefanson', number: 10, assists: ['Daniel Donici'] },
        { teamId: 's_blackjacks', scorer: 'Jacob Deslauriers', number: 24, assists: ['Moustapha Amar'] },
        { teamId: 's_blackjacks', scorer: 'Nathan Essono', number: 2, assists: ['Jacob Deslauriers'] },
        { teamId: 's_blackjacks', scorer: 'Moustapha Amar', number: 8, assists: ['Nathan Essono'] },
        { teamId: 's_blackjacks', scorer: 'Moustapha Amar', number: 8 },
      ],
      cards: [],
      homeRoster: [
        { number: 99, name: 'Nicolas Primiani', isGoalie: true },
        { number: 8, name: 'Moustapha Amar' },
        { number: 2, name: 'Nathan Essono' },
        { number: 6, name: 'Amelia Benabid' },
        { number: 19, name: 'Émy Larivière' },
        { number: 94, name: 'Alessandro Primiani' },
        { number: 24, name: 'Jacob Deslauriers' },
      ],
      awayRoster: [
        { number: 1, name: 'Calvin Watt' },
        { number: 10, name: 'Alexandre Stefanson' },
        { number: 7, name: 'Simon Yelle' },
        { number: 8, name: 'Michael-Joseph Primiani' },
        { number: 2, name: 'Alexis Watt' },
        { number: 6, name: 'Pierre-Luc Tremblay' },
        { number: 5, name: 'Brandon Garcia' },
        { number: 91, name: 'Daniel Donici', isSub: true },
        { name: 'Evan Sinclair', isGoalie: true, isSub: true },
        { number: 90, name: 'Santiago Ballan', isSub: true },
      ]
    }
  },
  {
    id: 's_m_w8_2',
    week: 8,
    date: '2026-11-29',
    time: '21:00',
    homeTeamId: 's_faahh_united',
    awayTeamId: 's_turf_terrors',
    homeTeamName: 'Faahh United',
    awayTeamName: 'Turf Terrors',
    pitch: 'Complexe Sportif Delson | Sainte-Catherine',
    location: 'Complexe Sportif Delson | Sainte-Catherine',
    status: 'completed',
    homeScore: 6,
    awayScore: 3,
    division: '7v7 Open',
    stage: 'Regular Season',
    recap: {
      summaryEn: 'Faahh United earned a 6–3 victory over Turf Terrors in Week 8 action at 9:00 PM. Alessandro Primiani paced Faahh United with a hat trick (3 goals), Michael-Joseph Primiani and substitute Guillaume St-Pierre added single goals, substitute Zachary Savard recorded 1 goal and 1 assist, and Gabriel Savard plus Simon Yelle contributed 2 assists each behind substitute goalkeeper Patrick Savard. Substitute Ilya Naumkin scored twice and added an assist alongside a goal from Benjamin Morton and an assist from goalkeeper Evan Sinclair for Turf Terrors.',
      summaryFr: 'Faahh United a remporté une victoire de 6–3 face aux Turf Terrors lors du match de la Semaine 8 à 21h00. Alessandro Primiani a mené Faahh United avec un tour du chapeau (3 buts), Michael-Joseph Primiani et le substitut Guillaume St-Pierre ont chacun marqué un but, le substitut Zachary Savard a récolté 1 but et 1 passe, et Gabriel Savard ainsi que Simon Yelle ont amassé 2 passes décisives chacun devant le gardien substitut Patrick Savard. Le substitut Ilya Naumkin a inscrit 2 buts et 1 passe aux côtés d\'un but de Benjamin Morton et d\'une aide du gardien Evan Sinclair pour les Turf Terrors.',
      goals: [
        { teamId: 's_faahh_united', scorer: 'Guillaume St-Pierre', number: 1, assists: ['Zachary Savard'] },
        { teamId: 's_faahh_united', scorer: 'Alessandro Primiani', number: 94, assists: ['Gabriel Savard'] },
        { teamId: 's_faahh_united', scorer: 'Alessandro Primiani', number: 94 },
        { teamId: 's_faahh_united', scorer: 'Michael-Joseph Primiani', number: 13, assists: ['Gabriel Savard'] },
        { teamId: 's_faahh_united', scorer: 'Alessandro Primiani', number: 94, assists: ['Simon Yelle'] },
        { teamId: 's_faahh_united', scorer: 'Zachary Savard', number: 0, assists: ['Simon Yelle'] },
        { teamId: 's_turf_terrors', scorer: 'Ilya Naumkin', number: 9, assists: ['Evan Sinclair'] },
        { teamId: 's_turf_terrors', scorer: 'Ilya Naumkin', number: 9 },
        { teamId: 's_turf_terrors', scorer: 'Benjamin Morton', number: 4, assists: ['Ilya Naumkin'] },
      ],
      cards: [],
      homeRoster: [
        { name: 'Todd Mumford' },
        { number: 8, name: 'Gabriel Savard' },
        { number: 21, name: 'Éliane Martel' },
        { number: 66, name: 'Benjamin St-Cyr' },
        { number: 17, name: 'Simon Yelle' },
        { number: 15, name: 'Meagan St-Cyr' },
        { number: 26, name: 'Thomas Yelle' },
        { number: 61, name: 'Simon Berthiaume' },
        { number: 94, name: 'Alessandro Primiani' },
        { name: 'Meagan Boutler' },
        { number: 13, name: 'Michael-Joseph Primiani' },
        { number: 0, name: 'Zachary Savard', isSub: true },
        { number: 1, name: 'Guillaume St-Pierre', isSub: true },
        { name: 'Patrick Savard', isGoalie: true, isSub: true },
        { name: 'Santiago Ballan', isSub: true },
      ],
      awayRoster: [
        { number: 13, name: 'Evan Sinclair', isGoalie: true },
        { number: 8, name: 'Zachary Bailey' },
        { number: 3, name: 'Joshua Bubis' },
        { number: 4, name: 'Benjamin Morton' },
        { number: 2, name: 'Timothy Gilmore' },
        { number: 16, name: 'Phenix Mangerpan' },
        { number: 9, name: 'Tristan Snowden' },
        { number: 97, name: 'Ciera MacDavid' },
        { number: 69, name: 'Lydia Côté' },
        { number: 9, name: 'Ilya Naumkin', isSub: true },
        { name: 'Luna Gendron', isSub: true },
      ]
    }
  },
  // Week 9 - Sunday, December 6, 2026
  {
    id: 's_m_w9_1',
    week: 9,
    date: '2026-12-06',
    time: '20:00',
    homeTeamId: 's_turf_terrors',
    awayTeamId: 's_team_4',
    homeTeamName: 'Turf Terrors',
    awayTeamName: 'Mumford & Sons',
    pitch: 'Complexe Sportif Delson | Sainte-Catherine',
    location: 'Complexe Sportif Delson | Sainte-Catherine',
    status: 'completed',
    homeScore: 3,
    awayScore: 3,
    division: '7v7 Open',
    stage: 'Regular Season',
    recap: {
      summaryEn: 'Turf Terrors and Mumford & Sons battled to a hard-fought 3–3 draw in Week 9 action at 8:00 PM. Benjamin Morton, Jean Luc Feliciano, and Lydia Côté scored for Turf Terrors behind goalkeeper Evan Sinclair. Calvin Watt recorded 1 goal and 1 assist alongside tallies from Simon Yelle and Samuel Courville for Mumford & Sons.',
      summaryFr: 'Les Turf Terrors et Mumford & Sons se sont livré un duel acharné qui s\'est conclu par un match nul de 3–3 lors de la Semaine 9 à 20h00. Benjamin Morton, Jean Luc Feliciano et Lydia Côté ont marqué pour les Turf Terrors devant le gardien Evan Sinclair. Calvin Watt a récolté 1 but et 1 passe aux côtés des buts de Simon Yelle et Samuel Courville pour Mumford & Sons.',
      goals: [
        { teamId: 's_turf_terrors', scorer: 'Benjamin Morton', number: 4 },
        { teamId: 's_turf_terrors', scorer: 'Jean Luc Feliciano', number: 11 },
        { teamId: 's_turf_terrors', scorer: 'Lydia Côté', number: 69 },
        { teamId: 's_team_4', scorer: 'Simon Yelle', number: 7, assists: ['Calvin Watt'] },
        { teamId: 's_team_4', scorer: 'Calvin Watt', number: 1 },
        { teamId: 's_team_4', scorer: 'Samuel Courville', number: 3 },
      ],
      cards: [],
      homeRoster: [
        { number: 13, name: 'Evan Sinclair', isGoalie: true },
        { number: 8, name: 'Zachary Bailey' },
        { number: 3, name: 'Joshua Bubis' },
        { number: 4, name: 'Benjamin Morton' },
        { number: 11, name: 'Jean Luc Feliciano' },
        { number: 9, name: 'Tristan Snowden' },
        { number: 20, name: 'Abigael O\'Rourke' },
        { number: 97, name: 'Ciera MacDavid' },
        { number: 21, name: 'Shawn Chiniah' },
        { number: 69, name: 'Lydia Côté' },
        { number: 2, name: 'Ilya Naumkin', isSub: true },
        { number: 10, name: 'Luna Gendron', isSub: true },
      ],
      awayRoster: [
        { name: 'Sub Goalie', isGoalie: true, isSub: true },
        { number: 1, name: 'Calvin Watt' },
        { number: 7, name: 'Simon Yelle' },
        { number: 2, name: 'Alexis Watt' },
        { number: 6, name: 'Pierre-Luc Tremblay' },
        { number: 5, name: 'Brandon Garcia' },
        { number: 3, name: 'Samuel Courville' },
        { name: 'Thomas Yelle', isSub: true },
        { name: 'Alessandro Primiani', isSub: true },
      ]
    }
  },
  {
    id: 's_m_w9_2',
    week: 9,
    date: '2026-12-06',
    time: '21:00',
    homeTeamId: 's_faahh_united',
    awayTeamId: 's_blackjacks',
    homeTeamName: 'Faahh United',
    awayTeamName: 'BlackJacks',
    pitch: 'Complexe Sportif Delson | Sainte-Catherine',
    location: 'Complexe Sportif Delson | Sainte-Catherine',
    status: 'completed',
    homeScore: 8,
    awayScore: 4,
    division: '7v7 Open',
    stage: 'Regular Season',
    recap: {
      summaryEn: 'Faahh United powered past BlackJacks 8–4 in Week 9 action at 9:00 PM. Substitutes Lucas Savard (4 goals, 1 assist), Ilya Naumkin (1 goal, 4 assists), and Guillaume St-Pierre (2 goals) fueled the offense alongside an assist from Gabriel Savard and an own goal by Jassir Chaibi, while Patrick Savard earned the win in goal. Brandon De Sousa scored twice, Jassir Chaibi added 1 goal and 1 assist, and Jacob Deslauriers tallied once with assists from Meagan Boutler and Moustapha Amar for BlackJacks.',
      summaryFr: 'Faahh United a dominé les BlackJacks 8–4 lors du match de la Semaine 9 à 21h00. Les substituts Lucas Savard (4 buts, 1 passe), Ilya Naumkin (1 but, 4 passes) et Guillaume St-Pierre (2 buts) ont mené l\'attaque avec une passe de Gabriel Savard et un but contre son camp de Jassir Chaibi, devant le gardien Patrick Savard. Brandon De Sousa a inscrit un doublé, Jassir Chaibi a récolté 1 but et 1 passe, et Jacob Deslauriers a marqué un but avec des passes de Meagan Boutler et Moustapha Amar pour les BlackJacks.',
      goals: [
        { teamId: 's_faahh_united', scorer: 'Lucas Savard', number: 5, assists: ['Ilya Naumkin'] },
        { teamId: 's_faahh_united', scorer: 'Lucas Savard', number: 5, assists: ['Ilya Naumkin'] },
        { teamId: 's_faahh_united', scorer: 'Lucas Savard', number: 5, assists: ['Ilya Naumkin'] },
        { teamId: 's_faahh_united', scorer: 'Lucas Savard', number: 5, assists: ['Ilya Naumkin'] },
        { teamId: 's_faahh_united', scorer: 'Ilya Naumkin', number: 2, assists: ['Lucas Savard'] },
        { teamId: 's_faahh_united', scorer: 'Own Goal (Jassir Chaibi)' },
        { teamId: 's_faahh_united', scorer: 'Guillaume St-Pierre', number: 1, assists: ['Gabriel Savard'] },
        { teamId: 's_faahh_united', scorer: 'Guillaume St-Pierre', number: 1 },
        { teamId: 's_blackjacks', scorer: 'Jassir Chaibi', number: 0 },
        { teamId: 's_blackjacks', scorer: 'Brandon De Sousa', number: 5, assists: ['Jassir Chaibi'] },
        { teamId: 's_blackjacks', scorer: 'Brandon De Sousa', number: 5, assists: ['Meagan Boutler'] },
        { teamId: 's_blackjacks', scorer: 'Jacob Deslauriers', number: 24, assists: ['Moustapha Amar'] },
      ],
      cards: [],
      homeRoster: [
        { name: 'Patrick Savard', isGoalie: true, isSub: true },
        { number: 8, name: 'Gabriel Savard' },
        { number: 21, name: 'Éliane Martel' },
        { number: 66, name: 'Benjamin St-Cyr' },
        { number: 17, name: 'Simon Yelle' },
        { number: 15, name: 'Meagan St-Cyr' },
        { number: 26, name: 'Thomas Yelle' },
        { number: 0, name: 'Zachary Savard', isSub: true },
        { number: 1, name: 'Guillaume St-Pierre', isSub: true },
        { number: 5, name: 'Lucas Savard', isSub: true },
        { number: 2, name: 'Ilya Naumkin', isSub: true },
      ],
      awayRoster: [
        { number: 99, name: 'Nicolas Primiani', isGoalie: true },
        { number: 8, name: 'Moustapha Amar' },
        { number: 2, name: 'Nathan Essono' },
        { number: 6, name: 'Amelia Benabid' },
        { number: 19, name: 'Émy Larivière' },
        { number: 4, name: 'Meagan Boutler' },
        { number: 5, name: 'Brandon De Sousa' },
        { number: 15, name: 'Brenden Thomas-Bynoe' },
        { number: 94, name: 'Alessandro Primiani' },
        { number: 24, name: 'Jacob Deslauriers' },
        { number: 0, name: 'Jassir Chaibi' },
      ]
    }
  },
  // Week 10 - Sunday, December 13, 2026
  {
    id: 's_m_w10_1',
    week: 10,
    date: '2026-12-13',
    time: '21:00',
    homeTeamId: 's_turf_terrors',
    awayTeamId: 's_blackjacks',
    homeTeamName: 'Turf Terrors',
    awayTeamName: 'BlackJacks',
    pitch: 'Complexe Sportif Delson | Sainte-Catherine',
    location: 'Complexe Sportif Delson | Sainte-Catherine',
    status: 'completed',
    homeScore: 3,
    awayScore: 8,
    division: '7v7 Open',
    stage: 'Regular Season',
    recap: {
      summaryEn: 'BlackJacks closed out the regular season with an 8–3 victory over Turf Terrors in Week 10 at 9:00 PM. Meagan Boutler erupted for a hat trick and an assist (3 goals, 1 assist), Jacob Deslauriers contributed 2 goals and 1 assist, Alessandro Primiani added 1 goal and 1 assist, Moustapha Amar distributed 3 assists, and Nathan Essono plus Jassir Chaibi added single goals in front of Nicolas Primiani. Benjamin Morton paced Turf Terrors with 2 goals and 1 assist alongside a goal from Jean Luc Feliciano and an assist from substitute Ilya Naumkin.',
      summaryFr: 'Les BlackJacks ont conclu la saison régulière avec une victoire de 8–3 contre les Turf Terrors lors de la Semaine 10 à 21h00. Meagan Boutler a brillé avec un tour du chapeau et une passe (3 buts, 1 passe), Jacob Deslauriers a récolté 2 buts et 1 passe, Alessandro Primiani a ajouté 1 but et 1 passe, Moustapha Amar a accumulé 3 passes décisives, et Nathan Essono ainsi que Jassir Chaibi ont marqué un but chacun devant Nicolas Primiani. Benjamin Morton a mené les Turf Terrors avec 2 buts et 1 passe aux côtés d\'un filet de Jean Luc Feliciano et d\'une aide du substitut Ilya Naumkin.',
      goals: [
        { teamId: 's_turf_terrors', scorer: 'Jean Luc Feliciano', number: 11, assists: ['Benjamin Morton'] },
        { teamId: 's_turf_terrors', scorer: 'Benjamin Morton', number: 4, assists: ['Ilya Naumkin'] },
        { teamId: 's_turf_terrors', scorer: 'Benjamin Morton', number: 4 },
        { teamId: 's_blackjacks', scorer: 'Alessandro Primiani', number: 94, assists: ['Jacob Deslauriers'] },
        { teamId: 's_blackjacks', scorer: 'Jacob Deslauriers', number: 24, assists: ['Alessandro Primiani'] },
        { teamId: 's_blackjacks', scorer: 'Jacob Deslauriers', number: 24 },
        { teamId: 's_blackjacks', scorer: 'Jassir Chaibi', number: 12 },
        { teamId: 's_blackjacks', scorer: 'Meagan Boutler', number: 4, assists: ['Moustapha Amar'] },
        { teamId: 's_blackjacks', scorer: 'Meagan Boutler', number: 4, assists: ['Moustapha Amar'] },
        { teamId: 's_blackjacks', scorer: 'Meagan Boutler', number: 4, assists: ['Moustapha Amar'] },
        { teamId: 's_blackjacks', scorer: 'Nathan Essono', number: 2, assists: ['Meagan Boutler'] },
      ],
      cards: [],
      homeRoster: [
        { number: 13, name: 'Evan Sinclair', isGoalie: true },
        { number: 8, name: 'Zachary Bailey' },
        { number: 3, name: 'Joshua Bubis' },
        { number: 4, name: 'Benjamin Morton' },
        { number: 11, name: 'Jean Luc Feliciano' },
        { number: 16, name: 'Phenix Mangerpan' },
        { number: 9, name: 'Tristan Snowden' },
        { number: 12, name: 'Ciera MacDavid' },
        { number: 21, name: 'Shawn Chiniah' },
        { number: 69, name: 'Lydia Côté' },
        { number: 2, name: 'Ilya Naumkin', isSub: true },
        { number: 10, name: 'Luna Gendron', isSub: true },
        { number: 7, name: 'Alexis Rondeau', isSub: true },
      ],
      awayRoster: [
        { number: 99, name: 'Nicolas Primiani', isGoalie: true },
        { number: 8, name: 'Moustapha Amar' },
        { number: 2, name: 'Nathan Essono' },
        { number: 6, name: 'Amelia Benabid' },
        { number: 19, name: 'Émy Larivière' },
        { number: 4, name: 'Meagan Boutler' },
        { number: 15, name: 'Brenden Thomas-Bynoe' },
        { number: 94, name: 'Alessandro Primiani' },
        { number: 24, name: 'Jacob Deslauriers' },
        { number: 12, name: 'Jassir Chaibi' },
      ]
    }
  },
  {
    id: 's_m_w10_2',
    week: 10,
    date: '2026-12-13',
    time: '20:00',
    homeTeamId: 's_faahh_united',
    awayTeamId: 's_team_4',
    homeTeamName: 'Faahh United',
    awayTeamName: 'Mumford & Sons',
    pitch: 'Complexe Sportif Delson | Sainte-Catherine',
    location: 'Complexe Sportif Delson | Sainte-Catherine',
    status: 'completed',
    homeScore: 4,
    awayScore: 4,
    division: '7v7 Open',
    stage: 'Regular Season',
    recap: {
      summaryEn: 'Faahh United and Mumford & Sons battled to a 4–4 draw in the regular-season finale at 8:00 PM as both clubs locked in a semifinal rematch as the 2nd and 3rd seeds. Substitute Lucas Savard scored twice, Simon Berthiaume and substitute Guillaume St-Pierre added single goals, Alessandro Primiani had 2 assists, and Gabriel Savard chipped in an assist for Faahh United in front of Patrick Savard. For Mumford & Sons, Michael-Joseph Primiani (1 goal, 1 assist), Jonathan Primiani (1 goal, 1 assist), substitute Joao Riveros, and substitute Daniel Donici scored with assists from Simon Yelle and Pierre-Luc Tremblay behind Brandon Garcia in goal.',
      summaryFr: 'Faahh United et Mumford & Sons se sont livré un match nul de 4–4 lors du dernier duel de la saison régulière à 20h00, alors que les deux formations se retrouveront en demi-finale comme 2e et 3e têtes de série. Le substitut Lucas Savard a marqué deux fois, Simon Berthiaume et le substitut Guillaume St-Pierre ont chacun inscrit un but, Alessandro Primiani a récolté 2 passes et Gabriel Savard a ajouté une aide pour Faahh United devant Patrick Savard. Pour Mumford & Sons, Michael-Joseph Primiani (1 but, 1 passe), Jonathan Primiani (1 but, 1 passe), le substitut Joao Riveros et le substitut Daniel Donici ont trouvé le fond du filet avec des aides de Simon Yelle et Pierre-Luc Tremblay devant Brandon Garcia.',
      goals: [
        { teamId: 's_faahh_united', scorer: 'Simon Berthiaume', number: 61, assists: ['Alessandro Primiani'] },
        { teamId: 's_faahh_united', scorer: 'Lucas Savard', number: 17, assists: ['Alessandro Primiani'] },
        { teamId: 's_faahh_united', scorer: 'Lucas Savard', number: 17, assists: ['Gabriel Savard'] },
        { teamId: 's_faahh_united', scorer: 'Guillaume St-Pierre', number: 13 },
        { teamId: 's_team_4', scorer: 'Joao Riveros', number: 10, assists: ['Michael-Joseph Primiani'] },
        { teamId: 's_team_4', scorer: 'Daniel Donici', number: 0, assists: ['Simon Yelle'] },
        { teamId: 's_team_4', scorer: 'Michael-Joseph Primiani', number: 8, assists: ['Jonathan Primiani'] },
        { teamId: 's_team_4', scorer: 'Jonathan Primiani', number: 13, assists: ['Pierre-Luc Tremblay'] },
      ],
      cards: [],
      homeRoster: [
        { name: 'Patrick Savard', isGoalie: true, isSub: true },
        { number: 8, name: 'Gabriel Savard' },
        { number: 21, name: 'Éliane Martel' },
        { number: 66, name: 'Benjamin St-Cyr' },
        { number: 15, name: 'Meagan St-Cyr' },
        { number: 26, name: 'Thomas Yelle' },
        { number: 61, name: 'Simon Berthiaume' },
        { number: 94, name: 'Alessandro Primiani' },
        { number: 4, name: 'Meagan Boutler' },
        { number: 13, name: 'Guillaume St-Pierre', isSub: true },
        { number: 17, name: 'Lucas Savard', isSub: true },
      ],
      awayRoster: [
        { name: 'Brandon Garcia', isGoalie: true },
        { number: 7, name: 'Simon Yelle' },
        { number: 8, name: 'Michael-Joseph Primiani' },
        { number: 6, name: 'Pierre-Luc Tremblay' },
        { number: 3, name: 'Samuel Courville' },
        { number: 2, name: 'Sophie Lefebvre-Gagon', isSub: true },
        { number: 0, name: 'Daniel Donici', isSub: true },
        { number: 10, name: 'Joao Riveros', isSub: true },
        { number: 13, name: 'Jonathan Primiani', isSub: true },
        { number: 2, name: 'Gab Duquette', isSub: true },
      ]
    }
  },
  // Week 11 - Sunday, December 20, 2026 (Semifinals)
  {
    id: 's_m_w11_1',
    week: 11,
    date: '2026-12-20',
    time: '20:00',
    homeTeamId: 's_blackjacks',
    awayTeamId: 's_turf_terrors',
    homeTeamName: 'BlackJacks',
    awayTeamName: 'Turf Terrors',
    pitch: 'Complexe Sportif Delson | Sainte-Catherine',
    location: 'Complexe Sportif Delson | Sainte-Catherine',
    status: 'completed',
    homeScore: 5,
    awayScore: 2,
    division: '7v7 Open',
    stage: 'Semifinal',
    recap: {
      summaryEn: 'BlackJacks booked a trip to the Final with a 5–2 semifinal victory over Turf Terrors. Moustapha Amar, Émy Larivière, Brandon De Sousa, Amelia Benabid, and Alessandro Primiani scored once each, with assists from Jacob Deslauriers, Meagan Boutler, and Nathan Essono behind substitute goalkeeper Todd Mumford. Substitute Ilya Naumkin and Benjamin Morton found the back of the net for Turf Terrors in front of Evan Sinclair.',
      summaryFr: 'Les BlackJacks ont décroché leur place en finale grâce à une victoire de 5–2 en demi-finale contre les Turf Terrors. Moustapha Amar, Émy Larivière, Brandon De Sousa, Amelia Benabid et Alessandro Primiani ont marqué un but chacun, avec des passes de Jacob Deslauriers, Meagan Boutler et Nathan Essono devant le gardien substitut Todd Mumford. Le substitut Ilya Naumkin et Benjamin Morton ont inscrit les filets des Turf Terrors devant Evan Sinclair.',
      goals: [
        { teamId: 's_turf_terrors', scorer: 'Ilya Naumkin', number: 2 },
        { teamId: 's_turf_terrors', scorer: 'Benjamin Morton', number: 4 },
        { teamId: 's_blackjacks', scorer: 'Moustapha Amar', number: 8 },
        { teamId: 's_blackjacks', scorer: 'Émy Larivière', number: 19, assists: ['Jacob Deslauriers'] },
        { teamId: 's_blackjacks', scorer: 'Brandon De Sousa', number: 5 },
        { teamId: 's_blackjacks', scorer: 'Amelia Benabid', number: 6, assists: ['Meagan Boutler'] },
        { teamId: 's_blackjacks', scorer: 'Alessandro Primiani', number: 94, assists: ['Nathan Essono'] },
      ],
      cards: [],
      homeRoster: [
        { number: 8, name: 'Moustapha Amar' },
        { number: 2, name: 'Nathan Essono' },
        { number: 6, name: 'Amelia Benabid' },
        { number: 19, name: 'Émy Larivière' },
        { number: 4, name: 'Meagan Boutler' },
        { number: 5, name: 'Brandon De Sousa' },
        { number: 15, name: 'Brenden Thomas-Bynoe' },
        { number: 94, name: 'Alessandro Primiani' },
        { number: 24, name: 'Jacob Deslauriers' },
        { number: 12, name: 'Jassir Chaibi' },
        { name: 'Todd Mumford', isGoalie: true, isSub: true },
      ],
      awayRoster: [
        { number: 13, name: 'Evan Sinclair', isGoalie: true },
        { number: 8, name: 'Zachary Bailey' },
        { number: 3, name: 'Joshua Bubis' },
        { number: 4, name: 'Benjamin Morton' },
        { number: 11, name: 'Jean Luc Feliciano' },
        { number: 16, name: 'Phenix Mangerpan' },
        { number: 12, name: 'Ciera MacDavid' },
        { number: 21, name: 'Shawn Chiniah' },
        { number: 69, name: 'Lydia Côté' },
        { number: 2, name: 'Ilya Naumkin', isSub: true },
      ]
    }
  },
  {
    id: 's_m_w11_2',
    week: 11,
    date: '2026-12-20',
    time: '21:00',
    homeTeamId: 's_team_4',
    awayTeamId: 's_faahh_united',
    homeTeamName: 'Mumford & Sons',
    awayTeamName: 'Faahh United',
    pitch: 'Complexe Sportif Delson | Sainte-Catherine',
    location: 'Complexe Sportif Delson | Sainte-Catherine',
    status: 'completed',
    homeScore: 8,
    awayScore: 4,
    division: '7v7 Open',
    stage: 'Semifinal',
    recap: {
      summaryEn: 'Mumford & Sons powered into the Final with an 8–4 semifinal victory over Faahh United. Brandon Garcia recorded a hat trick (3 goals), Michael-Joseph Primiani scored twice, Alexis Watt contributed 1 goal and 1 assist, Simon Yelle and substitute Jonathan Primiani added single goals, and substitute Gab Duquette chipped in an assist in front of Todd Mumford. For Faahh United, substitute Lucas Savard scored twice, Simon Berthiaume and Éliane Martel added single goals, and Gabriel Savard notched 2 assists behind substitute goalkeeper Patrick Savard.',
      summaryFr: 'Mumford & Sons a filé en finale grâce à une victoire de 8–4 en demi-finale contre Faahh United. Brandon Garcia a réussi un tour du chapeau (3 buts), Michael-Joseph Primiani a marqué deux fois, Alexis Watt a récolté 1 but et 1 passe, Simon Yelle et le substitut Jonathan Primiani ont ajouté un but chacun, et le substitut Gab Duquette a amassé une aide devant Todd Mumford. Pour Faahh United, le substitut Lucas Savard a marqué un doublé, Simon Berthiaume et Éliane Martel ont inscrit un filet chacun, et Gabriel Savard a distribué 2 passes devant le gardien substitut Patrick Savard.',
      goals: [
        { teamId: 's_team_4', scorer: 'Jonathan Primiani', number: 13, assists: ['Gab Duquette'] },
        { teamId: 's_team_4', scorer: 'Brandon Garcia', number: 5 },
        { teamId: 's_team_4', scorer: 'Brandon Garcia', number: 5 },
        { teamId: 's_team_4', scorer: 'Brandon Garcia', number: 5 },
        { teamId: 's_team_4', scorer: 'Michael-Joseph Primiani', number: 8 },
        { teamId: 's_team_4', scorer: 'Michael-Joseph Primiani', number: 8 },
        { teamId: 's_team_4', scorer: 'Simon Yelle', number: 7, assists: ['Alexis Watt'] },
        { teamId: 's_team_4', scorer: 'Alexis Watt', number: 2 },
        { teamId: 's_faahh_united', scorer: 'Lucas Savard', number: 17, assists: ['Gabriel Savard'] },
        { teamId: 's_faahh_united', scorer: 'Lucas Savard', number: 17, assists: ['Gabriel Savard'] },
        { teamId: 's_faahh_united', scorer: 'Simon Berthiaume', number: 61 },
        { teamId: 's_faahh_united', scorer: 'Éliane Martel', number: 21 },
      ],
      cards: [],
      homeRoster: [
        { number: 5, name: 'Brandon Garcia' },
        { number: 1, name: 'Calvin Watt' },
        { number: 7, name: 'Simon Yelle' },
        { number: 8, name: 'Michael-Joseph Primiani' },
        { number: 2, name: 'Alexis Watt' },
        { number: 6, name: 'Pierre-Luc Tremblay' },
        { number: 13, name: 'Jonathan Primiani', isSub: true },
        { number: 4, name: 'Gab Duquette', isSub: true },
        { name: 'Todd Mumford', isGoalie: true },
      ],
      awayRoster: [
        { name: 'Patrick Savard', isGoalie: true, isSub: true },
        { number: 8, name: 'Gabriel Savard' },
        { number: 21, name: 'Éliane Martel' },
        { number: 66, name: 'Benjamin St-Cyr' },
        { number: 15, name: 'Meagan St-Cyr' },
        { number: 26, name: 'Thomas Yelle' },
        { number: 61, name: 'Simon Berthiaume' },
        { number: 94, name: 'Alessandro Primiani' },
        { number: 4, name: 'Meagan Boutler' },
        { number: 17, name: 'Lucas Savard', isSub: true },
      ]
    }
  },
  // Week 12 - Sunday, December 27, 2026 (Bronze Match & Final)
  {
    id: 's_m_w12_1',
    week: 12,
    date: '2026-12-27',
    time: '20:00',
    homeTeamId: 's_faahh_united',
    awayTeamId: 's_turf_terrors',
    homeTeamName: 'Faahh United',
    awayTeamName: 'Turf Terrors',
    pitch: 'Complexe Sportif Delson | Sainte-Catherine',
    location: 'Complexe Sportif Delson | Sainte-Catherine',
    status: 'completed',
    homeScore: 1,
    awayScore: 2,
    division: '7v7 Open',
    stage: 'Bronze',
    recap: {
      summaryEn: 'Turf Terrors claimed the Bronze medal with a 2–1 win over Faahh United at 8:00 PM. Substitute Ilya Naumkin scored once and added an assist, Jean Luc Feliciano netted the other goal, and Phenix Mangerpan picked up an assist. Gabriel Savard scored the lone goal for Faahh United in front of substitute goalkeeper Zachary Savard.',
      summaryFr: 'Les Turf Terrors ont remporté la médaille de bronze grâce à une victoire de 2–1 contre Faahh United à 20h00. Le substitut Ilya Naumkin a inscrit un but et une passe, Jean Luc Feliciano a marqué l\'autre filet et Phenix Mangerpan a récolté une aide. Gabriel Savard a inscrit l\'unique but de Faahh United devant le gardien substitut Zachary Savard.',
      goals: [
        { teamId: 's_faahh_united', scorer: 'Gabriel Savard', number: 8 },
        { teamId: 's_turf_terrors', scorer: 'Ilya Naumkin', number: 12, assists: ['Phenix Mangerpan'] },
        { teamId: 's_turf_terrors', scorer: 'Jean Luc Feliciano', number: 11, assists: ['Ilya Naumkin'] },
      ],
      cards: [],
      homeRoster: [
        { name: 'Zachary Savard', isGoalie: true, isSub: true },
        { number: 8, name: 'Gabriel Savard' },
        { number: 21, name: 'Éliane Martel' },
        { number: 66, name: 'Benjamin St-Cyr' },
        { number: 17, name: 'Simon Yelle' },
        { number: 15, name: 'Meagan St-Cyr' },
        { number: 26, name: 'Thomas Yelle' },
        { number: 61, name: 'Simon Berthiaume' },
        { number: 94, name: 'Alessandro Primiani' },
        { number: 4, name: 'Meagan Boutler' },
        { number: 13, name: 'Michael-Joseph Primiani' },
      ],
      awayRoster: [
        { number: 8, name: 'Zachary Bailey' },
        { number: 3, name: 'Joshua Bubis' },
        { number: 2, name: 'Timothy Gilmore' },
        { number: 11, name: 'Jean Luc Feliciano' },
        { number: 16, name: 'Phenix Mangerpan' },
        { number: 97, name: 'Ciera MacDavid' },
        { number: 12, name: 'Ilya Naumkin', isSub: true },
        { number: 0, name: 'Luna Gendron', isSub: true },
      ]
    }
  },
  {
    id: 's_m_w12_2',
    week: 12,
    date: '2026-12-27',
    time: '21:00',
    homeTeamId: 's_blackjacks',
    awayTeamId: 's_team_4',
    homeTeamName: 'BlackJacks',
    awayTeamName: 'Mumford & Sons',
    pitch: 'Complexe Sportif Delson | Sainte-Catherine',
    location: 'Complexe Sportif Delson | Sainte-Catherine',
    status: 'completed',
    homeScore: 5,
    awayScore: 4,
    division: '7v7 Open',
    stage: 'Final',
    recap: {
      summaryEn: 'BlackJacks captured the NextGen Soccer championship with a thrilling 5–4 victory over Mumford & Sons at 9:00 PM. Miguel Lelievre led the attack with 2 goals and 1 assist, Brandon De Sousa scored twice, Alessandro Primiani added a goal, and Jacob Deslauriers, Moustapha Amar, and Meagan Boutler chipped in an assist each behind Nicolas Primiani in goal. For Mumford & Sons, Alexandre Stefanson, Simon Yelle, and substitutes Daniel Donici and Joao Riveros scored once each, with assists from Michael-Joseph Primiani and substitute Jonathan Primiani in front of Brandon Garcia.',
      summaryFr: 'Les BlackJacks ont remporté le championnat de NextGen Soccer grâce à une victoire palpitante de 5–4 contre Mumford & Sons à 21h00. Miguel Lelievre a mené l\'attaque avec 2 buts et 1 passe, Brandon De Sousa a marqué deux fois, Alessandro Primiani a ajouté un filet, et Jacob Deslauriers, Moustapha Amar et Meagan Boutler ont amassé une aide chacun devant Nicolas Primiani. Pour Mumford & Sons, Alexandre Stefanson, Simon Yelle ainsi que les substituts Daniel Donici et Joao Riveros ont marqué un but chacun, avec des passes de Michael-Joseph Primiani et du substitut Jonathan Primiani devant Brandon Garcia.',
      goals: [
        { teamId: 's_team_4', scorer: 'Daniel Donici', number: 0 },
        { teamId: 's_team_4', scorer: 'Joao Riveros', number: 31, assists: ['Michael-Joseph Primiani'] },
        { teamId: 's_team_4', scorer: 'Simon Yelle', number: 7, assists: ['Jonathan Primiani'] },
        { teamId: 's_team_4', scorer: 'Alexandre Stefanson', number: 10 },
        { teamId: 's_blackjacks', scorer: 'Alessandro Primiani', number: 94, assists: ['Jacob Deslauriers'] },
        { teamId: 's_blackjacks', scorer: 'Miguel Lelievre', number: 12, assists: ['Moustapha Amar'] },
        { teamId: 's_blackjacks', scorer: 'Miguel Lelievre', number: 12, assists: ['Meagan Boutler'] },
        { teamId: 's_blackjacks', scorer: 'Brandon De Sousa', number: 5, assists: ['Miguel Lelievre'] },
        { teamId: 's_blackjacks', scorer: 'Brandon De Sousa', number: 5 },
      ],
      cards: [],
      homeRoster: [
        { number: 99, name: 'Nicolas Primiani', isGoalie: true },
        { number: 8, name: 'Moustapha Amar' },
        { number: 2, name: 'Nathan Essono' },
        { number: 19, name: 'Émy Larivière' },
        { number: 4, name: 'Meagan Boutler' },
        { number: 5, name: 'Brandon De Sousa' },
        { number: 12, name: 'Miguel Lelievre' },
        { number: 15, name: 'Brenden Thomas-Bynoe' },
        { number: 94, name: 'Alessandro Primiani' },
        { number: 24, name: 'Jacob Deslauriers' },
      ],
      awayRoster: [
        { name: 'Brandon Garcia', isGoalie: true },
        { number: 10, name: 'Alexandre Stefanson' },
        { number: 7, name: 'Simon Yelle' },
        { number: 8, name: 'Michael-Joseph Primiani' },
        { number: 13, name: 'Jonathan Primiani', isSub: true },
        { number: 1, name: 'Santiago Ballan', isSub: true },
        { number: 0, name: 'Daniel Donici', isSub: true },
        { number: 31, name: 'Joao Riveros', isSub: true },
      ]
    }
  }
];

export const SOCCER_GOALIE_STATS: SoccerGoalieStat[] = (() => {
  const goalieMap = new Map<string, SoccerGoalieStat>();

  ALL_SOCCER_PLAYERS.filter(p => p.isGoalie && !p.isSub).forEach(p => {
    const key = p.name.trim().toLowerCase();
    const tName = SOCCER_TEAMS.find(t => t.id === p.teamId)?.name || '';
    if (!goalieMap.has(key)) {
      goalieMap.set(key, {
        id: p.id,
        name: p.name,
        teamId: p.teamId,
        teamName: tName,
        teamIds: [p.teamId],
        teamNames: tName ? [tName] : [],
        gp: 0,
        wins: 0,
        draws: 0,
        losses: 0,
        goalsAgainst: 0,
        gaa: 0,
        cleanSheets: 0,
      });
    } else {
      const existing = goalieMap.get(key)!;
      if (!existing.teamIds.includes(p.teamId)) {
        existing.teamIds.push(p.teamId);
        if (tName && !existing.teamNames.includes(tName)) {
          existing.teamNames.push(tName);
        }
        existing.teamName = existing.teamNames.join(' / ');
      }
    }
  });

  SOCCER_SCHEDULE.forEach(match => {
    if (match.status !== 'completed' || !match.recap) return;
    const homeScore = match.homeScore ?? 0;
    const awayScore = match.awayScore ?? 0;

    match.recap.homeRoster.forEach(entry => {
      if (!entry.isGoalie) return;
      const g = goalieMap.get(entry.name.trim().toLowerCase());
      if (!g) return;
      g.gp += 1;
      g.goalsAgainst += awayScore;
      if (awayScore === 0) g.cleanSheets += 1;
      if (homeScore > awayScore) g.wins += 1;
      else if (homeScore < awayScore) g.losses += 1;
      else g.draws += 1;
    });

    match.recap.awayRoster.forEach(entry => {
      if (!entry.isGoalie) return;
      const g = goalieMap.get(entry.name.trim().toLowerCase());
      if (!g) return;
      g.gp += 1;
      g.goalsAgainst += homeScore;
      if (homeScore === 0) g.cleanSheets += 1;
      if (awayScore > homeScore) g.wins += 1;
      else if (awayScore < homeScore) g.losses += 1;
      else g.draws += 1;
    });
  });

  goalieMap.forEach(g => {
    g.gaa = g.gp > 0 ? Number((g.goalsAgainst / g.gp).toFixed(2)) : 0;
  });

  return Array.from(goalieMap.values());
})();

export const SOCCER_RULES: SoccerRuleCategory[] = [
  {
    id: 'format',
    titleEn: '1. Format & Playing Surface',
    titleFr: '1. Format et Surface de Jeu',
    icon: 'Shield',
    rules: [
      {
        en: 'The league is played in a **7 vs 7 format (6 outfield players + 1 goalkeeper)**.',
        fr: 'La ligue se dispute en formule **7 contre 7 (6 joueurs de champ + 1 gardien de but)**.',
        detailEn: 'Official **size 5** match balls are provided for all league games.',
        detailFr: 'Le ballon officiel de **grandeur 5** est fourni pour tous les matchs de la ligue.'
      },
      {
        en: 'Matches take place on the synthetic turf field at **Complexe Sportif Delson | Sainte-Catherine** (75 Bd Georges Gagné N, Delson, QC J5B 2E5).',
        fr: 'Les rencontres ont lieu sur le terrain synthétique du **Complexe Sportif Delson | Sainte-Catherine** (75 Bd Georges Gagné N, Delson, QC J5B 2E5).'
      }
    ]
  },
  {
    id: 'duration',
    titleEn: '2. Game Duration & Timing',
    titleFr: '2. Durée du Match & Chronométrage',
    icon: 'Clock',
    rules: [
      {
        en: 'Each match consists of **two 25-minute running halves** with a **3-minute halftime break**.',
        fr: 'Chaque match comprend **deux demies de 25 minutes** à temps continu avec une **pause de 3 minutes** entre les deux demies.'
      },
      {
        en: 'A **5-minute warm-up period** is scheduled on the pitch before each match.',
        fr: 'Une période de **5 minutes est prévue pour l\'échauffement** avant chaque match.',
        detailEn: 'Teams must be **ready on the pitch 5 minutes before the official kickoff time**.',
        detailFr: 'Les équipes doivent être **prêtes sur le terrain 5 minutes avant l\'heure officielle du coup d\'envoi**.'
      },
      {
        en: 'The clock runs continuously and only stops at the referee\'s sole discretion, particularly in the event of injury or a situation requiring intervention.',
        fr: 'Le chronomètre est continu et ne s\'arrête qu\'à la discrétion exclusive de l\'arbitre, notamment en cas de blessure ou de situation nécessitant une intervention.'
      }
    ]
  },
  {
    id: 'composition',
    titleEn: '3. Team Composition & Roster',
    titleFr: '3. Composition de l’Équipe & Alignement',
    icon: 'Users',
    rules: [
      {
        en: 'A minimum of **5 players, including the goalkeeper**, is required to start an official match.',
        fr: 'Un minimum de **5 joueurs, incluant le gardien de but**, est obligatoire pour débuter un match officiel.',
        detailEn: 'A **10-minute grace period** is granted before a forfeit (default loss **3-0**) is recorded. Note: After the warm-up period, if a team is not ready to play, a **yellow card** is given (**4-minute penalty, 1 man out**).',
        detailFr: 'Un délai de grâce de **10 minutes** est accordé avant qu\'un forfait (défaite par défaut **3-0**) ne soit enregistré. Note : Après la période d\'échauffement, si une équipe n\'est pas prête à jouer, un **carton jaune** est donné (**pénalité de 4 minutes, 1 joueur en moins**).'
      }
    ]
  },
  {
    id: 'substitutions',
    titleEn: '4. Substitutions',
    titleFr: '4. Remplacements',
    icon: 'RefreshCw',
    rules: [
      {
        en: 'Substitutions may only be made **during a stoppage of play**, with the referee\'s permission.',
        fr: 'Les remplacements peuvent uniquement être effectués **lors d\'un arrêt de jeu**, avec l\'autorisation de l\'arbitre.'
      },
      {
        en: 'The departing player must have **completely left the field of play** before the substitute can enter the pitch.',
        fr: 'Le joueur sortant doit avoir **complètement quitté la surface de jeu** avant que le joueur entrant ne puisse entrer sur le terrain.',
        detailEn: 'A player entering the pitch before their teammate has fully exited the field may be sanctioned by the referee.',
        detailFr: 'Un joueur qui entre sur le terrain avant que son coéquipier ait complètement quitté la surface de jeu peut être sanctionné par l\'arbitre.'
      }
    ]
  },
  {
    id: 'equipment',
    titleEn: '5. Equipment & Player Attire',
    titleFr: '5. Équipement & Tenue des Joueurs',
    icon: 'Shirt',
    rules: [
      {
        en: '**Shin guards are mandatory** for all players on the pitch.',
        fr: 'Les **protège-tibias sont obligatoires** pour tous les joueurs sur le terrain.'
      },
      {
        en: 'Turf shoes (**TF**) or molded cleats (**FG**) are required. **Metal studs are strictly prohibited**.',
        fr: 'Les souliers pour gazon synthétique (**TF**) ou les crampons moulés (**FG**) sont requis. Les **crampons métalliques sont strictement interdits**.'
      },
      {
        en: 'All team members must wear a **matching colored jersey with an individual number**.',
        fr: 'Tous les membres de l\'équipe doivent porter un **maillot de couleur identique avec numéro individuel**.',
        detailEn: 'The goalkeeper must wear a **distinctive color** from that of their team and the opposing team.',
        detailFr: 'Le gardien doit porter une **couleur distinctive** de celle de son équipe et de l\'équipe adverse.'
      }
    ]
  },
  {
    id: 'fouls',
    titleEn: '6. Fouls, Offside & Conduct',
    titleFr: '6. Fautes, Hors-jeu & Conduite',
    icon: 'AlertTriangle',
    rules: [
      {
        subheadingEn: 'Fouls & Conduct',
        subheadingFr: 'Fautes & Conduite',
        en: 'Standard soccer foul rules apply.',
        fr: 'Les règles de fautes standard s\'appliquent.',
        detailEn: 'Any contact deemed **careless, reckless, or excessively forceful** can result in a free kick or disciplinary sanction at the referee\'s discretion.',
        detailFr: 'Tout contact **imprudent, téméraire ou jugé excessif** peut donner lieu à un coup franc ou à une sanction disciplinaire selon la décision de l\'arbitre.'
      },
      {
        subheadingEn: 'Slide Tackling (Zero Tolerance)',
        subheadingFr: 'Tacles glissés (Tolérance zéro)',
        badgeEn: 'Strictly Prohibited — Immediate Ejection',
        badgeFr: 'Strictement interdit — Expulsion immédiate',
        badgeType: 'red',
        en: '**Slide tackling is strictly prohibited.** Any player who performs a slide tackle will be **immediately ejected (expulsed)** from the match.',
        fr: '**Les tacles glissés sont strictement interdits.** Tout joueur qui effectue un tacle glissé sera **immédiatement expulsé** du match.',
        detailEn: 'The league enforces a **zero-tolerance policy for intentional slide tackles** to protect player safety on the synthetic turf. Any intentional slide tackle results in an **automatic ejection (red card)** and may lead to further disciplinary suspension.',
        detailFr: 'La ligue applique une politique de **tolérance zéro pour les tacles glissés intentionnels** afin de protéger la sécurité des joueurs sur le gazon synthétique. Tout tacle glissé intentionnel entraîne une **expulsion automatique (carton rouge)** et peut mener à des suspensions supplémentaires.'
      },
      {
        subheadingEn: 'Offside',
        subheadingFr: 'Hors-jeu',
        badgeEn: 'No Offside',
        badgeFr: 'Aucun hors-jeu',
        badgeType: 'lime',
        en: '**There is no offside rule** in 7 vs 7 play.',
        fr: '**Il n\'y a aucune règle de hors-jeu** en formule 7 contre 7.'
      },
      {
        subheadingEn: 'Throw-ins & Restarts',
        subheadingFr: 'Remises en jeu',
        badgeEn: 'Two-handed throw-in',
        badgeFr: 'Lancer à deux mains',
        badgeType: 'zinc',
        en: 'Throw-ins are taken with a **two-handed throw from behind the head**, conforming to standard soccer rules.',
        fr: 'Les touches sont effectuées par **lancer à deux mains derrière la tête**, conformément aux règles standard du soccer.',
        detailEn: 'The player taking the throw-in must keep **both feet on the ground** and execute the throw with both hands.',
        detailFr: 'Le joueur effectuant la touche doit avoir **les deux pieds au sol** et effectuer le lancer avec les deux mains.'
      }
    ]
  },
  {
    id: 'discipline',
    titleEn: '7. Cards & Discipline',
    titleFr: '7. Cartons & Discipline',
    icon: 'Award',
    rules: [
      {
        subheadingEn: 'Yellow Card',
        subheadingFr: 'Carton Jaune',
        badgeEn: '2 Min Penalty',
        badgeFr: 'Pénalité 2 min',
        badgeType: 'yellow',
        en: 'The yellow card serves as an **official warning**.',
        fr: 'Le carton jaune sert d\'**avertissement officiel**.',
        detailEn: 'A yellow card imposes a temporary **2-minute penalty** on the offending player. The team plays in **numerical inferiority for 2 minutes**, or until the opponent scores. The player may return to play at the end of their penalty with referee approval.',
        detailFr: 'Un carton jaune impose une pénalité temporaire de **2 minutes** au joueur fautif. L\'équipe évolue en **infériorité numérique durant les 2 minutes**, ou jusqu\'à ce que l\'équipe adverse marque. Le joueur peut réintégrer le jeu à la fin de sa pénalité, avec l\'autorisation de l\'arbitre.'
      },
      {
        subheadingEn: 'Unsportsmanlike Conduct',
        subheadingFr: 'Conduite antisportive',
        badgeEn: '4 Min Penalty',
        badgeFr: 'Pénalité 4 min',
        badgeType: 'orange',
        en: 'NextGen Soccer is a recreational league centered on **fun, respect, and fair play**.',
        fr: 'NextGen Soccer est une ligue récréative axée sur le **plaisir, le respect et le fair-play**.',
        detailEn: 'Any unsportsmanlike conduct—including insults, provocations, disputes, repeated dissent toward the referee, aggressive behavior, or disrespectful language—may result in a **4-minute penalty** in numerical inferiority. The referee may also issue a yellow or red card depending on severity. The league reserves the right to impose additional sanctions for repeated or severe conduct.',
        detailFr: 'Tout comportement antisportif, incluant notamment les **insultes, les provocations, les disputes, les contestations répétées envers l\'arbitre, les comportements agressifs ou tout langage irrespectueux**, peut entraîner une pénalité de **4 minutes**. Durant cette pénalité, l\'équipe joue en **infériorité numérique**. L\'arbitre peut également imposer un carton jaune ou rouge selon la gravité de la situation. La ligue se réserve le droit d\'imposer des sanctions supplémentaires en cas de comportement répété ou particulièrement grave.'
      },
      {
        subheadingEn: 'Red Card',
        subheadingFr: 'Carton Rouge',
        badgeEn: 'Ejection & Suspension',
        badgeFr: 'Expulsion & Suspension',
        badgeType: 'red',
        en: 'A red card results in **immediate ejection from the match**.',
        fr: 'Le carton rouge entraîne une **expulsion immédiate du match**.',
        detailEn: 'The ejected player must leave the field of play and cannot return during the game. A red card automatically carries a **suspension of at least one subsequent game**. The league may impose further suspensions depending on incident severity.',
        detailFr: 'Le joueur expulsé doit quitter la surface de jeu et ne peut pas revenir durant le match. Un carton rouge entraîne automatiquement une **suspension d\'au moins un match subséquent**. La ligue peut imposer une suspension supplémentaire selon la gravité de l\'incident.'
      }
    ]
  },
  {
    id: 'goalkeeper',
    titleEn: '8. Goalkeeper Regulations',
    titleFr: '8. Règlements du Gardien de But',
    icon: 'HandMetal',
    rules: [
      {
        subheadingEn: 'Back-pass rule',
        subheadingFr: 'Passe en retrait',
        en: 'The goalkeeper cannot handle the ball with their hands following a **deliberate kick from a teammate**.',
        fr: 'Le gardien ne peut pas saisir le ballon des mains à la suite d\'une **passe volontaire du pied d\'un coéquipier**.',
        detailEn: 'An infraction results in an **indirect free kick** for the opposing team.',
        detailFr: 'Une infraction entraîne un **coup franc indirect** pour l\'équipe adverse.'
      },
      {
        subheadingEn: 'Goal clearance',
        subheadingFr: 'Dégagement',
        en: 'When a goal clearance is awarded to the goalkeeper from their penalty box, the ball may be restarted **by hand or by foot from inside the area**.',
        fr: 'Lorsqu\'un dégagement est accordé au gardien depuis sa surface de réparation, le ballon peut être relancé **à la main ou au pied depuis l\'intérieur de la surface**.'
      }
    ]
  },
  {
    id: 'playoffs',
    titleEn: '9. Playoffs & Tiebreakers',
    titleFr: '9. Séries Éliminatoires & Égalités',
    icon: 'Trophy',
    rules: [
      {
        subheadingEn: 'Regular season points',
        subheadingFr: 'Saison régulière',
        badgeEn: 'Win 3 pts | Draw 1 pt | Loss 0 pt',
        badgeFr: 'Victoire 3 pts | Nul 1 pt | Défaite 0 pt',
        badgeType: 'lime',
        en: '**Win = 3 points** | **Draw = 1 point** | **Loss = 0 points**',
        fr: '**Victoire = 3 points** | **Nul = 1 point** | **Défaite = 0 point**'
      },
      {
        subheadingEn: 'Tiebreakers',
        subheadingFr: 'Bris d\'égalité au classement',
        badgeEn: 'Pts % • Wins • GD',
        badgeFr: '% Pts • Victoires • Diff.',
        badgeType: 'zinc',
        en: 'In the event of a tie in the standings, teams will be ranked according to the following criteria, in order: **1. Points percentage**, **2. Most wins**, **3. Best goal differential**.',
        fr: 'En cas d\'égalité au classement, les équipes seront départagées selon les critères suivants, dans l\'ordre : **1. Pourcentage de points**, **2. Plus grand nombre de victoires**, **3. Meilleur différentiel de buts**.'
      },
      {
        subheadingEn: 'Playoff tiebreakers',
        subheadingFr: 'Séries éliminatoires',
        badgeEn: '3-Kick Shootout + Sudden Death',
        badgeFr: '3 Tirs de barrage + Mort subite',
        badgeType: 'zinc',
        en: 'In playoffs, any game tied at the end of regulation ends with a **3-kick shootout**, followed by **sudden death if needed**.',
        fr: 'En séries éliminatoires, tout match nul à la fin du temps réglementaire se conclut par une **séance de 3 tirs de barrage**, suivie de la **mort subite au besoin**.'
      }
    ]
  },
  {
    id: 'eligibility',
    titleEn: '10. Player Eligibility & Registration',
    titleFr: '10. Éligibilité des Joueurs & Inscriptions',
    icon: 'UserCheck',
    rules: [
      {
        subheadingEn: 'Official roster',
        subheadingFr: 'Alignement officiel',
        en: 'All players must be **registered on their team\'s official roster** prior to participating in a match.',
        fr: 'Tous les joueurs doivent être **inscrits sur la liste officielle de leur équipe** avant de participer à un match.',
        detailEn: 'Any player not registered on the official roster cannot participate in a league match.',
        detailFr: 'Un joueur non inscrit sur la liste officielle ne peut pas participer à un match de la ligue.'
      },
      {
        subheadingEn: 'Playoff eligibility',
        subheadingFr: 'Éligibilité en séries',
        badgeEn: 'Minimum 3 games',
        badgeFr: 'Au moins 3 matchs',
        badgeType: 'lime',
        en: 'Players must have played in **at least 3 regular season games** to participate in the playoffs.',
        fr: 'Les joueurs doivent avoir disputé **au moins 3 matchs de saison régulière** pour participer aux séries éliminatoires.',
        detailEn: 'Only **substitutes approved by the league and disclosed before games** are allowed to play in the playoffs. The league reserves the right to verify player eligibility before or during the playoffs.',
        detailFr: 'Seuls les **substituts autorisés par la ligue et déclarés avant les matchs** sont autorisés à jouer en séries éliminatoires. La ligue se réserve le droit de vérifier l\'admissibilité de tout joueur avant ou pendant les séries éliminatoires.'
      }
    ]
  },
  {
    id: 'complex',
    titleEn: '11. Sports Complex Regulations',
    titleFr: '11. Règlements du Complexe Sportif',
    icon: 'Building2',
    rules: [
      {
        subheadingEn: 'Footwear on the pitch',
        subheadingFr: 'Chaussures sur le terrain',
        badgeEn: 'Mandatory',
        badgeFr: 'Obligatoire',
        badgeType: 'lime',
        en: 'Appropriate athletic footwear is mandatory on the pitch. Outdoor shoes, boots, and **metal cleats are strictly prohibited**.',
        fr: 'Les **chaussures de sport appropriées sont obligatoires** sur le terrain. Les chaussures d\'extérieur, bottes et **crampons métalliques sont interdits**.'
      },
      {
        subheadingEn: 'Food & Chewing Gum',
        subheadingFr: 'Nourriture & Gomme',
        badgeEn: 'Prohibited',
        badgeFr: 'Interdit',
        badgeType: 'red',
        en: 'Food and **chewing gum are strictly prohibited** on the pitch.',
        fr: 'La nourriture et la **gomme à mâcher sont interdites** sur le terrain.'
      },
      {
        subheadingEn: 'Jewelry & Accessories',
        subheadingFr: 'Bijoux & Accessoires',
        badgeEn: 'Must be removed',
        badgeFr: 'À retirer',
        badgeType: 'orange',
        en: '**All jewelry must be removed** before participating in a match.',
        fr: 'Les **bijoux doivent être retirés** avant de participer à un match.'
      },
      {
        subheadingEn: 'Facility & Staff Respect',
        subheadingFr: 'Installations & Personnel',
        en: 'Players must **respect the facility and staff** of the Complexe Sportif Delson–Sainte-Catherine at all times.',
        fr: 'Les joueurs doivent **respecter les installations et le personnel** du Complexe Sportif Delson–Sainte-Catherine en tout temps.'
      },
      {
        subheadingEn: 'Premises Cleanliness',
        subheadingFr: 'Propreté des lieux',
        en: 'Each team is **responsible for leaving the premises clean** after their activity.',
        fr: 'Chaque équipe est responsable de **laisser les lieux propres** après son activité.'
      },
      {
        subheadingEn: 'Prohibited Items & Materials',
        subheadingFr: 'Objets & Matières interdits',
        badgeEn: 'Prohibited',
        badgeFr: 'Interdit',
        badgeType: 'red',
        en: 'Confetti, metallic sparkles, smoke bombs, and **helium balloons are prohibited**.',
        fr: 'Les confettis, brillants métalliques, fumigènes et **ballons gonflés à l\'hélium sont interdits**.'
      },
      {
        subheadingEn: 'Intoxicating Substances',
        subheadingFr: 'Substances intoxicantes',
        badgeEn: 'Strictly Prohibited',
        badgeFr: 'Strictement interdit',
        badgeType: 'red',
        en: 'The use of **drugs or intoxicating substances is strictly prohibited** on the premises.',
        fr: 'L\'utilisation de **drogues ou de substances intoxicantes est strictement interdite** sur le site.'
      },
      {
        subheadingEn: 'Personal Belongings',
        subheadingFr: 'Effets personnels',
        en: 'Players are **responsible for their personal belongings**. The complex is not responsible for any theft or damage.',
        fr: 'Les joueurs sont **responsables de leurs effets personnels**. Le complexe n\'est pas responsable des vols ou dommages.'
      }
    ]
  }
];
