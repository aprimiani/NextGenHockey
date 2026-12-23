import { Team, Game, PlayerStats, GoalieStats, GameRecapData, PlayerOfMonth } from './types';

export const EMAILJS_CONFIG = { SERVICE_ID: 'service_o7zd8ri', PUBLIC_KEY: 'HViFUqA9NIBXgSDaO', CONTACT_TEMPLATE_ID: 'template_ysbjhgn', REGISTRATION_TEMPLATE_ID: 'template_efmg0t4' };

export const PLAYER_OF_THE_MONTH: PlayerOfMonth = {
  "playerId": "p_1767082317648",
  "month": 10,
  "year": 2026,
  "gp": 4,
  "goals": 6,
  "assists": 4,
  "points": 10,
  "prizeEn": "Free 6-inch trio from Subway Delson & Free Haircut from CutsByMigz!",
  "prizeFr": "Trio sandwich 6 pouces gratuit de Subway Delson & Coupe de cheveux gratuite de CutsByMigz !",
  "isGoalie": false
};

export const PRICING_DATA = {
  EARLY_BIRD: {
    price: 8525,
    deadline: '2026-09-05',
  },
  REGULAR: {
    price: 8525,
    deadline: '2026-09-05',
  },
  INCLUDES: [
    'Minimum 30 games guaranteed',
    'Sponsor Perks',
    'Professional Refereeing',
    'Full Digital Stats & Recaps'
  ]
};

export const TEAMS: Team[] = [{
    "id": "1",
    "name": "Bots",
    "gp": 12,
    "wins": 5,
    "losses": 5,
    "ties": 2,
    "points": 12,
    "goalsFor": 48,
    "goalsAgainst": 49,
    "logoColor": "#f59e0b"
  },
  {
    "id": "2",
    "name": "Jets",
    "gp": 12,
    "wins": 4,
    "losses": 3,
    "ties": 5,
    "points": 13,
    "goalsFor": 46,
    "goalsAgainst": 43,
    "logoColor": "#14b8a6"
  },
  {
    "id": "3",
    "name": "Milf Hunters",
    "gp": 12,
    "wins": 7,
    "losses": 4,
    "ties": 1,
    "points": 15,
    "goalsFor": 47,
    "goalsAgainst": 39,
    "logoColor": "#8b5cf6"
  },
  {
    "id": "4",
    "name": "Redlight",
    "gp": 12,
    "wins": 8,
    "losses": 1,
    "ties": 3,
    "points": 19,
    "goalsFor": 60,
    "goalsAgainst": 36,
    "logoColor": "#ef4444"
  },
  {
    "id": "t_1775579370484",
    "name": "Wise Guys",
    "gp": 12,
    "wins": 3,
    "losses": 7,
    "ties": 2,
    "points": 8,
    "goalsFor": 63,
    "goalsAgainst": 69,
    "logoColor": "#3b82f6"
  },
  {
    "id": "t_1775579415800",
    "name": "Frozen Furries",
    "gp": 12,
    "wins": 2,
    "losses": 8,
    "ties": 2,
    "points": 6,
    "goalsFor": 40,
    "goalsAgainst": 59,
    "logoColor": "#84cc16"
  },
  {
    "id": "5",
    "name": "Team L",
    "gp": 6,
    "wins": 5,
    "losses": 0,
    "ties": 1,
    "points": 11,
    "goalsFor": 31,
    "goalsAgainst": 11,
    "logoColor": "#ec4899"
  },
  {
    "id": "6",
    "name": "86ers",
    "gp": 6,
    "wins": 0,
    "losses": 6,
    "ties": 0,
    "points": 0,
    "goalsFor": 14,
    "goalsAgainst": 43,
    "logoColor": "#f5f5dc"
  },
  {
    "id": "w_timbits",
    "name": "Les Timbits",
    "gp": 7,
    "wins": 1,
    "losses": 6,
    "ties": 0,
    "points": 2,
    "goalsFor": 24,
    "goalsAgainst": 45,
    "logoColor": "#ef4444"
  },
  {
    "id": "w_bots",
    "name": "Bots",
    "gp": 8,
    "wins": 7,
    "losses": 1,
    "ties": 0,
    "points": 14,
    "goalsFor": 53,
    "goalsAgainst": 29,
    "logoColor": "#3b82f6"
  },
  {
    "id": "w_kraken",
    "name": "Kraken Beers",
    "gp": 9,
    "wins": 2,
    "losses": 7,
    "ties": 0,
    "points": 4,
    "goalsFor": 28,
    "goalsAgainst": 49,
    "logoColor": "#111827"
  },
  {
    "id": "w_seamen",
    "name": "The Seamen",
    "gp": 10,
    "wins": 7,
    "losses": 3,
    "ties": 0,
    "points": 14,
    "goalsFor": 58,
    "goalsAgainst": 40,
    "logoColor": "#ebdcb9",
    "secondaryColor": "#15803d"
  }
];

export const SCHEDULE: Game[] = [
  {
    "id": "g_1771797304880",
    "date": "2026-05-10",
    "time": "14:00",
    "homeTeamId": "1",
    "awayTeamId": "t_1775579415800",
    "location": "Sportium",
    "status": "played",
    "homeScore": 8,
    "awayScore": 5
  },
  {
    "id": "g_1771797306185",
    "date": "2026-05-10",
    "time": "18:30",
    "homeTeamId": "2",
    "awayTeamId": "3",
    "location": "Sportium",
    "status": "played",
    "homeScore": 4,
    "awayScore": 4
  },
  {
    "id": "g_1771798564661",
    "date": "2026-05-10",
    "time": "19:30",
    "homeTeamId": "4",
    "awayTeamId": "t_1775579370484",
    "location": "Sportium",
    "status": "played",
    "homeScore": 5,
    "awayScore": 3
  },
  {
    "id": "g_1771797872922",
    "date": "2026-05-17",
    "time": "13:00",
    "homeTeamId": "2",
    "awayTeamId": "t_1775579415800",
    "location": "Sportium",
    "status": "played",
    "homeScore": 4,
    "awayScore": 4
  },
  {
    "id": "g_1771797873825",
    "date": "2026-05-17",
    "time": "18:30",
    "homeTeamId": "3",
    "awayTeamId": "4",
    "location": "Sportium",
    "status": "played",
    "homeScore": 3,
    "awayScore": 8
  },
  {
    "id": "g_1771798604938",
    "date": "2026-05-17",
    "time": "19:30",
    "homeTeamId": "1",
    "awayTeamId": "t_1775579370484",
    "location": "Sportium",
    "status": "played",
    "homeScore": 6,
    "awayScore": 5
  },
  {
    "id": "g_1771797944802",
    "date": "2026-05-24",
    "time": "15:00",
    "homeTeamId": "4",
    "awayTeamId": "3",
    "location": "Sportium",
    "status": "played",
    "homeScore": 2,
    "awayScore": 1
  },
  {
    "id": "g_1771797945252",
    "date": "2026-05-24",
    "time": "18:30",
    "homeTeamId": "t_1775579415800",
    "awayTeamId": "t_1775579370484",
    "location": "Sportium",
    "status": "played",
    "homeScore": 4,
    "awayScore": 5
  },
  {
    "id": "g_1776044151164",
    "date": "2026-05-24",
    "time": "19:30",
    "homeTeamId": "1",
    "awayTeamId": "2",
    "location": "Sportium",
    "status": "played",
    "homeScore": 1,
    "awayScore": 6
  },
  {
    "id": "g_1771797985096",
    "date": "2026-06-07",
    "time": "14:00",
    "homeTeamId": "3",
    "awayTeamId": "2",
    "location": "Sportium",
    "status": "played",
    "homeScore": 2,
    "awayScore": 4
  },
  {
    "id": "g_1771797985623",
    "date": "2026-06-07",
    "time": "18:30",
    "homeTeamId": "t_1775579415800",
    "awayTeamId": "t_1775579370484",
    "location": "Sportium",
    "status": "played",
    "homeScore": 6,
    "awayScore": 6
  },
  {
    "id": "g_1776044151738",
    "date": "2026-06-07",
    "time": "19:30",
    "homeTeamId": "4",
    "awayTeamId": "1",
    "location": "Sportium",
    "status": "played",
    "homeScore": 4,
    "awayScore": 4
  },
  {
    "id": "g_1771798031618",
    "date": "2026-06-14",
    "time": "14:00",
    "homeTeamId": "1",
    "awayTeamId": "3",
    "location": "Sportium",
    "status": "played",
    "homeScore": 2,
    "awayScore": 3
  },
  {
    "id": "g_1771798035904",
    "date": "2026-06-14",
    "time": "18:30",
    "homeTeamId": "4",
    "awayTeamId": "t_1775579415800",
    "location": "Sportium",
    "status": "played",
    "homeScore": 6,
    "awayScore": 0
  },
  {
    "id": "g_1776044152353",
    "date": "2026-06-14",
    "time": "19:30",
    "homeTeamId": "2",
    "awayTeamId": "t_1775579370484",
    "location": "Sportium",
    "status": "played",
    "homeScore": 7,
    "awayScore": 4
  },
  {
    "id": "g_20260621_1",
    "date": "2026-06-21",
    "time": "14:30",
    "homeTeamId": "t_1775579370484",
    "awayTeamId": "3",
    "location": "Sportium",
    "status": "played",
    "homeScore": 6,
    "awayScore": 9
  },
  {
    "id": "g_20260621_2",
    "date": "2026-06-21",
    "time": "18:30",
    "homeTeamId": "1",
    "awayTeamId": "t_1775579415800",
    "location": "Sportium",
    "status": "played",
    "homeScore": 2,
    "awayScore": 5
  },
  {
    "id": "g_20260621_3",
    "date": "2026-06-21",
    "time": "19:30",
    "homeTeamId": "4",
    "awayTeamId": "2",
    "location": "Sportium",
    "status": "played",
    "homeScore": 3,
    "awayScore": 1
  },
  {
    "id": "g_20260628_1",
    "date": "2026-06-28",
    "time": "13:00",
    "homeTeamId": "6",
    "awayTeamId": "t_1775579370484",
    "location": "Sportium",
    "status": "played",
    "homeScore": 4,
    "awayScore": 10
  },
  {
    "id": "g_20260628_2",
    "date": "2026-06-28",
    "time": "14:00",
    "homeTeamId": "t_1775579415800",
    "awayTeamId": "3",
    "location": "Sportium",
    "status": "played",
    "homeScore": 0,
    "awayScore": 2
  },
  {
    "id": "g_20260628_3",
    "date": "2026-06-28",
    "time": "18:30",
    "homeTeamId": "5",
    "awayTeamId": "1",
    "location": "Sportium",
    "status": "played",
    "homeScore": 6,
    "awayScore": 4
  },
  {
    "id": "g_20260628_4",
    "date": "2026-06-28",
    "time": "19:30",
    "homeTeamId": "4",
    "awayTeamId": "2",
    "location": "Sportium",
    "status": "played",
    "homeScore": 4,
    "awayScore": 4
  },
  {
    "id": "g_20260705_1",
    "date": "2026-07-05",
    "time": "13:30",
    "homeTeamId": "6",
    "awayTeamId": "5",
    "location": "Sportium",
    "status": "played",
    "homeScore": 0,
    "awayScore": 10
  },
  {
    "id": "g_20260705_2",
    "date": "2026-07-05",
    "time": "14:30",
    "homeTeamId": "3",
    "awayTeamId": "t_1775579370484",
    "location": "Sportium",
    "status": "played",
    "homeScore": 7,
    "awayScore": 5
  },
  {
    "id": "g_20260705_3",
    "date": "2026-07-05",
    "time": "18:30",
    "homeTeamId": "2",
    "awayTeamId": "t_1775579415800",
    "location": "Sportium",
    "status": "played",
    "homeScore": 4,
    "awayScore": 3
  },
  {
    "id": "g_20260705_4",
    "date": "2026-07-05",
    "time": "19:30",
    "homeTeamId": "1",
    "awayTeamId": "4",
    "location": "Sportium",
    "status": "played",
    "homeScore": 7,
    "awayScore": 4
  },
  {
    "id": "g_20260712_1",
    "date": "2026-07-12",
    "time": "13:00",
    "homeTeamId": "6",
    "awayTeamId": "t_1775579370484",
    "location": "Sportium",
    "status": "played",
    "homeScore": 3,
    "awayScore": 8
  },
  {
    "id": "g_20260712_2",
    "date": "2026-07-12",
    "time": "14:00",
    "homeTeamId": "5",
    "awayTeamId": "2",
    "location": "Sportium",
    "status": "played",
    "homeScore": 4,
    "awayScore": 2
  },
  {
    "id": "g_20260712_3",
    "date": "2026-07-12",
    "time": "18:30",
    "homeTeamId": "1",
    "awayTeamId": "3",
    "location": "Sportium",
    "status": "played",
    "homeScore": 2,
    "awayScore": 3
  },
  {
    "id": "g_20260712_4",
    "date": "2026-07-12",
    "time": "19:30",
    "homeTeamId": "t_1775579415800",
    "awayTeamId": "4",
    "location": "Sportium",
    "status": "played",
    "homeScore": 2,
    "awayScore": 8
  },
  {
    "id": "g_20260719_1",
    "date": "2026-07-19",
    "time": "13:30",
    "homeTeamId": "6",
    "awayTeamId": "t_1775579415800",
    "location": "Sportium",
    "status": "played",
    "homeScore": 2,
    "awayScore": 8
  },
  {
    "id": "g_20260719_2",
    "date": "2026-07-19",
    "time": "14:30",
    "homeTeamId": "5",
    "awayTeamId": "3",
    "location": "Sportium",
    "status": "played",
    "homeScore": 2,
    "awayScore": 1
  },
  {
    "id": "g_20260719_3",
    "date": "2026-07-19",
    "time": "18:30",
    "homeTeamId": "1",
    "awayTeamId": "2",
    "location": "Sportium",
    "status": "played",
    "homeScore": 3,
    "awayScore": 3
  },
  {
    "id": "g_20260719_4",
    "date": "2026-07-19",
    "time": "19:30",
    "homeTeamId": "t_1775579370484",
    "awayTeamId": "4",
    "location": "Sportium",
    "status": "played",
    "homeScore": 3,
    "awayScore": 7
  },
  {
    "id": "g_20260726_1",
    "date": "2026-07-26",
    "time": "13:00",
    "homeTeamId": "6",
    "awayTeamId": "1",
    "location": "Sportium",
    "status": "played",
    "homeScore": 1,
    "awayScore": 2
  },
  {
    "id": "g_20260726_2",
    "date": "2026-07-26",
    "time": "14:00",
    "homeTeamId": "3",
    "awayTeamId": "t_1775579415800",
    "location": "Sportium",
    "status": "played",
    "homeScore": 5,
    "awayScore": 1
  },
  {
    "id": "g_20260726_3",
    "date": "2026-07-26",
    "time": "18:30",
    "homeTeamId": "5",
    "awayTeamId": "4",
    "location": "Sportium",
    "status": "played",
    "homeScore": 2,
    "awayScore": 2
  },
  {
    "id": "g_20260726_4",
    "date": "2026-07-26",
    "time": "19:30",
    "homeTeamId": "t_1775579370484",
    "awayTeamId": "2",
    "location": "Sportium",
    "status": "played",
    "homeScore": 4,
    "awayScore": 4
  },
  {
    "id": "g_20260809_1",
    "date": "2026-08-09",
    "time": "13:00",
    "homeTeamId": "6",
    "awayTeamId": "4",
    "location": "Sportium",
    "status": "played",
    "homeScore": 4,
    "awayScore": 5
  },
  {
    "id": "g_20260809_2",
    "date": "2026-08-09",
    "time": "14:00",
    "homeTeamId": "3",
    "awayTeamId": "2",
    "location": "Sportium",
    "status": "played",
    "homeScore": 7,
    "awayScore": 3
  },
  {
    "id": "g_20260809_3",
    "date": "2026-08-09",
    "time": "18:30",
    "homeTeamId": "t_1775579370484",
    "awayTeamId": "1",
    "location": "Sportium",
    "status": "played",
    "homeScore": 4,
    "awayScore": 7
  },
  {
    "id": "g_20260809_4",
    "date": "2026-08-09",
    "time": "19:30",
    "homeTeamId": "5",
    "awayTeamId": "t_1775579415800",
    "location": "Sportium",
    "status": "played",
    "homeScore": 7,
    "awayScore": 2
  },
  {
    "id": "g_20260816_1",
    "date": "2026-08-16",
    "time": "13:30",
    "homeTeamId": "6",
    "awayTeamId": "1",
    "location": "Sportium",
    "status": "played",
    "isPlayoff": true,
    "playoffRoundEn": "Games 1",
    "playoffRoundFr": "Matchs 1",
    "homeScore": 1,
    "awayScore": 4
  },
  {
    "id": "g_20260816_2",
    "date": "2026-08-16",
    "time": "14:30",
    "homeTeamId": "5",
    "awayTeamId": "2",
    "location": "Sportium",
    "status": "played",
    "isPlayoff": true,
    "playoffRoundEn": "Games 1",
    "playoffRoundFr": "Matchs 1",
    "homeScore": 2,
    "awayScore": 3
  },
  {
    "id": "g_20260816_3",
    "date": "2026-08-16",
    "time": "18:30",
    "homeTeamId": "t_1775579370484",
    "awayTeamId": "t_1775579415800",
    "location": "Sportium",
    "status": "played",
    "isPlayoff": true,
    "playoffRoundEn": "Games 1",
    "playoffRoundFr": "Matchs 1",
    "homeScore": 3,
    "awayScore": 5
  },
  {
    "id": "g_20260816_4",
    "date": "2026-08-16",
    "time": "19:30",
    "homeTeamId": "4",
    "awayTeamId": "3",
    "location": "Sportium",
    "status": "played",
    "isPlayoff": true,
    "playoffRoundEn": "Games 1",
    "playoffRoundFr": "Matchs 1",
    "homeScore": 6,
    "awayScore": 0
  },
  {
    "id": "g_20260823_1",
    "date": "2026-08-23",
    "time": "15:00",
    "homeTeamId": "6",
    "awayTeamId": "2",
    "location": "Sportium",
    "status": "played",
    "isPlayoff": true,
    "playoffRoundEn": "Games 2",
    "playoffRoundFr": "Matchs 2",
    "homeScore": 0,
    "awayScore": 7
  },
  {
    "id": "g_20260823_2",
    "date": "2026-08-23",
    "time": "18:00",
    "homeTeamId": "t_1775579415800",
    "awayTeamId": "3",
    "location": "Sportium",
    "status": "played",
    "isPlayoff": true,
    "playoffRoundEn": "Games 2",
    "playoffRoundFr": "Matchs 2",
    "homeScore": 3,
    "awayScore": 4
  },
  {
    "id": "g_20260823_3",
    "date": "2026-08-23",
    "time": "19:00",
    "homeTeamId": "4",
    "awayTeamId": "t_1775579370484",
    "location": "Sportium",
    "status": "played",
    "isPlayoff": true,
    "playoffRoundEn": "Games 2",
    "playoffRoundFr": "Matchs 2",
    "homeScore": 10,
    "awayScore": 1
  },
  {
    "id": "g_20260823_4",
    "date": "2026-08-23",
    "time": "20:00",
    "homeTeamId": "1",
    "awayTeamId": "5",
    "location": "Sportium",
    "status": "played",
    "isPlayoff": true,
    "playoffRoundEn": "Games 2",
    "playoffRoundFr": "Matchs 2",
    "homeScore": 7,
    "awayScore": 2
  },
  {
    "id": "g_20260830_1",
    "date": "2026-08-30",
    "time": "15:00",
    "homeTeamId": "6",
    "awayTeamId": "5",
    "location": "Sportium",
    "status": "played",
    "isPlayoff": true,
    "playoffRoundEn": "Games 3",
    "playoffRoundFr": "Matchs 3",
    "homeScore": 9,
    "awayScore": 5
  },
  {
    "id": "g_20260830_2",
    "date": "2026-08-30",
    "time": "16:00",
    "homeTeamId": "3",
    "awayTeamId": "t_1775579370484",
    "location": "Sportium",
    "status": "played",
    "isPlayoff": true,
    "playoffRoundEn": "Games 3",
    "playoffRoundFr": "Matchs 3",
    "homeScore": 4,
    "awayScore": 4
  },
  {
    "id": "g_20260830_3",
    "date": "2026-08-30",
    "time": "17:00",
    "homeTeamId": "2",
    "awayTeamId": "1",
    "location": "Sportium",
    "status": "played",
    "isPlayoff": true,
    "playoffRoundEn": "Games 3",
    "playoffRoundFr": "Matchs 3",
    "homeScore": 2,
    "awayScore": 6
  },
  {
    "id": "g_20260830_4",
    "date": "2026-08-30",
    "time": "18:00",
    "homeTeamId": "4",
    "awayTeamId": "t_1775579415800",
    "location": "Sportium",
    "status": "played",
    "isPlayoff": true,
    "playoffRoundEn": "Games 3",
    "playoffRoundFr": "Matchs 3",
    "homeScore": 1,
    "awayScore": 0
  },
  {
    "id": "g_20260906_1",
    "date": "2026-09-06",
    "time": "16:00",
    "homeTeamId": "1",
    "awayTeamId": "3",
    "location": "Sportium",
    "status": "played",
    "isPlayoff": true,
    "playoffRoundEn": "Semi finals",
    "playoffRoundFr": "Demi-finales",
    "homeScore": 1,
    "awayScore": 4
  },
  {
    "id": "g_20260906_2",
    "date": "2026-09-06",
    "time": "17:00",
    "homeTeamId": "4",
    "awayTeamId": "2",
    "location": "Sportium",
    "status": "played",
    "isPlayoff": true,
    "playoffRoundEn": "Semi finals",
    "playoffRoundFr": "Demi-finales",
    "homeScore": 3,
    "awayScore": 2
  },
  {
    "id": "g_20260906_3",
    "date": "2026-09-06",
    "time": "18:00",
    "homeTeamId": "4",
    "awayTeamId": "3",
    "location": "Sportium",
    "status": "played",
    "isPlayoff": true,
    "playoffRoundEn": "Finals",
    "playoffRoundFr": "Finale",
    "homeScore": 2,
    "awayScore": 8
  },
  {
    "id": "g_w_1",
    "date": "2026-09-07",
    "time": "22:00",
    "homeTeamId": "w_kraken",
    "awayTeamId": "w_timbits",
    "location": "Centre Sportif Delson",
    "status": "played",
    "homeScore": 4,
    "awayScore": 3
  },
  {
    "id": "g_w_2",
    "date": "2026-09-08",
    "time": "21:30",
    "homeTeamId": "w_seamen",
    "awayTeamId": "w_bots",
    "location": "Centre Sportif Delson",
    "status": "played",
    "homeScore": 3,
    "awayScore": 8
  },
  {
    "id": "g_w_3",
    "date": "2026-09-14",
    "time": "22:00",
    "homeTeamId": "w_timbits",
    "awayTeamId": "w_bots",
    "location": "Centre Sportif Delson",
    "status": "played",
    "homeScore": 3,
    "awayScore": 8
  },
  {
    "id": "g_w_4",
    "date": "2026-09-15",
    "time": "21:30",
    "homeTeamId": "w_seamen",
    "awayTeamId": "w_kraken",
    "location": "Centre Sportif Delson",
    "status": "played",
    "homeScore": 5,
    "awayScore": 2
  },
  {
    "id": "g_w_5",
    "date": "2026-09-21",
    "time": "22:00",
    "homeTeamId": "w_bots",
    "awayTeamId": "w_kraken",
    "location": "Centre Sportif Delson",
    "status": "played",
    "homeScore": 6,
    "awayScore": 1
  },
  {
    "id": "g_w_6",
    "date": "2026-09-22",
    "time": "21:30",
    "homeTeamId": "w_seamen",
    "awayTeamId": "w_timbits",
    "location": "Centre Sportif Delson",
    "status": "played",
    "homeScore": 7,
    "awayScore": 1
  },
  {
    "id": "g_w_8",
    "date": "2026-09-29",
    "time": "21:30",
    "homeTeamId": "w_seamen",
    "awayTeamId": "w_bots",
    "location": "Centre Sportif Delson",
    "status": "played",
    "homeScore": 6,
    "awayScore": 5,
    "ending": "so",
    "isShootout": true
  },
  {
    "id": "g_w_9",
    "date": "2026-10-05",
    "time": "22:00",
    "homeTeamId": "w_timbits",
    "awayTeamId": "w_bots",
    "location": "Centre Sportif Delson",
    "status": "played",
    "homeScore": 7,
    "awayScore": 5
  },
  {
    "id": "g_w_10",
    "date": "2026-10-06",
    "time": "21:30",
    "homeTeamId": "w_seamen",
    "awayTeamId": "w_kraken",
    "location": "Centre Sportif Delson",
    "status": "played",
    "homeScore": 4,
    "awayScore": 1
  },
  {
    "id": "g_w_7",
    "date": "2026-10-07",
    "time": "22:00",
    "homeTeamId": "w_kraken",
    "awayTeamId": "w_timbits",
    "location": "Centre Sportif Delson",
    "status": "played",
    "homeScore": 9,
    "awayScore": 2
  },
  {
    "id": "g_w_11",
    "date": "2026-10-12",
    "time": "22:30",
    "homeTeamId": "w_bots",
    "awayTeamId": "w_kraken",
    "location": "Centre Sportif Delson",
    "status": "played",
    "homeScore": 7,
    "awayScore": 4
  },
  {
    "id": "g_w_12",
    "date": "2026-10-13",
    "time": "22:00",
    "homeTeamId": "w_seamen",
    "awayTeamId": "w_timbits",
    "location": "Centre Sportif Delson",
    "status": "played",
    "homeScore": 6,
    "awayScore": 2
  },
  {
    "id": "g_w_13",
    "date": "2026-10-19",
    "time": "22:00",
    "homeTeamId": "w_kraken",
    "awayTeamId": "w_timbits",
    "location": "Centre Sportif Delson",
    "status": "played",
    "homeScore": 3,
    "awayScore": 9
  },
  {
    "id": "g_w_14",
    "date": "2026-10-20",
    "time": "21:30",
    "homeTeamId": "w_seamen",
    "awayTeamId": "w_bots",
    "location": "Centre Sportif Delson",
    "status": "played",
    "homeScore": 7,
    "awayScore": 4
  },
  {
    "id": "g_w_15",
    "date": "2026-10-26",
    "time": "22:00",
    "homeTeamId": "w_timbits",
    "awayTeamId": "w_bots",
    "location": "Centre Sportif Delson",
    "status": "played",
    "homeScore": 3,
    "awayScore": 4,
    "isOvertime": true,
    "ending": "ot"
  },
  {
    "id": "g_w_16",
    "date": "2026-10-27",
    "time": "21:30",
    "homeTeamId": "w_seamen",
    "awayTeamId": "w_kraken",
    "location": "Centre Sportif Delson",
    "status": "played",
    "homeScore": 7,
    "awayScore": 2
  },
  {
    "id": "g_w_17",
    "date": "2026-11-03",
    "time": "22:00",
    "homeTeamId": "w_bots",
    "awayTeamId": "w_kraken",
    "location": "Centre Sportif Delson",
    "status": "played",
    "homeScore": 5,
    "awayScore": 2
  },
  {
    "id": "g_w_18",
    "date": "2026-11-03",
    "time": "21:30",
    "homeTeamId": "w_seamen",
    "awayTeamId": "w_timbits",
    "location": "Centre Sportif Delson",
    "status": "played",
    "homeScore": 6,
    "awayScore": 2
  },
  {
    "id": "g_w_19",
    "date": "2026-11-09",
    "time": "22:00",
    "homeTeamId": "w_kraken",
    "awayTeamId": "w_timbits",
    "location": "Centre Sportif Delson",
    "status": "played",
    "homeScore": 6,
    "awayScore": 8
  },
  {
    "id": "g_w_20",
    "date": "2026-11-10",
    "time": "21:30",
    "homeTeamId": "w_seamen",
    "awayTeamId": "w_bots",
    "location": "Centre Sportif Delson",
    "status": "played",
    "homeScore": 6,
    "awayScore": 7
  },
  {
    "id": "g_w_21",
    "date": "2026-11-16",
    "time": "22:00",
    "homeTeamId": "w_timbits",
    "awayTeamId": "w_bots",
    "location": "Centre Sportif Delson",
    "status": "played",
    "homeScore": 3,
    "awayScore": 1
  },
  {
    "id": "g_w_23",
    "date": "2026-11-23",
    "time": "22:00",
    "homeTeamId": "w_bots",
    "awayTeamId": "w_kraken",
    "location": "Centre Sportif Delson",
    "status": "played",
    "homeScore": 7,
    "awayScore": 2
  },
  {
    "id": "g_w_24",
    "date": "2026-11-24",
    "time": "21:30",
    "homeTeamId": "w_seamen",
    "awayTeamId": "w_timbits",
    "location": "Centre Sportif Delson",
    "status": "played",
    "homeScore": 8,
    "awayScore": 3
  },
  {
    "id": "g_w_22",
    "date": "2026-11-25",
    "time": "22:00",
    "homeTeamId": "w_seamen",
    "awayTeamId": "w_kraken",
    "location": "Centre Sportif Delson",
    "status": "played",
    "homeScore": 4,
    "awayScore": 3
  },
  {
    "id": "g_w_25",
    "date": "2026-11-30",
    "time": "22:00",
    "homeTeamId": "w_kraken",
    "awayTeamId": "w_timbits",
    "location": "Centre Sportif Delson",
    "status": "played",
    "homeScore": 3,
    "awayScore": 8
  },
  {
    "id": "g_w_26",
    "date": "2026-12-01",
    "time": "21:30",
    "homeTeamId": "w_seamen",
    "awayTeamId": "w_bots",
    "location": "Centre Sportif Delson",
    "status": "played",
    "homeScore": 5,
    "awayScore": 4,
    "isOvertime": true,
    "ending": "ot"
  },
  {
    "id": "g_w_27",
    "date": "2026-12-07",
    "time": "22:00",
    "homeTeamId": "w_timbits",
    "awayTeamId": "w_bots",
    "location": "Centre Sportif Delson",
    "status": "played",
    "homeScore": 5,
    "awayScore": 9
  },
  {
    "id": "g_w_28",
    "date": "2026-12-08",
    "time": "21:30",
    "homeTeamId": "w_seamen",
    "awayTeamId": "w_kraken",
    "location": "Centre Sportif Delson",
    "status": "played",
    "homeScore": 4,
    "awayScore": 3,
    "isOvertime": true,
    "ending": "ot"
  },
  {
    "id": "g_w_29",
    "date": "2026-12-14",
    "time": "22:00",
    "homeTeamId": "w_bots",
    "awayTeamId": "w_kraken",
    "location": "Centre Sportif Delson",
    "status": "played",
    "homeScore": 6,
    "awayScore": 3
  },
  {
    "id": "g_w_30",
    "date": "2026-12-15",
    "time": "21:30",
    "homeTeamId": "w_seamen",
    "awayTeamId": "w_timbits",
    "location": "Centre Sportif Delson",
    "status": "played",
    "homeScore": 7,
    "awayScore": 3
  },
  {
    "id": "g_w_31",
    "date": "2026-12-21",
    "time": "22:00",
    "homeTeamId": "w_kraken",
    "awayTeamId": "w_timbits",
    "location": "Centre Sportif Delson",
    "status": "played",
    "homeScore": 5,
    "awayScore": 3
  },
  {
    "id": "g_w_32",
    "date": "2026-12-22",
    "time": "21:30",
    "homeTeamId": "w_seamen",
    "awayTeamId": "w_bots",
    "location": "Centre Sportif Delson",
    "status": "played",
    "homeScore": 4,
    "awayScore": 7
  },
  {
    "id": "g_w_35",
    "date": "2027-01-04",
    "time": "22:00",
    "homeTeamId": "w_bots",
    "awayTeamId": "w_kraken",
    "location": "Centre Sportif Delson",
    "status": "scheduled"
  },
  {
    "id": "g_w_36",
    "date": "2027-01-05",
    "time": "21:30",
    "homeTeamId": "w_seamen",
    "awayTeamId": "w_timbits",
    "location": "Centre Sportif Delson",
    "status": "scheduled"
  },
  {
    "id": "g_w_37",
    "date": "2027-01-11",
    "time": "22:00",
    "homeTeamId": "w_kraken",
    "awayTeamId": "w_timbits",
    "location": "Centre Sportif Delson",
    "status": "scheduled"
  },
  {
    "id": "g_w_38",
    "date": "2027-01-12",
    "time": "21:30",
    "homeTeamId": "w_seamen",
    "awayTeamId": "w_bots",
    "location": "Centre Sportif Delson",
    "status": "scheduled"
  },
  {
    "id": "g_w_39",
    "date": "2027-01-18",
    "time": "22:00",
    "homeTeamId": "w_timbits",
    "awayTeamId": "w_bots",
    "location": "Centre Sportif Delson",
    "status": "scheduled"
  },
  {
    "id": "g_w_40",
    "date": "2027-01-19",
    "time": "21:30",
    "homeTeamId": "w_seamen",
    "awayTeamId": "w_kraken",
    "location": "Centre Sportif Delson",
    "status": "scheduled"
  },
  {
    "id": "g_w_41",
    "date": "2027-01-25",
    "time": "22:00",
    "homeTeamId": "w_bots",
    "awayTeamId": "w_kraken",
    "location": "Centre Sportif Delson",
    "status": "scheduled"
  },
  {
    "id": "g_w_42",
    "date": "2027-01-26",
    "time": "21:30",
    "homeTeamId": "w_seamen",
    "awayTeamId": "w_timbits",
    "location": "Centre Sportif Delson",
    "status": "scheduled"
  }
];

export const ALL_PLAYERS: PlayerStats[] = [
  {
    "id": "p_alexandre_beaudry_178001",
    "name": "Alexandre Beaudry",
    "teamId": "6",
    "gp": 5,
    "goals": 3,
    "assists": 1,
    "points": 4,
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_kraken"
      ]
    }
  },
  {
    "id": "p_alexandre_stefanson_178002",
    "name": "Alexandre Stefanson",
    "teamId": "6",
    "gp": 5,
    "goals": 0,
    "assists": 2,
    "points": 2
  },
  {
    "id": "p_vincent_belanger_178003",
    "name": "Vincent Bélanger",
    "teamId": "6",
    "gp": 6,
    "goals": 0,
    "assists": 2,
    "points": 2
  },
  {
    "id": "p_nicholas_giacalone_178004",
    "name": "Nicholas Giacalone",
    "teamId": "6",
    "gp": 4,
    "goals": 0,
    "assists": 0,
    "points": 0,
    "seasonTeamIds": {
      "winter_2026_2027": "w_kraken"
    }
  },
  {
    "id": "p_maverick_bergeron_178005",
    "name": "Maverick Bergeron",
    "teamId": "6",
    "gp": 4,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_william_doyle_178006",
    "name": "William Doyle",
    "teamId": "6",
    "gp": 5,
    "goals": 1,
    "assists": 0,
    "points": 1
  },
  {
    "id": "p_sydina_gaye_178007",
    "name": "Sydina Gaye",
    "teamId": "6",
    "gp": 5,
    "goals": 0,
    "assists": 1,
    "points": 1
  },
  {
    "id": "p_william_bilodeau_178008",
    "name": "William Bilodeau",
    "teamId": "6",
    "gp": 5,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p1",
    "name": "Alessandro Primiani",
    "teamId": "1",
    "gp": 13,
    "goals": 5,
    "assists": 12,
    "points": 17,
    "secondaryTeamIds": [
      "t_1775579415800"
    ],
    "seasonTeamIds": {
      "winter_2026_2027": "w_bots"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_timbits",
        "w_kraken"
      ]
    }
  },
  {
    "id": "p_1775579858742",
    "name": "Alexandre Boisjoly",
    "teamId": "t_1775579370484",
    "gp": 10,
    "goals": 6,
    "assists": 10,
    "points": 16
  },
  {
    "id": "p_1767082325178",
    "name": "Alexandre Marchand",
    "teamId": "2",
    "gp": 8,
    "goals": 3,
    "assists": 6,
    "points": 9,
    "photoUrl": "/assets/aistudio/IMG_9383_108190e6.jpeg"
  },
  {
    "id": "p_alexandre_marquis_177914",
    "name": "Alexandre Marquis",
    "teamId": "sub",
    "secondaryTeamIds": [
      "4"
    ],
    "gp": 2,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_1775591101444",
    "name": "Alexei Larose",
    "teamId": "t_1775579415800",
    "gp": 5,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_1771962869757",
    "name": "Alexis Belleau",
    "teamId": "2",
    "gp": 11,
    "goals": 7,
    "assists": 12,
    "points": 19
  },
  {
    "id": "p_1773774313607",
    "name": "Alexis De Almeida",
    "teamId": "4",
    "gp": 7,
    "goals": 6,
    "assists": 7,
    "points": 13
  },
  {
    "id": "p_1773774485424",
    "name": "Alexis Janvier-Jetté",
    "teamId": "4",
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_timbits",
        "w_bots"
      ]
    },
    "gp": 11,
    "goals": 6,
    "assists": 5,
    "points": 11
  },
  {
    "id": "p_1772917065337",
    "name": "Alexis Levesque",
    "teamId": "3",
    "gp": 11,
    "goals": 3,
    "assists": 8,
    "points": 11
  },
  {
    "id": "p_1773774486160",
    "name": "Alexis Poirier",
    "teamId": "4",
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_timbits"
      ]
    },
    "gp": 8,
    "goals": 2,
    "assists": 4,
    "points": 6
  },
  {
    "id": "p_1771962942416",
    "name": "Antoine Roy",
    "teamId": "2",
    "gp": 12,
    "goals": 2,
    "assists": 3,
    "points": 5
  },
  {
    "id": "p_1767082324693",
    "name": "Arnaud Gamelin",
    "teamId": "1",
    "gp": 8,
    "goals": 4,
    "assists": 8,
    "points": 12
  },
  {
    "id": "p_1775591152854",
    "name": "Caleb Laurie",
    "teamId": "t_1775579415800",
    "gp": 10,
    "goals": 9,
    "assists": 2,
    "points": 11
  },
  {
    "id": "p_1775582149892",
    "name": "Cédric Auger",
    "teamId": "t_1775579370484",
    "gp": 10,
    "goals": 4,
    "assists": 1,
    "points": 5,
    "seasonTeamIds": {
      "winter_2026_2027": "w_bots"
    }
  },
  {
    "id": "p_christopher_hebert",
    "name": "Christopher Hebert",
    "teamId": "sub",
    "secondaryTeamIds": [
      "t_1775579370484"
    ],
    "gp": 2,
    "goals": 0,
    "assists": 2,
    "points": 2
  },
  {
    "id": "p_1773774610888",
    "name": "Danick Aubert-Larose",
    "teamId": "4",
    "gp": 2,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_1772917091771",
    "name": "Danick Boissonneault",
    "teamId": "3",
    "gp": 6,
    "goals": 2,
    "assists": 1,
    "points": 3
  },
  {
    "id": "p_1775591028719",
    "name": "Dylan Caplan-Boutet",
    "teamId": "t_1775579415800",
    "gp": 7,
    "goals": 2,
    "assists": 3,
    "points": 5
  },
  {
    "id": "p_1772917089971",
    "name": "Eric Brunelle",
    "teamId": "3",
    "gp": 11,
    "goals": 7,
    "assists": 6,
    "points": 13
  },
  {
    "id": "p_1773774487631",
    "name": "Ethan Lebeau",
    "teamId": "4",
    "gp": 11,
    "goals": 7,
    "assists": 3,
    "points": 10
  },
  {
    "id": "p_1771962944635",
    "name": "Félix Belleau",
    "teamId": "2",
    "gp": 13,
    "goals": 2,
    "assists": 9,
    "points": 11
  },
  {
    "id": "p_1771962890109",
    "name": "Félix Dupuis",
    "teamId": "2",
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_timbits"
      ]
    },
    "gp": 9,
    "goals": 6,
    "assists": 1,
    "points": 7
  },
  {
    "id": "p_1772917094310",
    "name": "Félix Girard",
    "teamId": "3",
    "gp": 12,
    "goals": 8,
    "assists": 4,
    "points": 12
  },
  {
    "id": "p_1772917205487",
    "name": "Frederic Brodeur",
    "teamId": "3",
    "gp": 9,
    "goals": 6,
    "assists": 3,
    "points": 9
  },
  {
    "id": "p_1767082310061",
    "name": "Gabriel Savard",
    "teamId": "1",
    "gp": 12,
    "goals": 2,
    "assists": 9,
    "points": 11,
    "seasonTeamIds": {
      "winter_2026_2027": "w_bots"
    }
  },
  {
    "id": "p_1775591027631",
    "name": "Isaac Huberman",
    "teamId": "t_1775579415800",
    "gp": 10,
    "goals": 8,
    "assists": 2,
    "points": 10
  },
  {
    "id": "p_1775579857302",
    "seasonTeamIds": {
      "winter_2026_2027": "w_bots"
    },
    "name": "Jacob Riel",
    "teamId": "5",
    "secondaryTeamIds": [
      "t_1775579370484"
    ],
    "gp": 17,
    "goals": 23,
    "assists": 17,
    "points": 40
  },
  {
    "id": "p_jaden_stevens",
    "name": "Jaden Stevens",
    "teamId": "sub",
    "secondaryTeamIds": [
      "t_1775579415800"
    ],
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_1775591027128",
    "name": "Jake Thompson",
    "teamId": "t_1775579415800",
    "gp": 8,
    "goals": 3,
    "assists": 6,
    "points": 9
  },
  {
    "id": "p_1767082286306",
    "name": "Jérémy Dumont",
    "teamId": "1",
    "gp": 8,
    "goals": 7,
    "assists": 3,
    "points": 10
  },
  {
    "id": "p_1772917089084",
    "name": "Justin Gerin lajoie",
    "teamId": "3",
    "gp": 12,
    "goals": 6,
    "assists": 2,
    "points": 8
  },
  {
    "id": "p_1771962941457",
    "seasonTeamIds": {
      "winter_2026_2027": "w_timbits"
    },
    "name": "Kevin Croteau",
    "teamId": "2",
    "gp": 12,
    "goals": 1,
    "assists": 9,
    "points": 10,
    "secondaryTeamIds": [
      "t_1775579370484"
    ]
  },
  {
    "id": "p_kyle_noseworthy",
    "name": "Kyle Noseworthy",
    "teamId": "sub",
    "secondaryTeamIds": [
      "t_1775579415800"
    ],
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_1775591141404",
    "name": "Liam Chysyk",
    "teamId": "t_1775579415800",
    "gp": 10,
    "goals": 6,
    "assists": 7,
    "points": 13
  },
  {
    "id": "p_1771962876661",
    "name": "Liam Notebeart",
    "teamId": "2",
    "gp": 12,
    "goals": 7,
    "assists": 6,
    "points": 13,
    "secondaryTeamIds": [
      "t_1775579370484"
    ]
  },
  {
    "id": "p_1773774484701",
    "name": "Loik Lemieux-Roy",
    "teamId": "4",
    "secondaryTeamIds": [
      "6"
    ],
    "gp": 15,
    "goals": 6,
    "assists": 14,
    "points": 20
  },
  {
    "id": "p3",
    "name": "Lucas Molinaro",
    "teamId": "1",
    "secondaryTeamIds": [
      "6"
    ],
    "gp": 15,
    "goals": 4,
    "assists": 8,
    "points": 12,
    "seasonTeamIds": {
      "winter_2026_2027": "w_bots"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_kraken",
        "w_seamen"
      ]
    }
  },
  {
    "id": "p_1775591029324",
    "name": "Mackenzie Newman",
    "teamId": "t_1775579415800",
    "gp": 9,
    "goals": 1,
    "assists": 3,
    "points": 4
  },
  {
    "id": "p_1773774488345",
    "name": "Maël Godbout",
    "teamId": "4",
    "gp": 11,
    "goals": 8,
    "assists": 8,
    "points": 16,
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_timbits"
      ]
    }
  },
  {
    "id": "p_1775579856558",
    "name": "Malix Garceau",
    "teamId": "t_1775579370484",
    "gp": 12,
    "goals": 5,
    "assists": 8,
    "points": 13,
    "secondaryTeamIds": [
      "2"
    ]
  },
  {
    "id": "p_1775162084185",
    "name": "Marc Poirier",
    "teamId": "2",
    "gp": 7,
    "goals": 2,
    "assists": 4,
    "points": 6
  },
  {
    "id": "p_1773774483853",
    "name": "Marc-Antoine Gamelin",
    "teamId": "4",
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_bots"
      ]
    },
    "gp": 12,
    "goals": 9,
    "assists": 13,
    "points": 22
  },
  {
    "id": "p_1772917090874",
    "name": "Mathis Aubin",
    "teamId": "3",
    "gp": 11,
    "goals": 1,
    "assists": 4,
    "points": 5
  },
  {
    "id": "p_1775580097968",
    "name": "Mathis Lecourtois",
    "teamId": "t_1775579370484",
    "gp": 10,
    "goals": 2,
    "assists": 9,
    "points": 11,
    "seasonTeamIds": {
      "winter_2026_2027": "w_bots"
    }
  },
  {
    "id": "p_1775579857978",
    "name": "Mathis Pelletier",
    "teamId": "t_1775579370484",
    "gp": 11,
    "goals": 4,
    "assists": 5,
    "points": 9
  },
  {
    "id": "p_1772917092637",
    "name": "Mathis Sylvain",
    "teamId": "3",
    "gp": 8,
    "goals": 0,
    "assists": 3,
    "points": 3
  },
  {
    "id": "p_1775579861062",
    "name": "Maxim Garceau",
    "teamId": "t_1775579370484",
    "gp": 9,
    "goals": 2,
    "assists": 2,
    "points": 4
  },
  {
    "id": "p_1773774486881",
    "name": "Maxime Gagné",
    "teamId": "4",
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_timbits"
      ]
    },
    "gp": 10,
    "goals": 4,
    "assists": 8,
    "points": 12
  },
  {
    "id": "p4",
    "name": "Michael-Joseph Primiani",
    "teamId": "1",
    "gp": 6,
    "goals": 2,
    "assists": 3,
    "points": 5,
    "seasonTeamIds": {
      "winter_2026_2027": "w_bots"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_kraken"
      ]
    }
  },
  {
    "id": "p_1771962945887",
    "name": "Micky Dunberry",
    "teamId": "2",
    "secondaryTeamIds": [
      "1"
    ],
    "gp": 9,
    "goals": 11,
    "assists": 8,
    "points": 19
  },
  {
    "id": "p_1775591101053",
    "name": "Nathan Godin",
    "teamId": "t_1775579415800",
    "gp": 9,
    "goals": 1,
    "assists": 2,
    "points": 3
  },
  {
    "id": "p_olivier_bellerose",
    "name": "Olivier Bellerose",
    "teamId": "sub",
    "secondaryTeamIds": [
      "t_1775579415800"
    ],
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_1767082302464",
    "name": "Olivier St-Cyr",
    "teamId": "1",
    "gp": 8,
    "goals": 2,
    "assists": 2,
    "points": 4,
    "seasonTeamIds": {
      "winter_2026_2027": "w_bots"
    }
  },
  {
    "id": "p_1775579861768",
    "name": "Samuel Jette",
    "teamId": "t_1775579370484",
    "gp": 4,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_1772917093420",
    "name": "Simon Fleury",
    "teamId": "3",
    "gp": 11,
    "goals": 2,
    "assists": 3,
    "points": 5
  },
  {
    "id": "p_1771962943297",
    "name": "Simon Roy",
    "teamId": "2",
    "gp": 9,
    "goals": 0,
    "assists": 1,
    "points": 1
  },
  {
    "id": "p_1775579860292",
    "name": "Thierry Charbonneau",
    "teamId": "t_1775579370484",
    "gp": 12,
    "goals": 6,
    "assists": 14,
    "points": 20
  },
  {
    "id": "p_1772917204934",
    "name": "Thomas Asselin",
    "teamId": "3",
    "gp": 9,
    "goals": 3,
    "assists": 0,
    "points": 3
  },
  {
    "id": "p_1775591101854",
    "name": "Thomas Sousa Moniz",
    "teamId": "t_1775579415800",
    "gp": 6,
    "goals": 2,
    "assists": 2,
    "points": 4
  },
  {
    "id": "p2",
    "name": "Todd Mumford",
    "teamId": "1",
    "gp": 10,
    "goals": 2,
    "assists": 3,
    "points": 5,
    "secondaryTeamIds": [
      "t_1775579415800"
    ],
    "seasonTeamIds": {
      "winter_2026_2027": "w_bots"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_kraken"
      ]
    }
  },
  {
    "id": "p_1773774610374",
    "name": "Vincent Daraiche",
    "teamId": "4",
    "secondaryTeamIds": [
      "t_1775579415800",
      "6"
    ],
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_timbits"
      ]
    },
    "gp": 13,
    "goals": 1,
    "assists": 4,
    "points": 5
  },
  {
    "id": "p_1775579859505",
    "name": "Vincent Gagnon",
    "teamId": "t_1775579370484",
    "gp": 11,
    "goals": 9,
    "assists": 5,
    "points": 14
  },
  {
    "id": "p_1772917204341",
    "name": "Vincent Legros",
    "teamId": "3",
    "gp": 9,
    "goals": 4,
    "assists": 6,
    "points": 10
  },
  {
    "id": "p_1773774609841",
    "name": "William Gauthier",
    "teamId": "4",
    "secondaryTeamIds": [
      "6",
      "t_1775579415800"
    ],
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_bots"
      ]
    },
    "gp": 12,
    "goals": 4,
    "assists": 7,
    "points": 11
  },
  {
    "id": "p_1775591028160",
    "name": "William Taylor",
    "teamId": "t_1775579415800",
    "gp": 8,
    "goals": 1,
    "assists": 0,
    "points": 1
  },
  {
    "id": "p_1767082323831",
    "name": "Jérémy Quenneville",
    "teamId": "1",
    "gp": 8,
    "goals": 10,
    "assists": 4,
    "points": 14,
    "seasonTeamIds": {
      "winter_2026_2027": "w_timbits"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_bots"
      ]
    }
  },
  {
    "id": "p_1767082317648",
    "name": "Zachary Hébert",
    "teamId": "1",
    "gp": 10,
    "goals": 5,
    "assists": 3,
    "points": 8,
    "seasonTeamIds": {
      "winter_2026_2027": "w_bots"
    }
  },
  {
    "id": "p_1773774489039",
    "name": "Zachary Marchand",
    "teamId": "4",
    "gp": 10,
    "goals": 2,
    "assists": 0,
    "points": 2
  },
  {
    "id": "p_1778425131558",
    "name": "Ryan Turcotte",
    "teamId": "sub",
    "secondaryTeamIds": [
      "1"
    ],
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_bots",
        "w_kraken"
      ]
    },
    "gp": 2,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_1778425132617",
    "name": "Anthony Roy",
    "teamId": "sub",
    "secondaryTeamIds": [
      "1"
    ],
    "gp": 1,
    "goals": 2,
    "assists": 1,
    "points": 3
  },
  {
    "id": "p_1778425149518",
    "name": "Nathan Riendeau",
    "teamId": "sub",
    "secondaryTeamIds": [
      "1"
    ],
    "gp": 2,
    "goals": 1,
    "assists": 5,
    "points": 6
  },
  {
    "id": "p_1778475164469",
    "name": "Aiden Kirkwood",
    "teamId": "sub",
    "secondaryTeamIds": [
      "t_1775579415800"
    ],
    "gp": 2,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_1778475181683",
    "name": "Félix Gamache",
    "teamId": "w_timbits",
    "secondaryTeamIds": [],
    "gp": 2,
    "goals": 0,
    "assists": 0,
    "points": 0,
    "seasonTeamIds": {
      "winter_2026_2027": "w_timbits"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": []
    }
  },
  {
    "id": "p_1778475185005",
    "name": "Theo Lemieux",
    "teamId": "sub",
    "secondaryTeamIds": [
      "2"
    ],
    "gp": 2,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_1778475186778",
    "name": "Bryan Zhechev",
    "teamId": "sub",
    "secondaryTeamIds": [
      "3"
    ],
    "gp": 2,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_1778475187253",
    "name": "Emile Hovington",
    "teamId": "sub",
    "secondaryTeamIds": [
      "3"
    ],
    "gp": 6,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_1778475248942",
    "name": "Vincent Brunet",
    "teamId": "sub",
    "secondaryTeamIds": [
      "4"
    ],
    "gp": 5,
    "goals": 4,
    "assists": 3,
    "points": 7
  },
  {
    "id": "p_1778475249644",
    "name": "Alec Isabelle",
    "teamId": "sub",
    "secondaryTeamIds": [
      "4"
    ],
    "gp": 2,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_1779046254383",
    "name": "Logan Anderson",
    "teamId": "sub",
    "secondaryTeamIds": [
      "t_1775579415800"
    ],
    "gp": 4,
    "goals": 1,
    "assists": 0,
    "points": 1
  },
  {
    "id": "p_1779046255069",
    "name": "Alexis Beaulieu",
    "teamId": "sub",
    "secondaryTeamIds": [
      "t_1775579415800"
    ],
    "gp": 2,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_1779046291797",
    "name": "Éric Legaré",
    "teamId": "sub",
    "secondaryTeamIds": [
      "2"
    ],
    "gp": 4,
    "goals": 3,
    "assists": 3,
    "points": 6
  },
  {
    "id": "p_xavier_normand_178001",
    "name": "Xavier Normand",
    "teamId": "sub",
    "secondaryTeamIds": [
      "2"
    ],
    "gp": 1,
    "goals": 0,
    "assists": 1,
    "points": 1
  },
  {
    "id": "p_1779046292592",
    "name": "Alexis Boulerice",
    "teamId": "sub",
    "secondaryTeamIds": [
      "2"
    ],
    "gp": 2,
    "goals": 0,
    "assists": 1,
    "points": 1
  },
  {
    "id": "p_1779046293465",
    "name": "Marc-Olivier Côté",
    "teamId": "sub",
    "secondaryTeamIds": [
      "2"
    ],
    "gp": 2,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_1779144310000",
    "name": "Philippe Labrie",
    "teamId": "sub",
    "secondaryTeamIds": [
      "4"
    ],
    "gp": 1,
    "goals": 0,
    "assists": 1,
    "points": 1
  },
  {
    "id": "p_1779144311000",
    "name": "Andrew Taylor",
    "teamId": "sub",
    "secondaryTeamIds": [
      "1"
    ],
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_1779144312000",
    "name": "Justin Vaillant",
    "teamId": "sub",
    "secondaryTeamIds": [
      "1"
    ],
    "gp": 1,
    "goals": 0,
    "assists": 1,
    "points": 1
  },
  {
    "id": "p_1779144313000",
    "name": "Justin Grenier",
    "teamId": "sub",
    "secondaryTeamIds": [
      "1"
    ],
    "gp": 2,
    "goals": 0,
    "assists": 3,
    "points": 3
  },
  {
    "id": "p_vincent_boulerice",
    "name": "Vincent Boulerice",
    "teamId": "sub",
    "secondaryTeamIds": [
      "1"
    ],
    "gp": 6,
    "goals": 2,
    "assists": 4,
    "points": 6
  },
  {
    "id": "p_xavier_lussier",
    "name": "Xavier Lussier",
    "teamId": "sub",
    "secondaryTeamIds": [
      "1"
    ],
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_bots"
      ]
    },
    "gp": 4,
    "goals": 3,
    "assists": 3,
    "points": 6
  },
  {
    "id": "p_felix_ferland",
    "name": "Félix Ferland",
    "teamId": "sub",
    "secondaryTeamIds": [
      "2"
    ],
    "gp": 4,
    "goals": 1,
    "assists": 0,
    "points": 1
  },
  {
    "id": "p_jaden_stevens_furries",
    "name": "Jaden Stevens",
    "teamId": "sub",
    "secondaryTeamIds": [
      "t_1775579415800"
    ],
    "gp": 2,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_cedric_grenier",
    "name": "Cédric Grenier",
    "teamId": "sub",
    "secondaryTeamIds": [
      "4"
    ],
    "gp": 1,
    "goals": 0,
    "assists": 1,
    "points": 1
  },
  {
    "id": "p_justin_grenier_redlight",
    "name": "Justin Grenier",
    "teamId": "4",
    "gp": 2,
    "goals": 1,
    "assists": 0,
    "points": 1
  },
  {
    "id": "p_steven_croteau",
    "name": "Steven Croteau",
    "teamId": "sub",
    "secondaryTeamIds": [
      "4",
      "t_1775579370484"
    ],
    "gp": 3,
    "goals": 1,
    "assists": 1,
    "points": 2
  },
  {
    "id": "p_joshua_sylvain",
    "seasonTeamIds": {
      "winter_2026_2027": "w_kraken"
    },
    "name": "Joshua Sylvain",
    "teamId": "6",
    "gp": 6,
    "goals": 1,
    "assists": 2,
    "points": 3
  },
  {
    "id": "p_leighton_geraghty_sub_178009",
    "name": "Leighton Geraghty",
    "teamId": "sub",
    "secondaryTeamIds": [
      "1"
    ],
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_seamen"
      ]
    },
    "gp": 1,
    "goals": 0,
    "assists": 1,
    "points": 1
  },
  {
    "id": "p_hunter_lacombe_sub",
    "name": "Hunter Lacombe",
    "teamId": "sub",
    "secondaryTeamIds": [
      "t_1775579415800"
    ],
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_kevin_murray_sub",
    "name": "Kevin Murray",
    "teamId": "sub",
    "secondaryTeamIds": [
      "2"
    ],
    "gp": 4,
    "goals": 3,
    "assists": 2,
    "points": 5
  },
  {
    "id": "p_isaac_martel_sub",
    "name": "Isaac Martel",
    "teamId": "sub",
    "secondaryTeamIds": [
      "2"
    ],
    "gp": 1,
    "goals": 0,
    "assists": 2,
    "points": 2
  },
  {
    "id": "p_owen_thompson_sub",
    "name": "Owen Thompson",
    "teamId": "sub",
    "secondaryTeamIds": [
      "t_1775579415800"
    ],
    "gp": 2,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_tyler_pita_sub",
    "name": "Tyler Pita",
    "teamId": "sub",
    "secondaryTeamIds": [
      "t_1775579415800"
    ],
    "gp": 2,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_maxime_frenette_sub",
    "name": "Maxime Frenette",
    "teamId": "sub",
    "secondaryTeamIds": [
      "2"
    ],
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_eric_legare_sub",
    "name": "Eric Legare",
    "teamId": "sub",
    "secondaryTeamIds": [
      "2"
    ],
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_louis_charle_lavoie",
    "name": "Louis-Charle Lavoie",
    "teamId": "5",
    "gp": 4,
    "goals": 2,
    "assists": 2,
    "points": 4
  },
  {
    "id": "p_maxime_lavoie",
    "name": "Maxime Lavoie",
    "teamId": "5",
    "gp": 6,
    "goals": 4,
    "assists": 2,
    "points": 6
  },
  {
    "id": "p_shahin_ouest",
    "name": "Shahin Ouest",
    "teamId": "5",
    "gp": 5,
    "goals": 1,
    "assists": 1,
    "points": 2
  },
  {
    "id": "p_alexis_lachance",
    "name": "Alexis Lachance",
    "teamId": "5",
    "gp": 3,
    "goals": 1,
    "assists": 0,
    "points": 1
  },
  {
    "id": "p_xavier_leduc",
    "name": "Xavier Leduc",
    "teamId": "5",
    "gp": 5,
    "goals": 1,
    "assists": 0,
    "points": 1
  },
  {
    "id": "p_xavier_ladouceur",
    "name": "Xavier Ladouceur",
    "teamId": "5",
    "gp": 3,
    "goals": 5,
    "assists": 1,
    "points": 6
  },
  {
    "id": "p_anthony_thibeault",
    "name": "Anthony Thibeault",
    "teamId": "5",
    "gp": 5,
    "goals": 1,
    "assists": 9,
    "points": 10
  },
  {
    "id": "p_jules_gurky",
    "name": "Jules Gurky",
    "teamId": "5",
    "gp": 3,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_thom_cusson",
    "name": "Thom Cusson",
    "teamId": "5",
    "gp": 3,
    "goals": 5,
    "assists": 8,
    "points": 13
  },
  {
    "id": "p_felix_jutras_sub",
    "name": "Félix Jutras",
    "teamId": "sub",
    "gp": 0,
    "goals": 0,
    "assists": 0,
    "points": 0,
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_kraken"
      ]
    }
  },
  {
    "id": "p_stephe_goedike_sub",
    "name": "Stephe Goedike",
    "teamId": "sub",
    "gp": 0,
    "goals": 0,
    "assists": 0,
    "points": 0,
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_kraken"
      ]
    }
  },
  {
    "id": "p_jordan_tanguay_sub",
    "name": "Jordan Tanguay",
    "teamId": "sub",
    "secondaryTeamIds": [
      "6"
    ],
    "gp": 1,
    "goals": 0,
    "assists": 1,
    "points": 1,
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_kraken"
      ]
    }
  },
  {
    "id": "p_william_malmedy_sub",
    "name": "William Malmedy",
    "teamId": "sub",
    "secondaryTeamIds": [
      "6"
    ],
    "gp": 2,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_mathis_st_cyr_sub",
    "name": "Mathis St-Cyr",
    "teamId": "sub",
    "secondaryTeamIds": [
      "1"
    ],
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_james_hollands_sub",
    "name": "James Hollands",
    "teamId": "sub",
    "secondaryTeamIds": [
      "6",
      "t_1775579415800"
    ],
    "gp": 2,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_michael_stejmann_sub",
    "name": "Michael Stejmann",
    "teamId": "sub",
    "secondaryTeamIds": [
      "5"
    ],
    "gp": 3,
    "goals": 4,
    "assists": 1,
    "points": 5
  },
  {
    "id": "p_cedric_gagner_sub",
    "name": "Cédric Gagner",
    "teamId": "sub",
    "secondaryTeamIds": [
      "3"
    ],
    "gp": 1,
    "goals": 1,
    "assists": 1,
    "points": 2
  },
  {
    "id": "p_mathys_palin_sub",
    "name": "Mathys Palin",
    "teamId": "sub",
    "secondaryTeamIds": [
      "3"
    ],
    "gp": 1,
    "goals": 1,
    "assists": 1,
    "points": 2
  },
  {
    "id": "p_jonathan_michetti_sub",
    "name": "Jonathan Michetti",
    "teamId": "sub",
    "secondaryTeamIds": [
      "3"
    ],
    "gp": 1,
    "goals": 0,
    "assists": 1,
    "points": 1
  },
  {
    "id": "p_mathis_maurice_sub",
    "name": "Mathis Maurice",
    "teamId": "sub",
    "secondaryTeamIds": [
      "t_1775579370484"
    ],
    "gp": 2,
    "goals": 1,
    "assists": 2,
    "points": 3
  },
  {
    "id": "p_lowan_linstrom_sub",
    "name": "Lowan Linstrom",
    "teamId": "sub",
    "secondaryTeamIds": [
      "t_1775579415800"
    ],
    "gp": 1,
    "goals": 1,
    "assists": 0,
    "points": 1
  },
  {
    "id": "p_joshua_forbes_sub",
    "name": "Joshua Forbes",
    "teamId": "sub",
    "secondaryTeamIds": [
      "t_1775579415800"
    ],
    "gp": 2,
    "goals": 2,
    "assists": 0,
    "points": 2
  },
  {
    "id": "p_davin_lee_sub",
    "name": "Davin Lee",
    "teamId": "sub",
    "secondaryTeamIds": [
      "t_1775579415800"
    ],
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_malik_vukomanovic_sub",
    "name": "Malik Vukomanovic",
    "teamId": "sub",
    "secondaryTeamIds": [
      "t_1775579415800"
    ],
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_noah_charron_sub",
    "name": "Noah Charron",
    "teamId": "sub",
    "secondaryTeamIds": [
      "t_1775579415800"
    ],
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_dylan_molinaro_sub",
    "seasonTeamIds": {
      "winter_2026_2027": "w_seamen"
    },
    "name": "Dylan Molinaro",
    "teamId": "sub",
    "secondaryTeamIds": [
      "1"
    ],
    "gp": 3,
    "goals": 5,
    "assists": 0,
    "points": 5
  },
  {
    "id": "p_joey_hache_sub",
    "name": "Joey Haché",
    "teamId": "sub",
    "secondaryTeamIds": [
      "2"
    ],
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_charles_rivest_sub",
    "name": "Charles Rivest",
    "teamId": "sub",
    "secondaryTeamIds": [
      "5"
    ],
    "gp": 2,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_loik_riel",
    "name": "Loik Riel",
    "teamId": "sub",
    "secondaryTeamIds": [
      "5"
    ],
    "gp": 0,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_kade_cod",
    "name": "Kade Cod",
    "teamId": "sub",
    "secondaryTeamIds": [
      "5"
    ],
    "gp": 0,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_william_messier_sub",
    "name": "William Messier",
    "teamId": "sub",
    "secondaryTeamIds": [
      "5",
      "3"
    ],
    "gp": 3,
    "goals": 3,
    "assists": 1,
    "points": 4
  },
  {
    "id": "p_thomas_tetreault_sub",
    "name": "Thomas Tetreault",
    "teamId": "sub",
    "secondaryTeamIds": [
      "3"
    ],
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_tristan_latour_sub",
    "name": "Tristan Latour",
    "teamId": "sub",
    "secondaryTeamIds": [
      "t_1775579415800"
    ],
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_samuel_payumo_sub",
    "name": "Samuel Payumo",
    "teamId": "sub",
    "secondaryTeamIds": [
      "t_1775579415800"
    ],
    "gp": 3,
    "goals": 1,
    "assists": 0,
    "points": 1
  },
  {
    "id": "p_charles_etienne_sub",
    "name": "Charles Etienne",
    "teamId": "sub",
    "secondaryTeamIds": [
      "6"
    ],
    "gp": 0,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_ethan_black_sub",
    "name": "Ethan Black",
    "teamId": "sub",
    "secondaryTeamIds": [
      "6"
    ],
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0,
    "seasonTeamIds": {
      "winter_2026_2027": "w_seamen"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_bots"
      ]
    }
  },
  {
    "id": "p_alex_lachapelle_sub",
    "name": "Alex Lachapelle",
    "teamId": "sub",
    "secondaryTeamIds": [
      "5"
    ],
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_maurice_brody_sub",
    "name": "Maurice Brody",
    "teamId": "sub",
    "secondaryTeamIds": [
      "5"
    ],
    "gp": 1,
    "goals": 0,
    "assists": 1,
    "points": 1
  },
  {
    "id": "p_felix_gadoury_sub",
    "name": "Félix Gadoury",
    "teamId": "sub",
    "secondaryTeamIds": [
      "5"
    ],
    "gp": 1,
    "goals": 0,
    "assists": 1,
    "points": 1
  },
  {
    "id": "p_nathan_guinois_sub",
    "name": "Nathan Guinois",
    "teamId": "sub",
    "secondaryTeamIds": [
      "5"
    ],
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_vincent_gagnon_sub",
    "name": "Vincent Gagnon",
    "teamId": "sub",
    "secondaryTeamIds": [
      "3"
    ],
    "gp": 1,
    "goals": 0,
    "assists": 1,
    "points": 1
  },
  {
    "id": "p_xavier_girard_sub",
    "name": "Xavier Girard",
    "teamId": "sub",
    "secondaryTeamIds": [
      "3"
    ],
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_emeric_lavigne_sub",
    "name": "Emeric Lavigne",
    "teamId": "sub",
    "secondaryTeamIds": [
      "t_1775579415800"
    ],
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_nicolas_auclair_sub",
    "name": "Nicolas Auclair",
    "teamId": "sub",
    "secondaryTeamIds": [
      "4"
    ],
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_maxime_taillefer_sub",
    "name": "Maxime Taillefer",
    "teamId": "sub",
    "secondaryTeamIds": [
      "5"
    ],
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_mia_vaananen_sub",
    "name": "Mia Vaananen",
    "teamId": "sub",
    "secondaryTeamIds": [
      "5"
    ],
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_alexanne_boyer_sub",
    "name": "Alexanne Boyer",
    "teamId": "sub",
    "secondaryTeamIds": [
      "5"
    ],
    "gp": 0,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "goalie_nicolas_jubinville_sub",
    "name": "Nicolas Jubinville",
    "teamId": "sub",
    "secondaryTeamIds": [
      "2"
    ],
    "gp": 0,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_corentin_cruchandeau_sub",
    "name": "Corentin Cruchandeau",
    "teamId": "sub",
    "secondaryTeamIds": [
      "5"
    ],
    "gp": 1,
    "goals": 1,
    "assists": 0,
    "points": 1
  },
  {
    "id": "p_samuel_hebert_sub",
    "name": "Samuel Hébert",
    "teamId": "sub",
    "secondaryTeamIds": [
      "t_1775579370484"
    ],
    "gp": 0,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_maxime_garceau_sr_sub",
    "name": "Maxime Garceau SR.",
    "teamId": "sub",
    "secondaryTeamIds": [
      "t_1775579370484"
    ],
    "gp": 1,
    "goals": 0,
    "assists": 2,
    "points": 2
  },
  {
    "id": "p_emerick_ellyson_sub",
    "name": "Emerick Ellyson",
    "teamId": "sub",
    "secondaryTeamIds": [
      "2"
    ],
    "gp": 1,
    "goals": 1,
    "assists": 0,
    "points": 1
  },
  {
    "id": "goalie_1773774693729",
    "name": "Alexandre Langlais",
    "teamId": "4",
    "gp": 1,
    "goals": 0,
    "assists": 1,
    "points": 1
  },
  {
    "id": "p_mathis_paulin_sub",
    "name": "Mathis Paulin",
    "teamId": "sub",
    "secondaryTeamIds": [
      "3"
    ],
    "gp": 1,
    "goals": 1,
    "assists": 0,
    "points": 1
  },
  {
    "id": "p_michael_grenier",
    "name": "Michael Grenier",
    "teamId": "t_1775579415800",
    "gp": 0,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "w_p_antoine_perreault",
    "name": "Antoine Perreault",
    "teamId": "w_timbits",
    "seasonTeamIds": {
      "winter_2026_2027": "w_timbits"
    },
    "gp": 1,
    "goals": 1,
    "assists": 0,
    "points": 1
  },
  {
    "id": "w_p_antoine_bertrand",
    "name": "Antoine Bertrand",
    "teamId": "w_timbits",
    "seasonTeamIds": {
      "winter_2026_2027": "w_timbits"
    },
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "w_p_raphael_rivet",
    "name": "Raphael Rivet",
    "teamId": "w_timbits",
    "seasonTeamIds": {
      "winter_2026_2027": "w_timbits"
    },
    "gp": 0,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "w_p_etienne_routhier",
    "name": "Étienne Routhier",
    "teamId": "w_timbits",
    "seasonTeamIds": {
      "winter_2026_2027": "w_timbits"
    },
    "gp": 1,
    "goals": 0,
    "assists": 1,
    "points": 1
  },
  {
    "id": "w_p_jean_christophe_malo_pepin",
    "name": "Jean Christophe Malo-Pepin",
    "teamId": "w_timbits",
    "seasonTeamIds": {
      "winter_2026_2027": "w_timbits"
    },
    "gp": 1,
    "goals": 0,
    "assists": 1,
    "points": 1
  },
  {
    "id": "w_p_benjamin_sasseville",
    "name": "Benjamin Sasseville",
    "teamId": "w_timbits",
    "seasonTeamIds": {
      "winter_2026_2027": "w_timbits"
    },
    "gp": 1,
    "goals": 0,
    "assists": 1,
    "points": 1
  },
  {
    "id": "w_p_jacob_fournier",
    "name": "Jacob Fournier",
    "teamId": "w_timbits",
    "seasonTeamIds": {
      "winter_2026_2027": "w_timbits"
    },
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "w_p_francois_fontaine",
    "name": "Francois Fontaine",
    "teamId": "w_timbits",
    "seasonTeamIds": {
      "winter_2026_2027": "w_timbits"
    },
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "w_p_vincent_robert",
    "name": "Vincent Robert",
    "teamId": "w_timbits",
    "seasonTeamIds": {
      "winter_2026_2027": "w_timbits"
    },
    "gp": 0,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "w_p_thomas_burton",
    "name": "Thomas Burton",
    "teamId": "w_kraken",
    "seasonTeamIds": {
      "winter_2026_2027": "w_kraken"
    },
    "gp": 1,
    "goals": 2,
    "assists": 0,
    "points": 2
  },
  {
    "id": "w_p_ben_siegl",
    "name": "Ben Siegl",
    "teamId": "w_kraken",
    "seasonTeamIds": {
      "winter_2026_2027": "w_kraken"
    },
    "gp": 1,
    "goals": 2,
    "assists": 0,
    "points": 2
  },
  {
    "id": "w_p_arjun_srivastava",
    "name": "Arjun Srivastava",
    "teamId": "w_kraken",
    "seasonTeamIds": {
      "winter_2026_2027": "w_kraken"
    },
    "gp": 1,
    "goals": 0,
    "assists": 1,
    "points": 1
  },
  {
    "id": "w_p_thomas_desveaux",
    "name": "Thomas Desveaux",
    "teamId": "w_kraken",
    "seasonTeamIds": {
      "winter_2026_2027": "w_kraken"
    },
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "w_p_jacob_lacombe",
    "name": "Jacob Lacombe",
    "teamId": "w_kraken",
    "seasonTeamIds": {
      "winter_2026_2027": "w_kraken"
    },
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "w_p_evan_getty",
    "name": "Evan Getty",
    "teamId": "w_kraken",
    "seasonTeamIds": {
      "winter_2026_2027": "w_kraken"
    },
    "gp": 1,
    "goals": 0,
    "assists": 1,
    "points": 1
  },
  {
    "id": "w_p_giustino_porco",
    "name": "Giustino Porco",
    "teamId": "w_kraken",
    "seasonTeamIds": {
      "winter_2026_2027": "w_kraken"
    },
    "gp": 1,
    "goals": 0,
    "assists": 1,
    "points": 1
  },
  {
    "id": "w_p_brendan_walsh",
    "name": "Brendan Walsh",
    "teamId": "w_seamen",
    "seasonTeamIds": {
      "winter_2026_2027": "w_seamen"
    },
    "gp": 1,
    "goals": 1,
    "assists": 0,
    "points": 1
  },
  {
    "id": "w_p_noah_goyens",
    "name": "Noah Goyens",
    "teamId": "w_seamen",
    "seasonTeamIds": {
      "winter_2026_2027": "w_seamen"
    },
    "gp": 1,
    "goals": 0,
    "assists": 1,
    "points": 1
  },
  {
    "id": "w_p_william_goyens",
    "name": "William Goyens",
    "teamId": "w_seamen",
    "seasonTeamIds": {
      "winter_2026_2027": "w_seamen"
    },
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "w_p_noah_bonspille",
    "name": "Noah Bonspille",
    "teamId": "w_seamen",
    "seasonTeamIds": {
      "winter_2026_2027": "w_seamen"
    },
    "gp": 1,
    "goals": 0,
    "assists": 1,
    "points": 1
  },
  {
    "id": "w_p_olivier_sylvain",
    "name": "Olivier Sylvain",
    "teamId": "w_seamen",
    "seasonTeamIds": {
      "winter_2026_2027": "w_seamen"
    },
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "w_p_alexandre_derome",
    "name": "Alexandre Derome",
    "teamId": "w_seamen",
    "seasonTeamIds": {
      "winter_2026_2027": "w_seamen"
    },
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "w_p_devin_menary",
    "name": "Devin Menary",
    "teamId": "w_seamen",
    "seasonTeamIds": {
      "winter_2026_2027": "w_seamen"
    },
    "gp": 1,
    "goals": 1,
    "assists": 0,
    "points": 1
  },
  {
    "id": "w_p_owen_dunn",
    "name": "Owen Dunn",
    "teamId": "w_seamen",
    "seasonTeamIds": {
      "winter_2026_2027": "w_seamen"
    },
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "w_p_joshua_laekas",
    "name": "Joshua Laekas",
    "teamId": "sub",
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_bots",
        "w_kraken"
      ]
    },
    "gp": 1,
    "goals": 4,
    "assists": 0,
    "points": 4
  },
  {
    "id": "p_liam_john_mckelvey_sub",
    "name": "Liam John Mckelvey",
    "teamId": "sub",
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_seamen"
      ]
    },
    "gp": 1,
    "goals": 0,
    "assists": 1,
    "points": 1
  },
  {
    "id": "p_nathan_lapointe_sub",
    "name": "Nathan Lapointe",
    "teamId": "sub",
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_kraken"
      ]
    },
    "gp": 1,
    "goals": 1,
    "assists": 0,
    "points": 1
  },
  {
    "id": "p_ben_carr_sub",
    "name": "Ben Carr",
    "teamId": "sub",
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_kraken",
        "w_timbits",
        "w_bots"
      ]
    },
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_keean_herring_sub",
    "name": "Keean Herring",
    "teamId": "sub",
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_kraken"
      ]
    },
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_laurent_loiselle_sub",
    "name": "Laurent Loiselle",
    "teamId": "sub",
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_timbits"
      ]
    },
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_zackary_thorne_sub",
    "name": "Zackary Thorne",
    "teamId": "sub",
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_timbits"
      ]
    },
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_guillaume_cote_sub",
    "name": "Guillaume Côté",
    "teamId": "sub",
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_kraken",
        "w_bots"
      ]
    },
    "gp": 1,
    "goals": 0,
    "assists": 1,
    "points": 1
  },
  {
    "id": "p_nicolas_primiani_sub",
    "name": "Nicolas Primiani",
    "teamId": "sub",
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_bots",
        "w_timbits"
      ]
    },
    "gp": 1,
    "goals": 3,
    "assists": 1,
    "points": 4
  },
  {
    "id": "p_kenshin_fontaine_sub",
    "name": "Kenshin Fontaine",
    "teamId": "sub",
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_kraken"
      ]
    },
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_ian_gagnon_sub",
    "name": "Ian Gagnon",
    "teamId": "sub",
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_kraken"
      ]
    },
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_jared_desveaux_sub",
    "name": "Jared Desveaux",
    "teamId": "sub",
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_kraken"
      ]
    },
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_dylan_barberie_sub",
    "name": "Dylan Barberie",
    "teamId": "sub",
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_bots"
      ]
    },
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_marco_cote_sub",
    "name": "Marco Cote",
    "teamId": "sub",
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_kraken"
      ]
    },
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_jeremie_robert_sub",
    "name": "Jeremie Robert",
    "teamId": "sub",
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_kraken"
      ]
    },
    "gp": 1,
    "goals": 0,
    "assists": 1,
    "points": 1
  },
  {
    "id": "p_vincent_morneau_sub",
    "name": "Vincent Morneau",
    "teamId": "sub",
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_kraken"
      ]
    },
    "gp": 1,
    "goals": 1,
    "assists": 0,
    "points": 1
  },
  {
    "id": "p_mathis_odriscoll_sub",
    "name": "Mathis O'Driscoll",
    "teamId": "sub",
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_seamen"
      ]
    },
    "gp": 1,
    "goals": 4,
    "assists": 0,
    "points": 4
  },
  {
    "id": "p_liborio_ciccarello_sub",
    "name": "Liborio Ciccarello",
    "teamId": "sub",
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_seamen"
      ]
    },
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_alexandre_routhier_sub",
    "name": "Alexandre Routhier",
    "teamId": "sub",
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_seamen"
      ]
    },
    "gp": 1,
    "goals": 0,
    "assists": 1,
    "points": 1
  },
  {
    "id": "p_jules_bergeron_sub",
    "name": "Jules Bergeron",
    "teamId": "sub",
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_bots"
      ]
    },
    "gp": 1,
    "goals": 0,
    "assists": 0,
    "points": 0
  },
  {
    "id": "p_vincent_lavigne_sub",
    "name": "Vincent Lavigne",
    "teamId": "sub",
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_kraken"
      ]
    },
    "gp": 1,
    "goals": 0,
    "assists": 2,
    "points": 2
  },
  {
    "id": "p_christopher_vanderzon_sub",
    "name": "Christopher Vanderzon",
    "teamId": "sub",
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_seamen"
      ]
    },
    "gp": 1,
    "goals": 0,
    "assists": 1,
    "points": 1
  }
];

export const GOALIE_STATS: GoalieStats[] = [
  {
    "id": "g1",
    "name": "Nicolas Primiani",
    "teamId": "t_1775579415800",
    "secondaryTeamIds": [
      "1"
    ],
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_bots",
        "w_kraken",
        "w_timbits"
      ]
    },
    "gp": 15,
    "wins": 1,
    "losses": 10,
    "draws": 4,
    "saves": 412,
    "shotsAgainst": 482,
    "goalsAgainst": 70
  },
  {
    "id": "goalie_maxime_aubin_sub",
    "name": "Maxime Aubin",
    "teamId": "sub",
    "secondaryTeamIds": [
      "3"
    ],
    "gp": 2,
    "wins": 2,
    "losses": 0,
    "draws": 0,
    "saves": 34,
    "shotsAgainst": 38,
    "goalsAgainst": 4
  },
  {
    "id": "goalie_guillaume_leduc",
    "name": "Guillaume Leduc",
    "teamId": "2",
    "gp": 2,
    "wins": 1,
    "losses": 1,
    "draws": 0,
    "saves": 36,
    "shotsAgainst": 45,
    "goalsAgainst": 9,
    "secondaryTeamIds": [
      "2"
    ]
  },
  {
    "id": "goalie_1767082104234",
    "name": "William Thibodeau",
    "teamId": "1",
    "gp": 9,
    "wins": 5,
    "losses": 4,
    "draws": 0,
    "saves": 181,
    "shotsAgainst": 217,
    "goalsAgainst": 36,
    "seasonTeamIds": {
      "winter_2026_2027": "w_timbits"
    }
  },
  {
    "id": "goalie_1771963002603",
    "name": "William Dumont",
    "teamId": "2",
    "gp": 10,
    "wins": 3,
    "losses": 2,
    "draws": 5,
    "saves": 186,
    "shotsAgainst": 220,
    "goalsAgainst": 34
  },
  {
    "id": "goalie_1773774693729",
    "name": "Alexandre Langlais",
    "teamId": "4",
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_kraken"
      ]
    },
    "gp": 12,
    "wins": 8,
    "losses": 1,
    "draws": 3,
    "saves": 236,
    "shotsAgainst": 268,
    "goalsAgainst": 32,
    "shutouts": 1
  },
  {
    "id": "goalie_ephram_labonville_177914",
    "name": "Ephram Labonville",
    "teamId": "6",
    "gp": 6,
    "wins": 0,
    "losses": 6,
    "draws": 0,
    "saves": 126,
    "shotsAgainst": 169,
    "goalsAgainst": 43,
    "seasonTeamIds": {
      "winter_2026_2027": "w_kraken"
    }
  },
  {
    "id": "goalie_1775582169664",
    "name": "Guillaume Auger",
    "teamId": "t_1775579370484",
    "gp": 12,
    "goals": 0,
    "assists": 0,
    "points": 0,
    "wins": 3,
    "losses": 7,
    "draws": 2,
    "saves": 244,
    "shotsAgainst": 312,
    "goalsAgainst": 68,
    "seasonTeamIds": {
      "winter_2026_2027": "w_bots"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_timbits"
      ]
    }
  },
  {
    "id": "p_1778475186257",
    "name": "Thomas Tetreault",
    "teamId": "3",
    "gp": 1,
    "wins": 0,
    "losses": 1,
    "draws": 0,
    "saves": 20,
    "shotsAgainst": 28,
    "goalsAgainst": 8
  },
  {
    "id": "goalie_1776783555439",
    "name": "Dave Fortin",
    "teamId": "3",
    "gp": 7,
    "goals": 0,
    "assists": 0,
    "points": 0,
    "wins": 5,
    "losses": 1,
    "draws": 1,
    "saves": 135,
    "shotsAgainst": 156,
    "goalsAgainst": 21
  },
  {
    "id": "goalie_adam_rizk",
    "name": "Adam Rizk",
    "teamId": "1",
    "gp": 1,
    "wins": 0,
    "losses": 1,
    "draws": 0,
    "saves": 20,
    "shotsAgainst": 26,
    "goalsAgainst": 6,
    "seasonTeamIds": {
      "winter_2026_2027": "w_seamen"
    }
  },
  {
    "id": "goalie_mathy_tessier",
    "name": "Mathy Tessier",
    "teamId": "5",
    "gp": 6,
    "wins": 5,
    "losses": 0,
    "draws": 1,
    "saves": 131,
    "shotsAgainst": 142,
    "goalsAgainst": 11
  },
  {
    "id": "p_1773774609841",
    "name": "William Gauthier",
    "teamId": "4",
    "gp": 1,
    "wins": 1,
    "losses": 0,
    "draws": 0,
    "shotsAgainst": 21,
    "goalsAgainst": 4,
    "saves": 17,
    "assists": 1,
    "points": 1
  },
  {
    "id": "goalie_nicolas_jubinville_sub",
    "name": "Nicolas Jubinville",
    "teamId": "sub",
    "secondaryTeamIds": [
      "2"
    ],
    "gp": 0,
    "wins": 0,
    "losses": 0,
    "draws": 0,
    "shotsAgainst": 0,
    "goalsAgainst": 0,
    "saves": 0
  },
  {
    "id": "goalie_elliot_lavoie_sub",
    "name": "Elliot Lavoie",
    "teamId": "sub",
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_kraken"
      ]
    },
    "gp": 1,
    "wins": 0,
    "losses": 1,
    "draws": 0,
    "shotsAgainst": 36,
    "goalsAgainst": 4,
    "saves": 32
  },
  {
    "id": "goalie_hayden_thompson_sub",
    "name": "Hayden Thompson",
    "teamId": "sub",
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_kraken"
      ]
    },
    "gp": 1,
    "wins": 0,
    "losses": 1,
    "draws": 0,
    "shotsAgainst": 44,
    "goalsAgainst": 6,
    "saves": 38
  },
  {
    "id": "goalie_charles_plouffe_sub",
    "name": "Charles Plouffe",
    "teamId": "sub",
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_seamen"
      ]
    },
    "gp": 1,
    "wins": 1,
    "losses": 0,
    "draws": 0,
    "shotsAgainst": 14,
    "goalsAgainst": 2,
    "saves": 12
  },
  {
    "id": "goalie_maxime_dupre_sub",
    "name": "Maxime Dupré",
    "teamId": "sub",
    "seasonTeamIds": {
      "winter_2026_2027": "sub"
    },
    "seasonSecondaryTeamIds": {
      "winter_2026_2027": [
        "w_kraken"
      ]
    },
    "gp": 1,
    "wins": 0,
    "losses": 1,
    "draws": 0,
    "shotsAgainst": 23,
    "goalsAgainst": 9,
    "saves": 14
  },
  {
    "id": "goalie_alexandre_derome",
    "name": "Alexandre Derome",
    "teamId": "w_seamen",
    "seasonTeamIds": {
      "winter_2026_2027": "w_seamen"
    },
    "gp": 0,
    "wins": 0,
    "losses": 0,
    "draws": 0,
    "shotsAgainst": 0,
    "goalsAgainst": 0,
    "saves": 0
  }
];

export const GAME_RECAPS: Record<string, GameRecapData> = {
  "g_1771797304880": {
    "gameId": "g_1771797304880",
    "events": [
      {
        "id": "e_1778444300781",
        "type": "goal",
        "period": 1,
        "time": "3:02",
        "teamId": "1",
        "player": "p_1767082324693",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1778444354117",
        "type": "goal",
        "period": 1,
        "time": "6:30",
        "teamId": "1",
        "player": "p_1767082286306",
        "assist": "p_1767082324693",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1778444368939",
        "type": "goal",
        "period": 1,
        "time": "9:55",
        "teamId": "1",
        "player": "p_1767082323831",
        "assist": "p_1767082286306",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1778444370318",
        "type": "goal",
        "period": 2,
        "time": "5:30",
        "teamId": "t_1775579415800",
        "player": "p_1775591027631",
        "assist": "p_1775591101053",
        "assist2": "p_1775591101854",
        "details": ""
      },
      {
        "id": "e_1778444370758",
        "type": "goal",
        "period": 2,
        "time": "8:04",
        "teamId": "1",
        "player": "p_1767082286306",
        "assist": "p_1767082323831",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1778444371223",
        "type": "goal",
        "period": 2,
        "time": "10:05",
        "teamId": "t_1775579415800",
        "player": "p_1775591027631",
        "assist": "p_1775591101854",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1778444371663",
        "type": "goal",
        "period": 3,
        "time": "5:22",
        "teamId": "t_1775579415800",
        "player": "p_1775591028719",
        "assist": "p_1775591141404",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1778444372027",
        "type": "goal",
        "period": 3,
        "time": "8:25",
        "teamId": "1",
        "player": "p_1778425132617",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1778444612375",
        "type": "goal",
        "period": 3,
        "time": "9:35",
        "teamId": "t_1775579415800",
        "player": "p_1775591027631",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1778444613163",
        "type": "goal",
        "period": 3,
        "time": "10:18",
        "teamId": "1",
        "player": "p_1767082324693",
        "assist": "p_1767082286306",
        "assist2": "p_1767082323831",
        "details": ""
      },
      {
        "id": "e_1778444613807",
        "type": "goal",
        "period": 3,
        "time": "11:25",
        "teamId": "t_1775579415800",
        "player": "p_1775591141404",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1778444711860",
        "type": "goal",
        "period": 3,
        "time": "12:35",
        "teamId": "1",
        "player": "p_1778425132617",
        "assist": "p_1778425149518",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1778444712330",
        "type": "goal",
        "period": 3,
        "time": "13:45",
        "teamId": "1",
        "player": "p1",
        "assist": "p_1778425132617",
        "assist2": "p_1778425149518",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1767082104234",
        "shotsFaced": 31,
        "goalsAgainst": 5,
        "saves": 26
      },
      "awayGoalie": {
        "playerId": "g1",
        "shotsFaced": 28,
        "goalsAgainst": 8,
        "saves": 20
      }
    }
  },
  "g_1771797306185": {
    "gameId": "g_1771797306185",
    "events": [
      {
        "id": "e_1778463811776",
        "type": "goal",
        "period": 1,
        "time": "9:15",
        "teamId": "3",
        "player": "p_1772917089084",
        "assist": "p_1772917065337",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1778463812310",
        "type": "goal",
        "period": 1,
        "time": "9:40",
        "teamId": "2",
        "player": "p_1771962945887",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1778463812827",
        "type": "goal",
        "period": 1,
        "time": "12:00",
        "teamId": "3",
        "player": "p_1772917094310",
        "assist": "p_1772917092637",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1778463813338",
        "type": "goal",
        "period": 1,
        "time": "14:50",
        "teamId": "2",
        "player": "p_1771962945887",
        "assist": "p_1775162084185",
        "assist2": "p_1771962869757",
        "details": ""
      },
      {
        "id": "e_1778463813910",
        "type": "goal",
        "period": 2,
        "time": "3:22",
        "teamId": "2",
        "player": "p_1771962869757",
        "assist": "p_1771962945887",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1778463814441",
        "type": "goal",
        "period": 2,
        "time": "14:57",
        "teamId": "3",
        "player": "p_1772917091771",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1778463815012",
        "type": "goal",
        "period": 3,
        "time": "12:20",
        "teamId": "3",
        "player": "p_1772917093420",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1778463815466",
        "type": "goal",
        "period": 3,
        "time": "14:50",
        "teamId": "2",
        "player": "p_1771962869757",
        "assist": "",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1771963002603",
        "shotsFaced": 26,
        "goalsAgainst": 4,
        "saves": 22
      },
      "awayGoalie": {
        "playerId": "goalie_1776783555439",
        "shotsFaced": 32,
        "goalsAgainst": 4,
        "saves": 28
      }
    }
  },
  "g_1771798031618": {
    "gameId": "g_1771798031618",
    "events": [
      {
        "id": "e_1780140001",
        "type": "goal",
        "period": 1,
        "time": "8:25",
        "teamId": "1",
        "player": "p1",
        "assist": "p_leighton_geraghty_sub_178009",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1780140002",
        "type": "penalty",
        "period": 2,
        "time": "12:21",
        "teamId": "3",
        "player": "p_1772917091771",
        "details": "slashing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_1780140003",
        "type": "penalty",
        "period": 2,
        "time": "10:22",
        "teamId": "1",
        "player": "p1",
        "details": "tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_1780140004",
        "type": "penalty",
        "period": 2,
        "time": "6:50",
        "teamId": "1",
        "player": "p_1767082286306",
        "details": "holding",
        "penaltyMinutes": 2
      },
      {
        "id": "e_1780140005",
        "type": "goal",
        "period": 2,
        "time": "0:57",
        "teamId": "3",
        "player": "p_1772917065337",
        "assist": "p_1772917090874",
        "assist2": "p_1772917089971",
        "details": ""
      },
      {
        "id": "e_1780140006",
        "type": "penalty",
        "period": 3,
        "time": "13:28",
        "teamId": "1",
        "player": "p4",
        "details": "tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_1780140007",
        "type": "goal",
        "period": 3,
        "time": "11:47",
        "teamId": "3",
        "player": "p_1772917205487",
        "assist": "p_1772917089971",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1780140008",
        "type": "goal",
        "period": 3,
        "time": "8:45",
        "teamId": "3",
        "player": "p_1772917204341",
        "assist": "p_1772917093420",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1780140009",
        "type": "goal",
        "period": 3,
        "time": "4:45",
        "teamId": "1",
        "player": "p_1767082310061",
        "assist": "p_1767082302464",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1780140010",
        "type": "penalty",
        "period": 3,
        "time": "2:24",
        "teamId": "3",
        "player": "p_1772917091771",
        "details": "tripping",
        "penaltyMinutes": 2
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1767082104234",
        "shotsFaced": 24,
        "goalsAgainst": 3,
        "saves": 21
      },
      "awayGoalie": {
        "playerId": "goalie_1776783555439",
        "shotsFaced": 28,
        "goalsAgainst": 2,
        "saves": 26
      }
    }
  },
  "g_1771798035904": {
    "gameId": "g_1771798035904",
    "events": [
      {
        "id": "e_1780150001",
        "type": "goal",
        "period": 1,
        "time": "3:30",
        "teamId": "4",
        "player": "p_1773774488345",
        "assist": "p_1773774484701",
        "assist2": "p_1773774486881",
        "details": ""
      },
      {
        "id": "e_1780150002",
        "type": "goal",
        "period": 1,
        "time": "4:00",
        "teamId": "4",
        "player": "p_1773774488345",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1780150003",
        "type": "penalty",
        "period": 1,
        "time": "5:00",
        "teamId": "t_1775579415800",
        "player": "p_1775591101854",
        "details": "tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_1780150004",
        "type": "goal",
        "period": 1,
        "time": "8:45",
        "teamId": "4",
        "player": "p_1773774489039",
        "assist": "p_1773774487631",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1780150005",
        "type": "penalty",
        "period": 2,
        "time": "5:30",
        "teamId": "4",
        "player": "p_1773774488345",
        "details": "tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_1780150006",
        "type": "goal",
        "period": 2,
        "time": "5:50",
        "teamId": "4",
        "player": "p_1773774609841",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1780150007",
        "type": "goal",
        "period": 2,
        "time": "8:15",
        "teamId": "4",
        "player": "p_1773774483853",
        "assist": "p_1773774488345",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1780150008",
        "type": "penalty",
        "period": 2,
        "time": "12:00",
        "teamId": "t_1775579415800",
        "player": "p_1775591152854",
        "details": "roughing",
        "penaltyMinutes": 4
      },
      {
        "id": "e_1780150009",
        "type": "penalty",
        "period": 2,
        "time": "12:00",
        "teamId": "4",
        "player": "p_1778475248942",
        "details": "roughing",
        "penaltyMinutes": 4
      },
      {
        "id": "e_1780150010",
        "type": "goal",
        "period": 2,
        "time": "13:26",
        "teamId": "4",
        "player": "p_1778475248942",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1780150011",
        "type": "penalty",
        "period": 2,
        "time": "14:00",
        "teamId": "t_1775579415800",
        "player": "p_1775591152854",
        "details": "cross checking",
        "penaltyMinutes": 2
      },
      {
        "id": "e_1780150012",
        "type": "penalty",
        "period": 3,
        "time": "10:44",
        "teamId": "4",
        "player": "p_1773774489039",
        "details": "slashing",
        "penaltyMinutes": 2
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1773774693729",
        "shotsFaced": 19,
        "goalsAgainst": 0,
        "saves": 19
      },
      "awayGoalie": {
        "playerId": "g1",
        "shotsFaced": 47,
        "goalsAgainst": 6,
        "saves": 41
      }
    }
  },
  "g_1776044152353": {
    "gameId": "g_1776044152353",
    "events": [
      {
        "id": "e_g_1776044152353_1",
        "type": "goal",
        "period": 1,
        "time": "3:15",
        "teamId": "t_1775579370484",
        "player": "p_1775579858742",
        "assist": "p_1775579860292",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_1776044152353_2",
        "type": "goal",
        "period": 1,
        "time": "5:35",
        "teamId": "2",
        "player": "p_kevin_murray_sub",
        "assist": "p_1767082325178",
        "assist2": "p_1771962941457",
        "details": ""
      },
      {
        "id": "e_g_1776044152353_3",
        "type": "goal",
        "period": 1,
        "time": "6:28",
        "teamId": "2",
        "player": "p_1779046291797",
        "assist": "p_1771962941457",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_1776044152353_4",
        "type": "goal",
        "period": 1,
        "time": "8:40",
        "teamId": "2",
        "player": "p_1771962890109",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_1776044152353_5",
        "type": "goal",
        "period": 1,
        "time": "12:10",
        "teamId": "t_1775579370484",
        "player": "p_1775580097968",
        "assist": "p_1775579857302",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_1776044152353_6",
        "type": "penalty",
        "period": 2,
        "time": "5:40",
        "teamId": "t_1775579370484",
        "player": "p_1775579859505",
        "details": "Interference",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_1776044152353_7",
        "type": "penalty",
        "period": 2,
        "time": "9:05",
        "teamId": "2",
        "player": "Banc",
        "details": "6 joueurs sur la glace",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_1776044152353_8",
        "type": "goal",
        "period": 2,
        "time": "14:40",
        "teamId": "2",
        "player": "p_1771962890109",
        "assist": "p_isaac_martel_sub",
        "assist2": "p_1767082325178",
        "details": ""
      },
      {
        "id": "e_g_1776044152353_9",
        "type": "goal",
        "period": 3,
        "time": "3:02",
        "teamId": "2",
        "player": "p_1779046291797",
        "assist": "p_1771962869757",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_1776044152353_10",
        "type": "goal",
        "period": 3,
        "time": "4:15",
        "teamId": "2",
        "player": "p_1771962869757",
        "assist": "p_1779046291797",
        "assist2": "p_isaac_martel_sub",
        "details": ""
      },
      {
        "id": "e_g_1776044152353_11",
        "type": "goal",
        "period": 3,
        "time": "5:01",
        "teamId": "t_1775579370484",
        "player": "p_1775579857302",
        "assist": "p_1775579860292",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_1776044152353_12",
        "type": "goal",
        "period": 3,
        "time": "8:03",
        "teamId": "2",
        "player": "p_1771962869757",
        "assist": "p_kevin_murray_sub",
        "assist2": "p_1771962941457",
        "details": ""
      },
      {
        "id": "e_g_1776044152353_13",
        "type": "goal",
        "period": 3,
        "time": "10:08",
        "teamId": "t_1775579370484",
        "player": "p_1775579856558",
        "assist": "p_steven_croteau",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1771963002603",
        "shotsFaced": 28,
        "goalsAgainst": 4,
        "saves": 24
      },
      "awayGoalie": {
        "playerId": "goalie_1775582169664",
        "shotsFaced": 34,
        "goalsAgainst": 7,
        "saves": 27
      }
    }
  },
  "g_1771798564661": {
    "gameId": "g_1771798564661",
    "events": [
      {
        "id": "e_1778464342466",
        "type": "goal",
        "period": 1,
        "time": "13:00",
        "teamId": "4",
        "player": "p_1773774486881",
        "assist": "p_1773774483853",
        "assist2": "p_1773774485424",
        "details": ""
      },
      {
        "id": "e_1778464343595",
        "type": "goal",
        "period": 2,
        "time": "03:00",
        "teamId": "4",
        "player": "p_1773774485424",
        "assist": "p_1773774488345",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1778464344144",
        "type": "goal",
        "period": 2,
        "time": "04:30",
        "teamId": "t_1775579370484",
        "player": "p_1775579860292",
        "assist": "p_1775579858742",
        "assist2": "p_1775579857302",
        "details": ""
      },
      {
        "id": "e_1778464348874",
        "type": "goal",
        "period": 2,
        "time": "05:10",
        "teamId": "4",
        "player": "p_1773774483853",
        "assist": "p_1773774486881",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1778464349289",
        "type": "goal",
        "period": 2,
        "time": "08:30",
        "teamId": "t_1775579370484",
        "player": "p_1775579859505",
        "assist": "p_1775579856558",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1778464349919",
        "type": "goal",
        "period": 3,
        "time": "02:55",
        "teamId": "4",
        "player": "p_1778475248942",
        "assist": "p_1773774483853",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1778464350462",
        "type": "goal",
        "period": 3,
        "time": "06:00",
        "teamId": "4",
        "player": "p_1778475248942",
        "assist": "p_1773774483853",
        "assist2": "p_1773774485424",
        "details": ""
      },
      {
        "id": "e_1778464351004",
        "type": "goal",
        "period": 3,
        "time": "14:59",
        "teamId": "t_1775579370484",
        "player": "p_1775579860292",
        "assist": "p_1775579857302",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1773774693729",
        "shotsFaced": 24,
        "goalsAgainst": 3,
        "saves": 21
      },
      "awayGoalie": {
        "playerId": "goalie_1775582169664",
        "shotsFaced": 28,
        "goalsAgainst": 5,
        "saves": 23
      }
    }
  },
  "g_1771797872922": {
    "gameId": "g_1771797872922",
    "events": [
      {
        "id": "e_1779046211981",
        "type": "penalty",
        "period": 3,
        "time": "07:45",
        "teamId": "t_1775579415800",
        "player": "p_1779046254383",
        "assist": "",
        "assist2": "",
        "details": "Minor",
        "penaltyMinutes": 2
      },
      {
        "id": "e_1779046367963",
        "type": "goal",
        "period": 1,
        "time": "07:00",
        "teamId": "2",
        "player": "p_1775162084185",
        "assist": "p_1771962869757",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1779046403030",
        "type": "goal",
        "period": 2,
        "time": "13:30",
        "teamId": "t_1775579415800",
        "player": "p_1775591141404",
        "assist": "p_1775591028719",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1779046437455",
        "type": "goal",
        "period": 2,
        "time": "15:45",
        "teamId": "t_1775579415800",
        "player": "p_1775591027631",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1779046475579",
        "type": "goal",
        "period": 3,
        "time": "03:30",
        "teamId": "2",
        "player": "p_1771962869757",
        "assist": "p_1775162084185",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1779046496036",
        "type": "goal",
        "period": 3,
        "time": "05:45",
        "teamId": "2",
        "player": "p_1771962876661",
        "assist": "p_1771962941457",
        "assist2": "p_1771962944635",
        "details": ""
      },
      {
        "id": "e_1779046524446",
        "type": "goal",
        "period": 3,
        "time": "08:15",
        "teamId": "t_1775579415800",
        "player": "p_1775591027631",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1779046545193",
        "type": "goal",
        "period": 3,
        "time": "09:45",
        "teamId": "t_1775579415800",
        "player": "p_1775591028719",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1779046572055",
        "type": "goal",
        "period": 3,
        "time": "14:25",
        "teamId": "2",
        "player": "p_1771962944635",
        "assist": "p_1779046292592",
        "assist2": "p_1779046291797",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1771963002603",
        "shotsFaced": 20,
        "goalsAgainst": 4,
        "saves": 16
      },
      "awayGoalie": {
        "playerId": "g1",
        "shotsFaced": 27,
        "goalsAgainst": 4,
        "saves": 23
      }
    }
  },
  "g_1771797873825": {
    "gameId": "g_1771797873825",
    "events": [
      {
        "id": "e_1779078270866",
        "type": "penalty",
        "period": 2,
        "time": "10:42",
        "teamId": "3",
        "player": "p_1772917204341",
        "assist": "",
        "assist2": "",
        "details": "Mise en échec illégale",
        "penaltyMinutes": 2
      },
      {
        "id": "e_1779078364662",
        "type": "penalty",
        "period": 3,
        "time": "03:39",
        "teamId": "3",
        "player": "p_1772917091771",
        "assist": "",
        "assist2": "",
        "details": "Faire trébucher",
        "penaltyMinutes": 2
      },
      {
        "id": "e_1779078419320",
        "type": "penalty",
        "period": 3,
        "time": "05:07",
        "teamId": "3",
        "player": "p_1772917204934",
        "assist": "",
        "assist2": "",
        "details": "Rudess",
        "penaltyMinutes": 2
      },
      {
        "id": "e_1779078484265",
        "type": "goal",
        "period": 1,
        "time": "02:14",
        "teamId": "4",
        "player": "p_1773774609841",
        "assist": "p_1773774484701",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1779078506363",
        "type": "goal",
        "period": 1,
        "time": "08:48",
        "teamId": "4",
        "player": "p_1773774486160",
        "assist": "p_1773774486881",
        "assist2": "p_1779144310000",
        "details": ""
      },
      {
        "id": "e_1779078554939",
        "type": "goal",
        "period": 1,
        "time": "10:12",
        "teamId": "3",
        "player": "p_1772917065337",
        "assist": "p_1772917205487",
        "assist2": "p_1772917090874",
        "details": ""
      },
      {
        "id": "e_1779078586639",
        "type": "goal",
        "period": 1,
        "time": "12:41",
        "teamId": "4",
        "player": "p_1773774484701",
        "assist": "p_1778475248942",
        "assist2": "p_1773774483853",
        "details": ""
      },
      {
        "id": "e_1779078626937",
        "type": "goal",
        "period": 1,
        "time": "12:58",
        "teamId": "3",
        "player": "p_1772917089084",
        "assist": "p_1772917094310",
        "assist2": "p_1772917091771",
        "details": ""
      },
      {
        "id": "e_1779078661243",
        "type": "goal",
        "period": 2,
        "time": "03:50",
        "teamId": "3",
        "player": "p_1772917089084",
        "assist": "p_1772917204341",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1779078686990",
        "type": "goal",
        "period": 2,
        "time": "14:58",
        "teamId": "4",
        "player": "p_1773774483853",
        "assist": "p_1773774484701",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1779078724447",
        "type": "goal",
        "period": 3,
        "time": "05:07",
        "teamId": "4",
        "player": "p_1773774489039",
        "assist": "p_1773774609841",
        "assist2": "p_1773774486881",
        "details": ""
      },
      {
        "id": "e_1779078725232",
        "type": "goal",
        "period": 3,
        "time": "09:38",
        "teamId": "4",
        "player": "p_1773774483853",
        "assist": "p_1773774486881",
        "assist2": "p_1773774484701",
        "details": ""
      },
      {
        "id": "e_1779078726075",
        "type": "goal",
        "period": 3,
        "time": "14:28",
        "teamId": "4",
        "player": "p_1773774483853",
        "assist": "p_1778475248942",
        "assist2": "p_1773774609841",
        "details": ""
      },
      {
        "id": "e_1779078727113",
        "type": "goal",
        "period": 3,
        "time": "14:42",
        "teamId": "4",
        "player": "p_1778475248942",
        "assist": "p_1773774609841",
        "assist2": "p_1773774483853",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "p_1778475186257",
        "shotsFaced": 28,
        "goalsAgainst": 8,
        "saves": 20
      },
      "awayGoalie": {
        "playerId": "goalie_1773774693729",
        "shotsFaced": 24,
        "goalsAgainst": 3,
        "saves": 21
      }
    }
  },
  "g_1771798604938": {
    "gameId": "g_1771798604938",
    "events": [
      {
        "id": "e_1779082302327",
        "type": "penalty",
        "period": 1,
        "time": "03:00",
        "teamId": "1",
        "player": "p_1778425149518",
        "assist": "",
        "assist2": "",
        "details": "Faire trébucher",
        "penaltyMinutes": 2
      },
      {
        "id": "e_1779082304901",
        "type": "penalty",
        "period": 3,
        "time": "14:30",
        "teamId": "1",
        "player": "p_1778425131558",
        "assist": "",
        "assist2": "",
        "details": "Faire trébucher",
        "penaltyMinutes": 2
      },
      {
        "id": "e_1779082338080",
        "type": "goal",
        "period": 1,
        "time": "04:00",
        "teamId": "1",
        "player": "p2",
        "assist": "p_1779144313000",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1779082338985",
        "type": "goal",
        "period": 1,
        "time": "09:00",
        "teamId": "t_1775579370484",
        "player": "p_1775579859505",
        "assist": "p_1775579856558",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1779082339575",
        "type": "goal",
        "period": 1,
        "time": "09:40",
        "teamId": "1",
        "player": "p_1767082323831",
        "assist": "p_1778425149518",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1779082340184",
        "type": "goal",
        "period": 1,
        "time": "10:15",
        "teamId": "1",
        "player": "p_1767082323831",
        "assist": "p_1778425149518",
        "assist2": "p3",
        "details": ""
      },
      {
        "id": "e_1779082340734",
        "type": "goal",
        "period": 1,
        "time": "11:20",
        "teamId": "t_1775579370484",
        "player": "p_1775579860292",
        "assist": "p_1775579857302",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1779082341260",
        "type": "goal",
        "period": 1,
        "time": "12:30",
        "teamId": "1",
        "player": "p_1767082323831",
        "assist": "p_1767082310061",
        "assist2": "p_1778425149518",
        "details": ""
      },
      {
        "id": "e_1779082341853",
        "type": "goal",
        "period": 1,
        "time": "14:53",
        "teamId": "t_1775579370484",
        "player": "p_1775579857302",
        "assist": "p_1775579858742",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1779082342369",
        "type": "goal",
        "period": 2,
        "time": "09:40",
        "teamId": "1",
        "player": "p2",
        "assist": "p_1779144313000",
        "assist2": "p_1779144312000",
        "details": ""
      },
      {
        "id": "e_1779082343001",
        "type": "goal",
        "period": 2,
        "time": "10:30",
        "teamId": "t_1775579370484",
        "player": "p_1775579857302",
        "assist": "p_1775579860292",
        "assist2": "p_1775579857978",
        "details": ""
      },
      {
        "id": "e_1779082343546",
        "type": "goal",
        "period": 3,
        "time": "05:00",
        "teamId": "1",
        "player": "p_1778425149518",
        "assist": "p_1767082310061",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1779082344019",
        "type": "goal",
        "period": 3,
        "time": "06:00",
        "teamId": "t_1775579370484",
        "player": "p_1775579859505",
        "assist": "p_1775579856558",
        "assist2": "p_1775579861062",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1767082104234",
        "shotsFaced": 33,
        "goalsAgainst": 5,
        "saves": 28
      },
      "awayGoalie": {
        "playerId": "goalie_1775582169664",
        "shotsFaced": 30,
        "goalsAgainst": 6,
        "saves": 24
      }
    }
  },
  "g_1771797944802": {
    "gameId": "g_1771797944802",
    "events": [
      {
        "id": "e_1779679822232",
        "type": "goal",
        "period": 2,
        "time": "11:58",
        "teamId": "4",
        "player": "p_1773774609841",
        "assist": "p_1778475248942",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1779679841879",
        "type": "goal",
        "period": 3,
        "time": "9:48",
        "teamId": "3",
        "player": "p_1772917094310",
        "assist": "p_1772917090874",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_1779679842479",
        "type": "goal",
        "period": 3,
        "time": "12:11",
        "teamId": "4",
        "player": "p_1773774483853",
        "assist": "p_1773774484701",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1773774693729",
        "shotsFaced": 26,
        "goalsAgainst": 1,
        "saves": 25
      },
      "awayGoalie": {
        "playerId": "goalie_ephram_labonville_177914",
        "shotsFaced": 16,
        "goalsAgainst": 2,
        "saves": 14
      }
    }
  },
  "g_1771797945252": {
    "gameId": "g_1771797945252",
    "events": [
      {
        "id": "e_wgff_1",
        "type": "goal",
        "period": 1,
        "time": "03:31",
        "teamId": "t_1775579415800",
        "player": "p_1775591101053",
        "assist": "p_1775591027631",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_wgff_2",
        "type": "penalty",
        "period": 1,
        "time": "03:33",
        "teamId": "t_1775579370484",
        "player": "p_1775579857978",
        "assist": "",
        "assist2": "",
        "details": "Faire trébucher",
        "penaltyMinutes": 2
      },
      {
        "id": "e_wgff_3",
        "type": "goal",
        "period": 1,
        "time": "04:33",
        "teamId": "t_1775579370484",
        "player": "p_1775579857302",
        "assist": "p_christopher_hebert",
        "assist2": "",
        "details": "Powerplay"
      },
      {
        "id": "e_wgff_4",
        "type": "goal",
        "period": 2,
        "time": "05:25",
        "teamId": "t_1775579415800",
        "player": "p_1775591152854",
        "assist": "p_1775591141404",
        "assist2": "",
        "details": "Powerplay"
      },
      {
        "id": "e_wgff_5",
        "type": "penalty",
        "period": 2,
        "time": "10:38",
        "teamId": "t_1775579370484",
        "player": "p_1771962941457",
        "assist": "",
        "assist2": "",
        "details": "Faire trébucher",
        "penaltyMinutes": 2
      },
      {
        "id": "e_wgff_6",
        "type": "goal",
        "period": 2,
        "time": "10:51",
        "teamId": "t_1775579415800",
        "player": "p_1775591101854",
        "assist": "p_1775591028719",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_wgff_7",
        "type": "goal",
        "period": 2,
        "time": "11:29",
        "teamId": "t_1775579415800",
        "player": "p_1775591101854",
        "assist": "p_1775591027631",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_wgff_8",
        "type": "goal",
        "period": 2,
        "time": "14:27",
        "teamId": "t_1775579370484",
        "player": "p_1775579858742",
        "assist": "p_1775579860292",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_wgff_9",
        "type": "goal",
        "period": 3,
        "time": "01:28",
        "teamId": "t_1775579370484",
        "player": "p_1775579860292",
        "assist": "p_1775580097968",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_wgff_10",
        "type": "goal",
        "period": 3,
        "time": "07:12",
        "teamId": "t_1775579370484",
        "player": "p_1775580097968",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_wgff_11",
        "type": "penalty",
        "period": 3,
        "time": "12:45",
        "teamId": "t_1775579370484",
        "player": "p_1775579861062",
        "assist": "",
        "assist2": "",
        "details": "Faire trébucher",
        "penaltyMinutes": 2
      },
      {
        "id": "e_wgff_12",
        "type": "goal",
        "period": 3,
        "time": "14:59",
        "teamId": "t_1775579370484",
        "player": "p_1771962941457",
        "assist": "",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "g1",
        "shotsFaced": 36,
        "goalsAgainst": 5,
        "saves": 31
      },
      "awayGoalie": {
        "playerId": "goalie_1775582169664",
        "shotsFaced": 26,
        "goalsAgainst": 4,
        "saves": 22
      }
    }
  },
  "g_1776044151164": {
    "gameId": "g_1776044151164",
    "events": [
      {
        "id": "e_bj_1",
        "type": "goal",
        "period": 1,
        "time": "08:12",
        "teamId": "1",
        "player": "p_1767082286306",
        "assist": "p_1767082324693",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_bj_2",
        "type": "penalty",
        "period": 1,
        "time": "14:30",
        "teamId": "1",
        "player": "p2",
        "assist": "",
        "assist2": "",
        "details": "Faire trébucher",
        "penaltyMinutes": 2
      },
      {
        "id": "e_bj_3",
        "type": "goal",
        "period": 3,
        "time": "00:28",
        "teamId": "2",
        "player": "p_1771962945887",
        "assist": "p_1771962876661",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_bj_4",
        "type": "goal",
        "period": 3,
        "time": "03:12",
        "teamId": "2",
        "player": "p_1771962876661",
        "assist": "p_1767082325178",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_bj_5",
        "type": "goal",
        "period": 3,
        "time": "07:26",
        "teamId": "2",
        "player": "p_1767082325178",
        "assist": "p_1771962890109",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_bj_6",
        "type": "goal",
        "period": 3,
        "time": "09:50",
        "teamId": "2",
        "player": "p_1771962890109",
        "assist": "p_1771962869757",
        "assist2": "p_1771962945887",
        "details": ""
      },
      {
        "id": "e_bj_7",
        "type": "goal",
        "period": 3,
        "time": "10:37",
        "teamId": "2",
        "player": "p_1771962876661",
        "assist": "p_1771962942416",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_bj_8",
        "type": "goal",
        "period": 3,
        "time": "11:53",
        "teamId": "2",
        "player": "p_1771962945887",
        "assist": "p_1771962869757",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_adam_rizk",
        "shotsFaced": 26,
        "goalsAgainst": 6,
        "saves": 20
      },
      "awayGoalie": {
        "playerId": "goalie_1771963002603",
        "shotsFaced": 28,
        "goalsAgainst": 1,
        "saves": 27
      }
    }
  },
  "g_1771797985096": {
    "gameId": "g_1771797985096",
    "events": [
      {
        "id": "e_g_1771797985096_1",
        "type": "penalty",
        "period": 1,
        "time": "09:20",
        "teamId": "2",
        "player": "p_1771962869757",
        "assist": "",
        "assist2": "",
        "details": "Tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_1771797985096_2",
        "type": "goal",
        "period": 1,
        "time": "12:15",
        "teamId": "2",
        "player": "p_1771962876661",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_1771797985096_3",
        "type": "goal",
        "period": 1,
        "time": "13:58",
        "teamId": "2",
        "player": "p_1771962945887",
        "assist": "p_1771962941457",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_1771797985096_4",
        "type": "goal",
        "period": 2,
        "time": "04:24",
        "teamId": "3",
        "player": "p_1772917091771",
        "assist": "p_1772917204341",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_1771797985096_5",
        "type": "goal",
        "period": 3,
        "time": "01:46",
        "teamId": "2",
        "player": "p_1771962890109",
        "assist": "p_1771962876661",
        "assist2": "p_1771962869757",
        "details": ""
      },
      {
        "id": "e_g_1771797985096_6",
        "type": "goal",
        "period": 3,
        "time": "07:07",
        "teamId": "3",
        "player": "p_1772917089971",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_1771797985096_7",
        "type": "penalty",
        "period": 3,
        "time": "08:07",
        "teamId": "3",
        "player": "p_1772917204341",
        "assist": "",
        "assist2": "",
        "details": "Roughing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_1771797985096_8",
        "type": "goal",
        "period": 3,
        "time": "13:55",
        "teamId": "2",
        "player": "p_1767082325178",
        "assist": "p_1775162084185",
        "assist2": "p_1771962944635",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "g1",
        "shotsFaced": 38,
        "goalsAgainst": 4,
        "saves": 34
      },
      "awayGoalie": {
        "playerId": "goalie_guillaume_leduc",
        "shotsFaced": 20,
        "goalsAgainst": 2,
        "saves": 18
      }
    }
  },
  "g_1771797985623": {
    "gameId": "g_1771797985623",
    "events": [
      {
        "id": "e_g_1771797985623_1",
        "type": "goal",
        "period": 1,
        "time": "01:45",
        "teamId": "t_1775579415800",
        "player": "p_1775591152854",
        "assist": "p_1775591027128",
        "assist2": "p_1775591141404",
        "details": ""
      },
      {
        "id": "e_g_1771797985623_2",
        "type": "goal",
        "period": 1,
        "time": "03:53",
        "teamId": "t_1775579415800",
        "player": "p_1775591152854",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_1771797985623_3",
        "type": "goal",
        "period": 1,
        "time": "11:06",
        "teamId": "t_1775579370484",
        "player": "p_1775582149892",
        "assist": "p_1775580097968",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_1771797985623_4",
        "type": "goal",
        "period": 1,
        "time": "11:45",
        "teamId": "t_1775579415800",
        "player": "p_1775591152854",
        "assist": "p_1775591029324",
        "assist2": "p_1775591141404",
        "details": ""
      },
      {
        "id": "e_g_1771797985623_5",
        "type": "goal",
        "period": 2,
        "time": "03:45",
        "teamId": "t_1775579415800",
        "player": "p_1775591141404",
        "assist": "p_1775591028719",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_1771797985623_6",
        "type": "penalty",
        "period": 2,
        "time": "10:00",
        "teamId": "t_1775579415800",
        "player": "p_1775591101444",
        "assist": "",
        "assist2": "",
        "details": "Major (2 Game Suspension)",
        "penaltyMinutes": 5
      },
      {
        "id": "e_g_1771797985623_7",
        "type": "penalty",
        "period": 2,
        "time": "10:00",
        "teamId": "t_1775579370484",
        "player": "p_1775579861062",
        "assist": "",
        "assist2": "",
        "details": "Major (2 Game Suspension)",
        "penaltyMinutes": 5
      },
      {
        "id": "e_g_1771797985623_8",
        "type": "goal",
        "period": 2,
        "time": "11:30",
        "teamId": "t_1775579415800",
        "player": "p_1775591152854",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_1771797985623_9",
        "type": "goal",
        "period": 3,
        "time": "02:45",
        "teamId": "t_1775579370484",
        "player": "p_1775579856558",
        "assist": "p_1771962941457",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_1771797985623_10",
        "type": "goal",
        "period": 3,
        "time": "06:10",
        "teamId": "t_1775579370484",
        "player": "p_1775582149892",
        "assist": "p_1775579860292",
        "assist2": "p_1775579857302",
        "details": ""
      },
      {
        "id": "e_g_1771797985623_11",
        "type": "goal",
        "period": 3,
        "time": "06:55",
        "teamId": "t_1775579370484",
        "player": "p_1775579857302",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_1771797985623_12",
        "type": "goal",
        "period": 3,
        "time": "11:08",
        "teamId": "t_1775579370484",
        "player": "p_1775579856558",
        "assist": "p_1775579857302",
        "assist2": "p_1771962941457",
        "details": ""
      },
      {
        "id": "e_g_1771797985623_13",
        "type": "goal",
        "period": 3,
        "time": "12:35",
        "teamId": "t_1775579370484",
        "player": "p_1775579857302",
        "assist": "p_1775579860292",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_1771797985623_14",
        "type": "goal",
        "period": 3,
        "time": "14:30",
        "teamId": "t_1775579415800",
        "player": "p_1775591027631",
        "assist": "p_1775591141404",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "g1",
        "shotsFaced": 28,
        "goalsAgainst": 6,
        "saves": 22
      },
      "awayGoalie": {
        "playerId": "goalie_1775582169664",
        "shotsFaced": 28,
        "goalsAgainst": 6,
        "saves": 22
      }
    }
  },
  "g_1776044151738": {
    "gameId": "g_1776044151738",
    "events": [
      {
        "id": "e_g_1776044151738_1",
        "type": "penalty",
        "period": 1,
        "time": "03:25",
        "teamId": "4",
        "player": "p_steven_croteau",
        "assist": "",
        "assist2": "",
        "details": "Holding",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_1776044151738_2",
        "type": "goal",
        "period": 1,
        "time": "14:55",
        "teamId": "1",
        "player": "p_1767082323831",
        "assist": "p4",
        "assist2": "p1",
        "details": ""
      },
      {
        "id": "e_g_1776044151738_3",
        "type": "goal",
        "period": 2,
        "time": "02:25",
        "teamId": "1",
        "player": "p_vincent_boulerice",
        "assist": "p4",
        "assist2": "p_1767082310061",
        "details": ""
      },
      {
        "id": "e_g_1776044151738_4",
        "type": "goal",
        "period": 2,
        "time": "07:54",
        "teamId": "1",
        "player": "p_vincent_boulerice",
        "assist": "p_xavier_lussier",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_1776044151738_5",
        "type": "goal",
        "period": 2,
        "time": "12:04",
        "teamId": "1",
        "player": "p_xavier_lussier",
        "assist": "p_vincent_boulerice",
        "assist2": "p2",
        "details": ""
      },
      {
        "id": "e_g_1776044151738_6",
        "type": "goal",
        "period": 2,
        "time": "03:23",
        "teamId": "4",
        "player": "p_1773774488345",
        "assist": "p_1773774483853",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_1776044151738_7",
        "type": "goal",
        "period": 3,
        "time": "03:20",
        "teamId": "4",
        "player": "p_1773774483853",
        "assist": "p_1773774488345",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_1776044151738_8",
        "type": "goal",
        "period": 3,
        "time": "04:08",
        "teamId": "4",
        "player": "p_1773774488345",
        "assist": "p_cedric_grenier",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_1776044151738_9",
        "type": "goal",
        "period": 3,
        "time": "12:36",
        "teamId": "4",
        "player": "p_justin_grenier_redlight",
        "assist": "p_1773774483853",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1773774693729",
        "shotsFaced": 34,
        "goalsAgainst": 4,
        "saves": 30
      },
      "awayGoalie": {
        "playerId": "g1",
        "shotsFaced": 27,
        "goalsAgainst": 4,
        "saves": 23
      }
    }
  },
  "g_20260621_1": {
    "gameId": "g_20260621_1",
    "events": [
      {
        "id": "e_g_20260621_1_wg_1",
        "type": "goal",
        "period": 1,
        "time": "14:51",
        "teamId": "t_1775579370484",
        "player": "p_1775579857302",
        "assist": "",
        "assist2": "p_1775579860292",
        "details": ""
      },
      {
        "id": "e_g_20260621_1_mh_1",
        "type": "goal",
        "period": 1,
        "time": "04:12",
        "teamId": "3",
        "player": "p_1772917205487",
        "assist": "p_1772917204341",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260621_1_mh_2",
        "type": "goal",
        "period": 1,
        "time": "05:00",
        "teamId": "3",
        "player": "p_1772917089971",
        "assist": "p_1772917065337",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260621_1_mh_3",
        "type": "goal",
        "period": 1,
        "time": "10:25",
        "teamId": "3",
        "player": "p_1772917065337",
        "assist": "p_1772917089971",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260621_1_mh_4",
        "type": "goal",
        "period": 1,
        "time": "11:36",
        "teamId": "3",
        "player": "p_1772917093420",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260621_1_mh_5",
        "type": "goal",
        "period": 1,
        "time": "13:02",
        "teamId": "3",
        "player": "p_1772917094310",
        "assist": "p_1772917204341",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260621_1_wg_2",
        "type": "goal",
        "period": 2,
        "time": "02:53",
        "teamId": "t_1775579370484",
        "player": "p_1775579858742",
        "assist": "p_1775579857302",
        "assist2": "p_1771962941457",
        "details": ""
      },
      {
        "id": "e_g_20260621_1_wg_3",
        "type": "goal",
        "period": 2,
        "time": "05:07",
        "teamId": "t_1775579370484",
        "player": "p_steven_croteau",
        "assist": "p_1775579856558",
        "assist2": "p_1775579859505",
        "details": ""
      },
      {
        "id": "e_g_20260621_1_wg_4",
        "type": "goal",
        "period": 2,
        "time": "07:45",
        "teamId": "t_1775579370484",
        "player": "p_1775579857302",
        "assist": "p_1775579860292",
        "assist2": "p_1775579858742",
        "details": ""
      },
      {
        "id": "e_g_20260621_1_mh_6",
        "type": "goal",
        "period": 2,
        "time": "14:33",
        "teamId": "3",
        "player": "p_1772917094310",
        "assist": "p_1772917065337",
        "assist2": "",
        "details": "Powerplay"
      },
      {
        "id": "e_g_20260621_1_wg_p1",
        "type": "penalty",
        "period": 2,
        "time": "13:50",
        "teamId": "t_1775579370484",
        "player": "p_1775579857978",
        "details": "Accrocher",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260621_1_wg_5",
        "type": "goal",
        "period": 3,
        "time": "02:35",
        "teamId": "t_1775579370484",
        "player": "p_1775579856558",
        "assist": "p_1775579857978",
        "assist2": "p_1771962941457",
        "details": ""
      },
      {
        "id": "e_g_20260621_1_mh_7",
        "type": "goal",
        "period": 3,
        "time": "04:22",
        "teamId": "3",
        "player": "p_1772917094310",
        "assist": "p_1772917204341",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260621_1_mh_8",
        "type": "goal",
        "period": 3,
        "time": "06:16",
        "teamId": "3",
        "player": "p_1772917204341",
        "assist": "p_1772917094310",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260621_1_mh_p1",
        "type": "penalty",
        "period": 3,
        "time": "13:01",
        "teamId": "3",
        "player": "p_1772917065337",
        "details": "Interference",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260621_1_wg_6",
        "type": "goal",
        "period": 3,
        "time": "12:11",
        "teamId": "t_1775579370484",
        "player": "p_1775579857978",
        "assist": "p_1775579857302",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260621_1_mh_9",
        "type": "goal",
        "period": 3,
        "time": "14:59",
        "teamId": "3",
        "player": "p_1772917204934",
        "assist": "p_1772917205487",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1775582169664",
        "shotsFaced": 25,
        "goalsAgainst": 9,
        "saves": 16
      },
      "awayGoalie": {
        "playerId": "goalie_1776783555439",
        "shotsFaced": 20,
        "goalsAgainst": 6,
        "saves": 14
      }
    }
  },
  "g_20260621_2": {
    "gameId": "g_20260621_2",
    "events": [
      {
        "id": "e_g_20260621_2_g2",
        "type": "goal",
        "period": 1,
        "time": "06:18",
        "teamId": "1",
        "player": "p_1767082286306",
        "assist": "p_1767082323831",
        "assist2": "p_1767082324693",
        "details": ""
      },
      {
        "id": "e_g_20260621_2_g1",
        "type": "goal",
        "period": 1,
        "time": "08:42",
        "teamId": "t_1775579415800",
        "player": "p_1775591152854",
        "assist": "p_1775591029324",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260621_2_p1",
        "type": "penalty",
        "period": 1,
        "time": "11:45",
        "teamId": "1",
        "player": "p_1767082286306",
        "details": "Faire trébucher",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260621_2_p2",
        "type": "penalty",
        "period": 2,
        "time": "03:18",
        "teamId": "1",
        "player": "p2",
        "details": "Accrocher",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260621_2_g3",
        "type": "goal",
        "period": 2,
        "time": "11:44",
        "teamId": "1",
        "player": "p4",
        "assist": "p1",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260621_2_p3",
        "type": "penalty",
        "period": 3,
        "time": "01:56",
        "teamId": "1",
        "player": "p_1767082302464",
        "details": "Faire trébucher",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260621_2_g4",
        "type": "goal",
        "period": 3,
        "time": "03:52",
        "teamId": "t_1775579415800",
        "player": "p_1775591027128",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260621_2_p4",
        "type": "penalty",
        "period": 3,
        "time": "05:45",
        "teamId": "t_1775579415800",
        "player": "p_1775591101854",
        "details": "Coup à la tête",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260621_2_g5",
        "type": "goal",
        "period": 3,
        "time": "08:29",
        "teamId": "t_1775579415800",
        "player": "p_1775591029324",
        "assist": "p_1775591101053",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260621_2_g6",
        "type": "goal",
        "period": 3,
        "time": "09:56",
        "teamId": "t_1775579415800",
        "player": "p_1775591152854",
        "assist": "p_1775591141404",
        "assist2": "p_1775591029324",
        "details": ""
      },
      {
        "id": "e_g_20260621_2_g7",
        "type": "goal",
        "period": 3,
        "time": "13:58",
        "teamId": "t_1775579415800",
        "player": "p_1775591028160",
        "assist": "",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1767082104234",
        "shotsFaced": 18,
        "goalsAgainst": 5,
        "saves": 13
      },
      "awayGoalie": {
        "playerId": "g1",
        "shotsFaced": 30,
        "goalsAgainst": 2,
        "saves": 28
      }
    }
  },
  "g_20260621_3": {
    "gameId": "g_20260621_3",
    "events": [
      {
        "id": "e_g_20260621_3_p1",
        "type": "penalty",
        "period": 2,
        "time": "09:45",
        "teamId": "4",
        "player": "p_1773774610374",
        "details": "Tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260621_3_g1",
        "type": "goal",
        "period": 2,
        "time": "12:52",
        "teamId": "4",
        "player": "p_1773774485424",
        "assist": "p_1773774486160",
        "assist2": "p_1773774313607",
        "details": ""
      },
      {
        "id": "e_g_20260621_3_g2",
        "type": "goal",
        "period": 3,
        "time": "01:07",
        "teamId": "4",
        "player": "p_1773774610374",
        "assist": "p_1773774488345",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260621_3_g3",
        "type": "goal",
        "period": 3,
        "time": "03:25",
        "teamId": "2",
        "player": "p_1771962945887",
        "assist": "p_1771962869757",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260621_3_p2",
        "type": "penalty",
        "period": 3,
        "time": "07:20",
        "teamId": "4",
        "player": "p_1773774486160",
        "details": "Hooking",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260621_3_g4",
        "type": "goal",
        "period": 3,
        "time": "14:53",
        "teamId": "4",
        "player": "p_1773774484701",
        "assist": "p_1773774483853",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1773774693729",
        "shotsFaced": 23,
        "goalsAgainst": 1,
        "saves": 22
      },
      "awayGoalie": {
        "playerId": "goalie_1771963002603",
        "shotsFaced": 21,
        "goalsAgainst": 3,
        "saves": 18
      }
    }
  },
  "g_20260628_1": {
    "gameId": "g_20260628_1",
    "events": [
      {
        "id": "e_g_20260628_1_w1",
        "type": "goal",
        "period": 1,
        "time": "3:30",
        "teamId": "t_1775579370484",
        "player": "p_1775579859505",
        "assist": "p_1775579857302",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260628_1_w2",
        "type": "goal",
        "period": 1,
        "time": "4:15",
        "teamId": "t_1775579370484",
        "player": "p_1775579859505",
        "assist": "p_1775582149892",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260628_1_w3",
        "type": "goal",
        "period": 1,
        "time": "10:17",
        "teamId": "t_1775579370484",
        "player": "p_1775582149892",
        "assist": "p_1775579857978",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260628_1_w4",
        "type": "goal",
        "period": 1,
        "time": "14:30",
        "teamId": "t_1775579370484",
        "player": "p_1775579857978",
        "assist": "p_1775579859505",
        "assist2": "p_1775580097968",
        "details": ""
      },
      {
        "id": "e_g_20260628_1_w5",
        "type": "goal",
        "period": 2,
        "time": "3:02",
        "teamId": "t_1775579370484",
        "player": "p_1775579859505",
        "assist": "p_1775579858742",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260628_1_w6",
        "type": "goal",
        "period": 2,
        "time": "4:52",
        "teamId": "t_1775579370484",
        "player": "p_1775579857302",
        "assist": "p_1775580097968",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260628_1_86_1",
        "type": "goal",
        "period": 2,
        "time": "6:25",
        "teamId": "6",
        "player": "p_alexandre_beaudry_178001",
        "assist": "p_jordan_tanguay_sub",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260628_1_w7",
        "type": "goal",
        "period": 2,
        "time": "12:08",
        "teamId": "t_1775579370484",
        "player": "p_1775579857302",
        "assist": "p_1775579860292",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260628_1_86_2",
        "type": "goal",
        "period": 2,
        "time": "14:45",
        "teamId": "6",
        "player": "p_william_doyle_178006",
        "assist": "p_alexandre_stefanson_178002",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260628_1_w8",
        "type": "goal",
        "period": 3,
        "time": "5:23",
        "teamId": "t_1775579370484",
        "player": "p_1775579858742",
        "assist": "p_1775579859505",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260628_1_w9",
        "type": "goal",
        "period": 3,
        "time": "7:55",
        "teamId": "t_1775579370484",
        "player": "p_1775579857302",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260628_1_86_3",
        "type": "goal",
        "period": 3,
        "time": "9:25",
        "teamId": "6",
        "player": "p_alexandre_beaudry_178001",
        "assist": "p_joshua_sylvain",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260628_1_w10",
        "type": "goal",
        "period": 3,
        "time": "13:25",
        "teamId": "t_1775579370484",
        "player": "p_1775579858742",
        "assist": "p_1775579860292",
        "assist2": "p_1767082325178",
        "details": ""
      },
      {
        "id": "e_g_20260628_1_86_4",
        "type": "goal",
        "period": 3,
        "time": "14:15",
        "teamId": "6",
        "player": "p_alexandre_beaudry_178001",
        "assist": "p_joshua_sylvain",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_ephram_labonville_177914",
        "shotsFaced": 33,
        "goalsAgainst": 10,
        "saves": 23
      },
      "awayGoalie": {
        "playerId": "goalie_1775582169664",
        "shotsFaced": 24,
        "goalsAgainst": 4,
        "saves": 20
      }
    }
  },
  "g_20260628_2": {
    "gameId": "g_20260628_2",
    "events": [
      {
        "id": "e_g_20260628_2_p1",
        "type": "penalty",
        "period": 1,
        "time": "6:15",
        "teamId": "t_1775579415800",
        "player": "p_owen_thompson_sub",
        "details": "Hooking",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260628_2_p2",
        "type": "penalty",
        "period": 1,
        "time": "8:35",
        "teamId": "t_1775579415800",
        "player": "p_1775591027128",
        "details": "Tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260628_2_g1",
        "type": "goal",
        "period": 1,
        "time": "12:03",
        "teamId": "3",
        "player": "p_1772917204341",
        "assist": "p_1772917089971",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260628_2_g2",
        "type": "goal",
        "period": 2,
        "time": "3:00",
        "teamId": "3",
        "player": "p_1772917094310",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260628_2_p3",
        "type": "penalty",
        "period": 2,
        "time": "6:24",
        "teamId": "3",
        "player": "p_1772917093420",
        "details": "Tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260628_2_p4",
        "type": "penalty",
        "period": 3,
        "time": "15:00",
        "teamId": "3",
        "player": "p_1772917204341",
        "details": "Major penalty for fighting (2 Game Suspension)",
        "penaltyMinutes": 5
      },
      {
        "id": "e_g_20260628_2_p5",
        "type": "penalty",
        "period": 3,
        "time": "15:00",
        "teamId": "3",
        "player": "p_1772917092637",
        "details": "Major penalty for fighting (2 Game Suspension)",
        "penaltyMinutes": 5
      },
      {
        "id": "e_g_20260628_2_p6",
        "type": "penalty",
        "period": 3,
        "time": "15:00",
        "teamId": "3",
        "player": "p_1772917091771",
        "details": "Major penalty for fighting (5 Game Suspension)",
        "penaltyMinutes": 5
      },
      {
        "id": "e_g_20260628_2_p7",
        "type": "penalty",
        "period": 3,
        "time": "15:00",
        "teamId": "3",
        "player": "p_1772917065337",
        "details": "Roughing (1 Game Suspension)",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260628_2_p8",
        "type": "penalty",
        "period": 3,
        "time": "15:00",
        "teamId": "t_1775579415800",
        "player": "p_owen_thompson_sub",
        "details": "Boarding and violating safety guidelines (Suspended for remainder of season)",
        "penaltyMinutes": 5
      },
      {
        "id": "e_g_20260628_2_p9",
        "type": "penalty",
        "period": 3,
        "time": "15:00",
        "teamId": "t_1775579415800",
        "player": "p_1775591028719",
        "details": "Major penalty for fighting and violating safety guidelines (Suspended for remainder of season)",
        "penaltyMinutes": 5
      },
      {
        "id": "e_g_20260628_2_p10",
        "type": "penalty",
        "period": 3,
        "time": "15:00",
        "teamId": "t_1775579415800",
        "player": "p_1775591101854",
        "details": "Major penalty for fighting and violating safety guidelines (5 Game Suspension)",
        "penaltyMinutes": 5
      },
      {
        "id": "e_g_20260628_2_p11",
        "type": "penalty",
        "period": 3,
        "time": "15:00",
        "teamId": "t_1775579415800",
        "player": "p_1775591101444",
        "details": "Major penalty for fighting and second offence (6 Game Suspension)",
        "penaltyMinutes": 5
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "g1",
        "shotsFaced": 19,
        "goalsAgainst": 2,
        "saves": 17
      },
      "awayGoalie": {
        "playerId": "goalie_1776783555439",
        "shotsFaced": 9,
        "goalsAgainst": 0,
        "saves": 9
      }
    }
  },
  "g_20260628_3": {
    "gameId": "g_20260628_3",
    "events": [
      {
        "id": "e_g_20260628_3_1",
        "type": "goal",
        "period": 1,
        "time": "05:39",
        "teamId": "1",
        "player": "p_1767082286306",
        "assist": "p3",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260628_3_2",
        "type": "goal",
        "period": 1,
        "time": "06:48",
        "teamId": "5",
        "player": "p_louis_charle_lavoie",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260628_3_3",
        "type": "goal",
        "period": 1,
        "time": "08:59",
        "teamId": "1",
        "player": "p_1767082317648",
        "assist": "p3",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260628_3_4",
        "type": "goal",
        "period": 1,
        "time": "13:58",
        "teamId": "5",
        "player": "p_xavier_ladouceur",
        "assist": "p_1775579857302",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260628_3_5",
        "type": "goal",
        "period": 2,
        "time": "01:59",
        "teamId": "5",
        "player": "p_xavier_ladouceur",
        "assist": "p_louis_charle_lavoie",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260628_3_6",
        "type": "goal",
        "period": 2,
        "time": "08:18",
        "teamId": "1",
        "player": "p4",
        "assist": "p2",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260628_3_7",
        "type": "goal",
        "period": 3,
        "time": "06:37",
        "teamId": "5",
        "player": "p_1775579857302",
        "assist": "p_louis_charle_lavoie",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260628_3_8",
        "type": "goal",
        "period": 3,
        "time": "07:37",
        "teamId": "5",
        "player": "p_louis_charle_lavoie",
        "assist": "p_1775579857302",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260628_3_9",
        "type": "goal",
        "period": 3,
        "time": "10:18",
        "teamId": "1",
        "player": "p_1767082302464",
        "assist": "p_1767082317648",
        "assist2": "p_1767082310061",
        "details": ""
      },
      {
        "id": "e_g_20260628_3_10",
        "type": "goal",
        "period": 3,
        "time": "14:27",
        "teamId": "5",
        "player": "p_xavier_ladouceur",
        "assist": "",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_mathy_tessier",
        "shotsFaced": 35,
        "goalsAgainst": 4,
        "saves": 31
      },
      "awayGoalie": {
        "playerId": "goalie_1767082104234",
        "shotsFaced": 32,
        "goalsAgainst": 6,
        "saves": 26
      }
    }
  },
  "g_20260628_4": {
    "gameId": "g_20260628_4",
    "events": [
      {
        "id": "e_g_20260628_4_j1",
        "type": "goal",
        "period": 1,
        "time": "05:07",
        "teamId": "2",
        "player": "p_1771962945887",
        "assist": "p_1771962944635",
        "assist2": "p_xavier_normand_178001",
        "details": ""
      },
      {
        "id": "e_g_20260628_4_r1",
        "type": "goal",
        "period": 2,
        "time": "05:22",
        "teamId": "4",
        "player": "p_1773774313607",
        "assist": "p_1773774483853",
        "assist2": "p_1773774610374",
        "details": ""
      },
      {
        "id": "e_g_20260628_4_j2",
        "type": "goal",
        "period": 2,
        "time": "07:07",
        "teamId": "2",
        "player": "p_1779046291797",
        "assist": "p_1771962869757",
        "assist2": "p_1771962945887",
        "details": ""
      },
      {
        "id": "e_g_20260628_4_j3",
        "type": "goal",
        "period": 2,
        "time": "09:57",
        "teamId": "2",
        "player": "p_1771962945887",
        "assist": "p_1771962869757",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260628_4_p1",
        "type": "penalty",
        "period": 2,
        "time": "11:12",
        "teamId": "2",
        "player": "p_1771962944635",
        "details": "slashing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260628_4_r2",
        "type": "goal",
        "period": 3,
        "time": "02:59",
        "teamId": "4",
        "player": "p_1773774313607",
        "assist": "p_1773774484701",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260628_4_r3",
        "type": "goal",
        "period": 3,
        "time": "04:55",
        "teamId": "4",
        "player": "p_1773774313607",
        "assist": "p_1773774484701",
        "assist2": "p_1773774487631",
        "details": ""
      },
      {
        "id": "e_g_20260628_4_j4",
        "type": "goal",
        "period": 3,
        "time": "09:31",
        "teamId": "2",
        "player": "p_1771962890109",
        "assist": "p_1771962876661",
        "assist2": "p_1779046291797",
        "details": ""
      },
      {
        "id": "e_g_20260628_4_r4",
        "type": "goal",
        "period": 3,
        "time": "11:52",
        "teamId": "4",
        "player": "p_1773774486881",
        "assist": "p_1773774609841",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1773774693729",
        "shotsFaced": 27,
        "goalsAgainst": 4,
        "saves": 23
      },
      "awayGoalie": {
        "playerId": "goalie_1771963002603",
        "shotsFaced": 26,
        "goalsAgainst": 4,
        "saves": 22
      }
    }
  },
  "g_20260705_1": {
    "gameId": "g_20260705_1",
    "events": [
      {
        "id": "e_g_20260705_1_1",
        "type": "goal",
        "period": 1,
        "time": "06:10",
        "teamId": "5",
        "player": "p_thom_cusson",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260705_1_2",
        "type": "goal",
        "period": 1,
        "time": "06:54",
        "teamId": "5",
        "player": "p_maxime_lavoie",
        "assist": "p_xavier_ladouceur",
        "assist2": "p_thom_cusson",
        "details": ""
      },
      {
        "id": "e_g_20260705_1_3",
        "type": "goal",
        "period": 1,
        "time": "12:43",
        "teamId": "5",
        "player": "p_maxime_lavoie",
        "assist": "p_thom_cusson",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260705_1_4",
        "type": "goal",
        "period": 1,
        "time": "14:24",
        "teamId": "5",
        "player": "p_thom_cusson",
        "assist": "p_maxime_lavoie",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260705_1_5",
        "type": "goal",
        "period": 2,
        "time": "03:45",
        "teamId": "5",
        "player": "p_shahin_ouest",
        "assist": "p_thom_cusson",
        "assist2": "p_michael_stejmann_sub",
        "details": ""
      },
      {
        "id": "e_g_20260705_1_6",
        "type": "goal",
        "period": 2,
        "time": "05:26",
        "teamId": "5",
        "player": "p_michael_stejmann_sub",
        "assist": "p_thom_cusson",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260705_1_7",
        "type": "goal",
        "period": 2,
        "time": "10:35",
        "teamId": "5",
        "player": "p_xavier_ladouceur",
        "assist": "p_anthony_thibeault",
        "assist2": "p_1775579857302",
        "details": ""
      },
      {
        "id": "e_g_20260705_1_8",
        "type": "goal",
        "period": 2,
        "time": "14:55",
        "teamId": "5",
        "player": "p_thom_cusson",
        "assist": "p_anthony_thibeault",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260705_1_9",
        "type": "goal",
        "period": 3,
        "time": "05:04",
        "teamId": "5",
        "player": "p_alexis_lachance",
        "assist": "p_thom_cusson",
        "assist2": "p_anthony_thibeault",
        "details": ""
      },
      {
        "id": "e_g_20260705_1_10",
        "type": "penalty",
        "period": 3,
        "time": "06:52",
        "teamId": "5",
        "player": "p_alexis_lachance",
        "details": "slashing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260705_1_11",
        "type": "goal",
        "period": 3,
        "time": "14:40",
        "teamId": "5",
        "player": "p_xavier_ladouceur",
        "assist": "p_anthony_thibeault",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_ephram_labonville_177914",
        "shotsFaced": 37,
        "goalsAgainst": 10,
        "saves": 27
      },
      "awayGoalie": {
        "playerId": "goalie_mathy_tessier",
        "shotsFaced": 12,
        "goalsAgainst": 0,
        "saves": 12
      }
    }
  },
  "g_20260705_2": {
    "gameId": "g_20260705_2",
    "events": [
      {
        "id": "e_g_20260705_2_1",
        "type": "goal",
        "period": 1,
        "time": "06:15",
        "teamId": "t_1775579370484",
        "player": "p_1775579859505",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260705_2_2",
        "type": "goal",
        "period": 1,
        "time": "08:45",
        "teamId": "t_1775579370484",
        "player": "p_1775579857302",
        "assist": "p_1775579860292",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260705_2_3",
        "type": "goal",
        "period": 1,
        "time": "11:52",
        "teamId": "t_1775579370484",
        "player": "p_1775579857302",
        "assist": "p_mathis_maurice_sub",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260705_2_4",
        "type": "goal",
        "period": 1,
        "time": "12:22",
        "teamId": "3",
        "player": "p_1772917089971",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260705_2_5",
        "type": "penalty",
        "period": 1,
        "time": "00:00",
        "teamId": "3",
        "player": "p_1772917093420",
        "details": "tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260705_2_6",
        "type": "goal",
        "period": 2,
        "time": "06:13",
        "teamId": "3",
        "player": "p_1772917205487",
        "assist": "p_jonathan_michetti_sub",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260705_2_7",
        "type": "goal",
        "period": 2,
        "time": "10:17",
        "teamId": "3",
        "player": "p_1772917090874",
        "assist": "p_1772917089971",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260705_2_8",
        "type": "goal",
        "period": 2,
        "time": "11:15",
        "teamId": "3",
        "player": "p_cedric_gagner_sub",
        "assist": "p_mathys_palin_sub",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260705_2_9",
        "type": "goal",
        "period": 2,
        "time": "14:10",
        "teamId": "t_1775579370484",
        "player": "p_1775579858742",
        "assist": "p_1775580097968",
        "assist2": "p_christopher_hebert",
        "details": ""
      },
      {
        "id": "e_g_20260705_2_10",
        "type": "goal",
        "period": 3,
        "time": "01:10",
        "teamId": "3",
        "player": "p_mathys_palin_sub",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260705_2_11",
        "type": "goal",
        "period": 3,
        "time": "08:45",
        "teamId": "t_1775579370484",
        "player": "p_1775579856558",
        "assist": "p_1775579859505",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260705_2_12",
        "type": "goal",
        "period": 3,
        "time": "09:39",
        "teamId": "3",
        "player": "p_1772917089971",
        "assist": "p_cedric_gagner_sub",
        "assist2": "p_1772917205487",
        "details": ""
      },
      {
        "id": "e_g_20260705_2_13",
        "type": "goal",
        "period": 3,
        "time": "14:50",
        "teamId": "3",
        "player": "p_1772917089971",
        "assist": "",
        "assist2": "",
        "details": "Empty Net"
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1776783555439",
        "shotsFaced": 20,
        "goalsAgainst": 5,
        "saves": 15
      },
      "awayGoalie": {
        "playerId": "goalie_1775582169664",
        "shotsFaced": 23,
        "goalsAgainst": 6,
        "saves": 17
      }
    }
  },
  "g_20260705_3": {
    "gameId": "g_20260705_3",
    "events": [
      {
        "id": "e_g_20260705_3_3",
        "type": "penalty",
        "period": 1,
        "time": "05:00",
        "teamId": "t_1775579415800",
        "player": "p_1775591029324",
        "details": "Coup à la tête",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260705_3_2",
        "type": "goal",
        "period": 1,
        "time": "07:13",
        "teamId": "t_1775579415800",
        "player": "p_lowan_linstrom_sub",
        "assist": "p_1775591027128",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260705_3_1",
        "type": "goal",
        "period": 1,
        "time": "10:35",
        "teamId": "2",
        "player": "p_1767082325178",
        "assist": "p_1771962876661",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260705_3_4",
        "type": "goal",
        "period": 2,
        "time": "04:23",
        "teamId": "2",
        "player": "p_1771962945887",
        "assist": "p_1771962869757",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260705_3_6",
        "type": "goal",
        "period": 2,
        "time": "08:50",
        "teamId": "2",
        "player": "p_1775162084185",
        "assist": "p_1771962869757",
        "assist2": "p_1771962944635",
        "details": ""
      },
      {
        "id": "e_g_20260705_3_5",
        "type": "goal",
        "period": 2,
        "time": "09:40",
        "teamId": "t_1775579415800",
        "player": "p_joshua_forbes_sub",
        "assist": "p_1775591152854",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260705_3_7",
        "type": "goal",
        "period": 3,
        "time": "08:20",
        "teamId": "t_1775579415800",
        "player": "p_1775591152854",
        "assist": "p_1775591027128",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260705_3_8",
        "type": "goal",
        "period": 3,
        "time": "09:18",
        "teamId": "2",
        "player": "p_1771962945887",
        "assist": "p_1771962943297",
        "assist2": "p_1775162084185",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1771963002603",
        "shotsFaced": 20,
        "goalsAgainst": 3,
        "saves": 17
      },
      "awayGoalie": {
        "playerId": "g1",
        "shotsFaced": 36,
        "goalsAgainst": 4,
        "saves": 32
      }
    }
  },
  "g_20260705_4": {
    "gameId": "g_20260705_4",
    "events": [
      {
        "id": "e_g_20260705_4_1",
        "type": "penalty",
        "period": 1,
        "time": "04:35",
        "teamId": "1",
        "player": "p_1767082302464",
        "details": "Slash",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260705_4_2",
        "type": "goal",
        "period": 1,
        "time": "10:35",
        "teamId": "1",
        "player": "p_1767082324693",
        "assist": "p3",
        "assist2": "p1",
        "details": ""
      },
      {
        "id": "e_g_20260705_4_3",
        "type": "goal",
        "period": 1,
        "time": "12:45",
        "teamId": "4",
        "player": "p_1773774483853",
        "assist": "p_1773774313607",
        "assist2": "p_1773774609841",
        "details": ""
      },
      {
        "id": "e_g_20260705_4_4",
        "type": "goal",
        "period": 1,
        "time": "13:55",
        "teamId": "1",
        "player": "p_1767082323831",
        "assist": "p_1767082286306",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260705_4_5",
        "type": "goal",
        "period": 2,
        "time": "06:15",
        "teamId": "1",
        "player": "p_1767082317648",
        "assist": "p2",
        "assist2": "p1",
        "details": ""
      },
      {
        "id": "e_g_20260705_4_6",
        "type": "goal",
        "period": 2,
        "time": "12:19",
        "teamId": "1",
        "player": "p_1767082286306",
        "assist": "p1",
        "assist2": "p_1767082310061",
        "details": ""
      },
      {
        "id": "e_g_20260705_4_7",
        "type": "goal",
        "period": 2,
        "time": "13:58",
        "teamId": "1",
        "player": "p_1767082323831",
        "assist": "p_1767082324693",
        "assist2": "p_1767082310061",
        "details": ""
      },
      {
        "id": "e_g_20260705_4_8",
        "type": "goal",
        "period": 2,
        "time": "14:58",
        "teamId": "4",
        "player": "p_1773774485424",
        "assist": "p_1773774484701",
        "assist2": "p_1773774483853",
        "details": ""
      },
      {
        "id": "e_g_20260705_4_9",
        "type": "goal",
        "period": 3,
        "time": "03:15",
        "teamId": "4",
        "player": "p_1773774485424",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260705_4_10",
        "type": "goal",
        "period": 3,
        "time": "10:58",
        "teamId": "4",
        "player": "p_1773774483853",
        "assist": "p_1773774485424",
        "assist2": "p_1773774484701",
        "details": ""
      },
      {
        "id": "e_g_20260705_4_11",
        "type": "goal",
        "period": 3,
        "time": "13:22",
        "teamId": "1",
        "player": "p_1767082323831",
        "assist": "p1",
        "assist2": "p_1767082324693",
        "details": ""
      },
      {
        "id": "e_g_20260705_4_12",
        "type": "goal",
        "period": 3,
        "time": "14:10",
        "teamId": "1",
        "player": "p_1767082286306",
        "assist": "p_1767082324693",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1767082104234",
        "shotsFaced": 30,
        "goalsAgainst": 4,
        "saves": 26
      },
      "awayGoalie": {
        "playerId": "goalie_1773774693729",
        "shotsFaced": 32,
        "goalsAgainst": 7,
        "saves": 25
      }
    }
  },
  "g_20260712_1": {
    "gameId": "g_20260712_1",
    "events": [
      {
        "id": "e_g_20260712_1_g1",
        "type": "goal",
        "period": 1,
        "time": "10:30",
        "teamId": "6",
        "player": "p_dylan_molinaro_sub",
        "assist": "p3",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260712_1_g2",
        "type": "goal",
        "period": 2,
        "time": "12:05",
        "teamId": "6",
        "player": "p_dylan_molinaro_sub",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260712_1_g3",
        "type": "goal",
        "period": 3,
        "time": "07:30",
        "teamId": "6",
        "player": "p_dylan_molinaro_sub",
        "assist": "p_alexandre_stefanson_178002",
        "assist2": "p_vincent_belanger_178003",
        "details": ""
      },
      {
        "id": "e_g_20260712_1_g4",
        "type": "goal",
        "period": 1,
        "time": "06:20",
        "teamId": "t_1775579370484",
        "player": "p_1775579857302",
        "assist": "p_1775579858742",
        "assist2": "p_1775579860292",
        "details": ""
      },
      {
        "id": "e_g_20260712_1_g5",
        "type": "goal",
        "period": 1,
        "time": "06:55",
        "teamId": "t_1775579370484",
        "player": "p_1775579861062",
        "assist": "p_1775579856558",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260712_1_g6",
        "type": "goal",
        "period": 1,
        "time": "13:50",
        "teamId": "t_1775579370484",
        "player": "p_1775579859505",
        "assist": "p_1775580097968",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260712_1_g7",
        "type": "goal",
        "period": 2,
        "time": "09:20",
        "teamId": "t_1775579370484",
        "player": "p_1775579857302",
        "assist": "p_1775579858742",
        "assist2": "p_1775579860292",
        "details": ""
      },
      {
        "id": "e_g_20260712_1_g8",
        "type": "goal",
        "period": 3,
        "time": "01:00",
        "teamId": "t_1775579370484",
        "player": "p_1775579857302",
        "assist": "p_1775579858742",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260712_1_g9",
        "type": "goal",
        "period": 3,
        "time": "03:50",
        "teamId": "t_1775579370484",
        "player": "p_1767082325178",
        "assist": "p_1775579856558",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260712_1_g10",
        "type": "goal",
        "period": 3,
        "time": "13:50",
        "teamId": "t_1775579370484",
        "player": "p_1775579857302",
        "assist": "p_1775579858742",
        "assist2": "p_1775579860292",
        "details": ""
      },
      {
        "id": "e_g_20260712_1_g11",
        "type": "goal",
        "period": 3,
        "time": "14:30",
        "teamId": "t_1775579370484",
        "player": "p_1775579857978",
        "assist": "p_1775579857302",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260712_1_p1",
        "type": "penalty",
        "period": 2,
        "time": "01:50",
        "teamId": "6",
        "player": "p_william_doyle_178006",
        "details": "tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260712_1_p2",
        "type": "penalty",
        "period": 3,
        "time": "03:25",
        "teamId": "6",
        "player": "p_william_doyle_178006",
        "details": "roughing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260712_1_p3",
        "type": "penalty",
        "period": 1,
        "time": "07:40",
        "teamId": "t_1775579370484",
        "player": "p_1775579856558",
        "details": "tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260712_1_p4",
        "type": "penalty",
        "period": 2,
        "time": "11:15",
        "teamId": "t_1775579370484",
        "player": "bench",
        "details": "too many men",
        "penaltyMinutes": 2
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_ephram_labonville_177914",
        "shotsFaced": 31,
        "goalsAgainst": 8,
        "saves": 23
      },
      "awayGoalie": {
        "playerId": "goalie_1775582169664",
        "shotsFaced": 11,
        "goalsAgainst": 3,
        "saves": 8
      }
    }
  },
  "g_20260712_2": {
    "gameId": "g_20260712_2",
    "events": [
      {
        "id": "e_g_20260712_2_g1",
        "type": "goal",
        "period": 1,
        "time": "07:15",
        "teamId": "5",
        "player": "p_william_messier_sub",
        "assist": "p_anthony_thibeault",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260712_2_g2",
        "type": "goal",
        "period": 2,
        "time": "13:30",
        "teamId": "5",
        "player": "p_anthony_thibeault",
        "assist": "p_thom_cusson",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260712_2_g3",
        "type": "goal",
        "period": 2,
        "time": "14:30",
        "teamId": "2",
        "player": "p_kevin_murray_sub",
        "assist": "p_1771962942416",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260712_2_g4",
        "type": "goal",
        "period": 3,
        "time": "03:40",
        "teamId": "5",
        "player": "p_william_messier_sub",
        "assist": "p_anthony_thibeault",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260712_2_g5",
        "type": "goal",
        "period": 3,
        "time": "05:45",
        "teamId": "5",
        "player": "p_thom_cusson",
        "assist": "p_1767082325178",
        "assist2": "p_anthony_thibeault",
        "details": ""
      },
      {
        "id": "e_g_20260712_2_g6",
        "type": "goal",
        "period": 3,
        "time": "09:50",
        "teamId": "2",
        "player": "p_1771962876661",
        "assist": "p_1775579856558",
        "assist2": "p_1767082325178",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_mathy_tessier",
        "shotsFaced": 37,
        "goalsAgainst": 2,
        "saves": 35
      },
      "awayGoalie": {
        "playerId": "goalie_1771963002603",
        "shotsFaced": 12,
        "goalsAgainst": 4,
        "saves": 8
      }
    }
  },
  "g_20260712_3": {
    "gameId": "g_20260712_3",
    "events": [
      {
        "id": "e_g_20260712_3_g1",
        "type": "goal",
        "period": 1,
        "time": "02:59",
        "teamId": "1",
        "player": "p_1767082323831",
        "assist": "p3",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260712_3_g2",
        "type": "goal",
        "period": 2,
        "time": "04:30",
        "teamId": "3",
        "player": "p_1772917094310",
        "assist": "p_william_messier_sub",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260712_3_g3",
        "type": "goal",
        "period": 2,
        "time": "07:02",
        "teamId": "3",
        "player": "p_william_messier_sub",
        "assist": "p_1772917093420",
        "assist2": "p_1772917094310",
        "details": ""
      },
      {
        "id": "e_g_20260712_3_g4",
        "type": "goal",
        "period": 2,
        "time": "10:45",
        "teamId": "3",
        "player": "p_felix_ferland",
        "assist": "p_1772917065337",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260712_3_p1",
        "type": "penalty",
        "period": 2,
        "time": "13:50",
        "teamId": "3",
        "player": "p_william_messier_sub",
        "details": "hooking",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260712_3_p2",
        "type": "penalty",
        "period": 3,
        "time": "05:50",
        "teamId": "1",
        "player": "p_1767082286306",
        "details": "slashing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260712_3_g5",
        "type": "goal",
        "period": 3,
        "time": "11:57",
        "teamId": "1",
        "player": "p_1767082324693",
        "assist": "p_1767082323831",
        "assist2": "p3",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1767082104234",
        "shotsFaced": 26,
        "goalsAgainst": 3,
        "saves": 23
      },
      "awayGoalie": {
        "playerId": "goalie_1776783555439",
        "shotsFaced": 23,
        "goalsAgainst": 2,
        "saves": 21
      }
    }
  },
  "g_20260712_4": {
    "gameId": "g_20260712_4",
    "events": [
      {
        "id": "e_g_20260712_4_ff_p1",
        "type": "penalty",
        "period": 1,
        "time": "14:00",
        "teamId": "t_1775579415800",
        "player": "p_1775591027631",
        "details": "roughing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260712_4_rl_p1",
        "type": "penalty",
        "period": 1,
        "time": "08:58",
        "teamId": "4",
        "player": "p_1773774489039",
        "details": "Coup à la tête",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260712_4_rl_p2",
        "type": "penalty",
        "period": 1,
        "time": "14:00",
        "teamId": "4",
        "player": "p_1773774485424",
        "details": "roughing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260712_4_rl_g1",
        "type": "goal",
        "period": 1,
        "time": "03:30",
        "teamId": "4",
        "player": "p_1773774486881",
        "assist": "p_1773774488345",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260712_4_rl_g2",
        "type": "goal",
        "period": 2,
        "time": "02:58",
        "teamId": "4",
        "player": "p_1773774488345",
        "assist": "p_1773774484701",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260712_4_ff_p2",
        "type": "penalty",
        "period": 2,
        "time": "06:30",
        "teamId": "t_1775579415800",
        "player": "p_joshua_forbes_sub",
        "details": "roughing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260712_4_ff_p3",
        "type": "penalty",
        "period": 2,
        "time": "07:45",
        "teamId": "t_1775579415800",
        "player": "p_jaden_stevens_furries",
        "details": "Coup à la tête",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260712_4_rl_p3",
        "type": "penalty",
        "period": 2,
        "time": "06:30",
        "teamId": "4",
        "player": "p_1773774485424",
        "details": "roughing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260712_4_ff_p4",
        "type": "penalty",
        "period": 2,
        "time": "11:30",
        "teamId": "t_1775579415800",
        "player": "p_1775591029324",
        "details": "roughing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260712_4_rl_g3",
        "type": "goal",
        "period": 2,
        "time": "13:38",
        "teamId": "4",
        "player": "p_1773774313607",
        "assist": "p_1773774486160",
        "assist2": "p_1773774483853",
        "details": ""
      },
      {
        "id": "e_g_20260712_4_rl_g4",
        "type": "goal",
        "period": 2,
        "time": "10:35",
        "teamId": "4",
        "player": "p_1773774487631",
        "assist": "p_1773774486881",
        "assist2": "p_1773774484701",
        "details": ""
      },
      {
        "id": "e_g_20260712_4_rl_g5",
        "type": "goal",
        "period": 2,
        "time": "13:00",
        "teamId": "4",
        "player": "p_1773774487631",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260712_4_ff_g1",
        "type": "goal",
        "period": 2,
        "time": "13:55",
        "teamId": "t_1775579415800",
        "player": "p_1775591141404",
        "assist": "p_1775591152854",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260712_4_rl_g6",
        "type": "goal",
        "period": 2,
        "time": "14:30",
        "teamId": "4",
        "player": "p_1773774488345",
        "assist": "p_1773774485424",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260712_4_rl_g7",
        "type": "goal",
        "period": 3,
        "time": "04:10",
        "teamId": "4",
        "player": "p_1773774484701",
        "assist": "p_1773774313607",
        "assist2": "p_1773774486881",
        "details": ""
      },
      {
        "id": "e_g_20260712_4_rl_g8",
        "type": "goal",
        "period": 3,
        "time": "08:45",
        "teamId": "4",
        "player": "p_1773774487631",
        "assist": "p_1773774485424",
        "assist2": "p_1773774488345",
        "details": ""
      },
      {
        "id": "e_g_20260712_4_ff_g2",
        "type": "goal",
        "period": 3,
        "time": "11:15",
        "teamId": "t_1775579415800",
        "player": "p_joshua_forbes_sub",
        "assist": "p_1775591141404",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260712_4_ff_p5",
        "type": "penalty",
        "period": 3,
        "time": "03:10",
        "teamId": "t_1775579415800",
        "player": "p_1775591152854",
        "details": "tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260712_4_rl_p4",
        "type": "penalty",
        "period": 3,
        "time": "12:10",
        "teamId": "4",
        "player": "p_1773774610374",
        "details": "slashing",
        "penaltyMinutes": 2
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "g1",
        "shotsFaced": 43,
        "goalsAgainst": 8,
        "saves": 35
      },
      "awayGoalie": {
        "playerId": "goalie_1773774693729",
        "shotsFaced": 12,
        "goalsAgainst": 2,
        "saves": 10
      }
    }
  },
  "g_20260719_1": {
    "gameId": "g_20260719_1",
    "events": [
      {
        "id": "e_g_20260719_1_1",
        "type": "goal",
        "period": 1,
        "time": "08:00",
        "teamId": "t_1775579415800",
        "player": "p_1775591027631",
        "assist": "p_1771962944635",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260719_1_2",
        "type": "goal",
        "period": 1,
        "time": "14:15",
        "teamId": "t_1775579415800",
        "player": "p_1775591152854",
        "assist": "p_1775591027128",
        "assist2": "p_1775579857302",
        "details": ""
      },
      {
        "id": "e_g_20260719_1_3",
        "type": "goal",
        "period": 2,
        "time": "04:30",
        "teamId": "t_1775579415800",
        "player": "p_1775591141404",
        "assist": "p_1771962944635",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260719_1_4",
        "type": "goal",
        "period": 2,
        "time": "08:20",
        "teamId": "6",
        "player": "p3",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260719_1_5",
        "type": "goal",
        "period": 2,
        "time": "12:10",
        "teamId": "t_1775579415800",
        "player": "p_1775591027128",
        "assist": "p_1773774610374",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260719_1_6",
        "type": "goal",
        "period": 2,
        "time": "14:00",
        "teamId": "t_1775579415800",
        "player": "p_1771962944635",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260719_1_7",
        "type": "goal",
        "period": 3,
        "time": "02:11",
        "teamId": "t_1775579415800",
        "player": "p_1775591027631",
        "assist": "p_1771962944635",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260719_1_8",
        "type": "goal",
        "period": 3,
        "time": "04:25",
        "teamId": "t_1775579415800",
        "player": "p_1779046254383",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260719_1_9",
        "type": "goal",
        "period": 3,
        "time": "09:30",
        "teamId": "6",
        "player": "p3",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260719_1_10",
        "type": "goal",
        "period": 3,
        "time": "12:30",
        "teamId": "t_1775579415800",
        "player": "p_1775579857302",
        "assist": "",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_ephram_labonville_177914",
        "shotsFaced": 26,
        "goalsAgainst": 8,
        "saves": 18
      },
      "awayGoalie": {
        "playerId": "goalie_1773774693729",
        "shotsFaced": 11,
        "goalsAgainst": 2,
        "saves": 9
      }
    }
  },
  "g_20260719_2": {
    "gameId": "g_20260719_2",
    "events": [
      {
        "id": "e_g_20260719_2_1",
        "type": "goal",
        "period": 1,
        "time": "04:00",
        "teamId": "5",
        "player": "p_1775579857302",
        "assist": "p_maurice_brody_sub",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260719_2_2",
        "type": "penalty",
        "period": 1,
        "time": "07:30",
        "teamId": "3",
        "player": "p_1772917065337",
        "details": "tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260719_2_3",
        "type": "goal",
        "period": 1,
        "time": "11:10",
        "teamId": "3",
        "player": "p_1772917205487",
        "assist": "p_1772917089084",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260719_2_4",
        "type": "penalty",
        "period": 1,
        "time": "14:25",
        "teamId": "3",
        "player": "p_1778475187253",
        "details": "crosscheck",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260719_2_5",
        "type": "penalty",
        "period": 2,
        "time": "12:30",
        "teamId": "3",
        "player": "p_1772917204341",
        "details": "roughing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260719_2_6",
        "type": "penalty",
        "period": 2,
        "time": "12:30",
        "teamId": "5",
        "player": "p_alex_lachapelle_sub",
        "details": "roughing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260719_2_7",
        "type": "goal",
        "period": 3,
        "time": "10:00",
        "teamId": "5",
        "player": "p_1775579857302",
        "assist": "p_felix_gadoury_sub",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_mathy_tessier",
        "shotsFaced": 15,
        "goalsAgainst": 1,
        "saves": 14
      },
      "awayGoalie": {
        "playerId": "goalie_1776783555439",
        "shotsFaced": 24,
        "goalsAgainst": 2,
        "saves": 22
      }
    }
  },
  "g_20260719_3": {
    "gameId": "g_20260719_3",
    "events": [
      {
        "id": "e_g_20260719_3_1",
        "type": "goal",
        "period": 1,
        "time": "04:44",
        "teamId": "1",
        "player": "p_1767082317648",
        "assist": "p_vincent_boulerice",
        "assist2": "p_1779144313000",
        "details": ""
      },
      {
        "id": "e_g_20260719_3_2",
        "type": "goal",
        "period": 1,
        "time": "08:55",
        "teamId": "1",
        "player": "p3",
        "assist": "p_1773774609841",
        "assist2": "p1",
        "details": ""
      },
      {
        "id": "e_g_20260719_3_3",
        "type": "goal",
        "period": 1,
        "time": "12:40",
        "teamId": "2",
        "player": "p_1771962876661",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260719_3_4",
        "type": "goal",
        "period": 1,
        "time": "13:25",
        "teamId": "1",
        "player": "p_1767082317648",
        "assist": "p_vincent_boulerice",
        "assist2": "p4",
        "details": ""
      },
      {
        "id": "e_g_20260719_3_5",
        "type": "goal",
        "period": 2,
        "time": "03:25",
        "teamId": "2",
        "player": "p_kevin_murray_sub",
        "assist": "p_1771962945887",
        "assist2": "p_1771962944635",
        "details": ""
      },
      {
        "id": "e_g_20260719_3_6",
        "type": "goal",
        "period": 3,
        "time": "14:30",
        "teamId": "2",
        "player": "p_1771962945887",
        "assist": "p_kevin_murray_sub",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "g1",
        "shotsFaced": 19,
        "goalsAgainst": 3,
        "saves": 16
      },
      "awayGoalie": {
        "playerId": "goalie_1771963002603",
        "shotsFaced": 23,
        "goalsAgainst": 3,
        "saves": 20
      }
    }
  },
  "g_20260719_4": {
    "gameId": "g_20260719_4",
    "events": [
      {
        "id": "e_g_20260719_4_1",
        "type": "goal",
        "period": 1,
        "time": "09:53",
        "teamId": "t_1775579370484",
        "player": "p_1775579859505",
        "assist": "p_1775580097968",
        "assist2": "p_1775579857302",
        "details": ""
      },
      {
        "id": "e_g_20260719_4_2",
        "type": "goal",
        "period": 1,
        "time": "13:20",
        "teamId": "t_1775579370484",
        "player": "p_1775579860292",
        "assist": "p_1775579857978",
        "assist2": "p_1775579857302",
        "details": ""
      },
      {
        "id": "e_g_20260719_4_3",
        "type": "goal",
        "period": 2,
        "time": "01:10",
        "teamId": "4",
        "player": "p_1773774485424",
        "assist": "p_1773774486160",
        "assist2": "p_1773774313607",
        "details": ""
      },
      {
        "id": "e_g_20260719_4_4",
        "type": "goal",
        "period": 2,
        "time": "04:04",
        "teamId": "4",
        "player": "p_1773774484701",
        "assist": "p_1773774483853",
        "assist2": "p_1773774609841",
        "details": ""
      },
      {
        "id": "e_g_20260719_4_5",
        "type": "goal",
        "period": 2,
        "time": "05:40",
        "teamId": "4",
        "player": "p_1773774487631",
        "assist": "p_1773774488345",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260719_4_6",
        "type": "goal",
        "period": 2,
        "time": "09:50",
        "teamId": "4",
        "player": "p_1773774487631",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260719_4_7",
        "type": "goal",
        "period": 2,
        "time": "14:10",
        "teamId": "t_1775579370484",
        "player": "p_1775579857302",
        "assist": "p_1775579858742",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260719_4_8",
        "type": "goal",
        "period": 3,
        "time": "04:45",
        "teamId": "4",
        "player": "p_1773774488345",
        "assist": "p_1773774610374",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260719_4_9",
        "type": "goal",
        "period": 3,
        "time": "12:05",
        "teamId": "4",
        "player": "p_1773774487631",
        "assist": "p_1773774313607",
        "assist2": "p_1773774484701",
        "details": ""
      },
      {
        "id": "e_g_20260719_4_10",
        "type": "goal",
        "period": 3,
        "time": "13:30",
        "teamId": "4",
        "player": "p_1773774313607",
        "assist": "p_1773774486160",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1775582169664",
        "shotsFaced": 31,
        "goalsAgainst": 7,
        "saves": 24
      },
      "awayGoalie": {
        "playerId": "goalie_1773774693729",
        "shotsFaced": 17,
        "goalsAgainst": 3,
        "saves": 14
      }
    }
  },
  "g_20260726_1": {
    "gameId": "g_20260726_1",
    "events": [
      {
        "id": "e_g_20260726_1_p1",
        "type": "penalty",
        "period": 1,
        "time": "04:58",
        "teamId": "1",
        "player": "p2",
        "details": "hooking",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260726_1_g1",
        "type": "goal",
        "period": 3,
        "time": "02:38",
        "teamId": "1",
        "player": "p_1767082323831",
        "assist": "p_1767082310061",
        "assist2": "p1",
        "details": ""
      },
      {
        "id": "e_g_20260726_1_g2",
        "type": "goal",
        "period": 3,
        "time": "08:58",
        "teamId": "1",
        "player": "p_xavier_lussier",
        "assist": "p_vincent_boulerice",
        "assist2": "p_1767082317648",
        "details": ""
      },
      {
        "id": "e_g_20260726_1_g3",
        "type": "goal",
        "period": 3,
        "time": "14:30",
        "teamId": "6",
        "player": "p_1773774485424",
        "assist": "p_alexandre_beaudry_178001",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "g1",
        "shotsFaced": 35,
        "goalsAgainst": 2,
        "saves": 33
      },
      "awayGoalie": {
        "playerId": "goalie_1767082104234",
        "shotsFaced": 10,
        "goalsAgainst": 1,
        "saves": 9
      }
    }
  },
  "g_20260726_2": {
    "gameId": "g_20260726_2",
    "events": [
      {
        "id": "e_g_20260726_2_g1",
        "type": "goal",
        "period": 1,
        "time": "07:30",
        "teamId": "t_1775579415800",
        "player": "p_1775591141404",
        "assist": "p_1775591027128",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260726_2_p1",
        "type": "penalty",
        "period": 1,
        "time": "08:32",
        "teamId": "t_1775579415800",
        "player": "p_emeric_lavigne_sub",
        "details": "tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260726_2_p2",
        "type": "penalty",
        "period": 2,
        "time": "03:51",
        "teamId": "3",
        "player": "p_1772917092637",
        "details": "hooking",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260726_2_p3",
        "type": "penalty",
        "period": 3,
        "time": "01:48",
        "teamId": "t_1775579415800",
        "player": "p_1775591141404",
        "details": "slashing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260726_2_p4",
        "type": "penalty",
        "period": 3,
        "time": "03:18",
        "teamId": "t_1775579415800",
        "player": "p_1775591152854",
        "details": "holding",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260726_2_g2",
        "type": "goal",
        "period": 3,
        "time": "05:00",
        "teamId": "3",
        "player": "p_1772917089084",
        "assist": "p_1772917093420",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260726_2_g3",
        "type": "goal",
        "period": 3,
        "time": "05:50",
        "teamId": "3",
        "player": "p_1772917089084",
        "assist": "p_1772917065337",
        "assist2": "p_1772917089971",
        "details": ""
      },
      {
        "id": "e_g_20260726_2_g4",
        "type": "goal",
        "period": 3,
        "time": "07:28",
        "teamId": "3",
        "player": "p_1772917204934",
        "assist": "p_vincent_gagnon_sub",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260726_2_g5",
        "type": "goal",
        "period": 3,
        "time": "08:20",
        "teamId": "3",
        "player": "p_1772917089971",
        "assist": "p_1772917092637",
        "assist2": "p_1772917089084",
        "details": ""
      },
      {
        "id": "e_g_20260726_2_g6",
        "type": "goal",
        "period": 3,
        "time": "13:08",
        "teamId": "3",
        "player": "p_1772917094310",
        "assist": "p_1772917092637",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_maxime_aubin_sub",
        "shotsFaced": 14,
        "goalsAgainst": 1,
        "saves": 13
      },
      "awayGoalie": {
        "playerId": "g1",
        "shotsFaced": 36,
        "goalsAgainst": 5,
        "saves": 31
      }
    }
  },
  "g_20260726_3": {
    "gameId": "g_20260726_3",
    "events": [
      {
        "id": "e_g_20260726_3_1",
        "type": "goal",
        "period": 1,
        "time": "09:30",
        "teamId": "5",
        "player": "p_xavier_leduc",
        "assist": "p_shahin_ouest",
        "assist2": "p_anthony_thibeault",
        "details": ""
      },
      {
        "id": "e_g_20260726_3_2",
        "type": "goal",
        "period": 1,
        "time": "01:00",
        "teamId": "4",
        "player": "p_1773774487631",
        "assist": "p_1773774483853",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260726_3_3",
        "type": "penalty",
        "period": 1,
        "time": "10:05",
        "teamId": "4",
        "player": "p_1771962941457",
        "details": "Slashing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260726_3_4",
        "type": "goal",
        "period": 2,
        "time": "02:30",
        "teamId": "5",
        "player": "p_corentin_cruchandeau_sub",
        "assist": "p_anthony_thibeault",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260726_3_5",
        "type": "penalty",
        "period": 2,
        "time": "11:50",
        "teamId": "5",
        "player": "p_maxime_lavoie",
        "details": "Hooking",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260726_3_6",
        "type": "goal",
        "period": 3,
        "time": "07:25",
        "teamId": "4",
        "player": "p_1773774609841",
        "assist": "p_1773774610374",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260726_3_7",
        "type": "penalty",
        "period": 3,
        "time": "10:40",
        "teamId": "4",
        "player": "p_1773774610374",
        "details": "Hooking",
        "penaltyMinutes": 2
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_mathy_tessier",
        "shotsFaced": 28,
        "goalsAgainst": 2,
        "saves": 26
      },
      "awayGoalie": {
        "playerId": "goalie_1773774693729",
        "shotsFaced": 19,
        "goalsAgainst": 2,
        "saves": 17
      }
    }
  },
  "g_20260726_4": {
    "gameId": "g_20260726_4",
    "events": [
      {
        "id": "e_g_20260726_4_1",
        "type": "goal",
        "period": 1,
        "time": "05:10",
        "teamId": "2",
        "player": "p_1771962942416",
        "assist": "p_1771962869757",
        "assist2": "p_1771962945887",
        "details": ""
      },
      {
        "id": "e_g_20260726_4_2",
        "type": "goal",
        "period": 1,
        "time": "11:50",
        "teamId": "2",
        "player": "p_emerick_ellyson_sub",
        "assist": "p_1771962890109",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260726_4_3",
        "type": "goal",
        "period": 2,
        "time": "06:25",
        "teamId": "t_1775579370484",
        "player": "p_mathis_maurice_sub",
        "assist": "p_1775580097968",
        "assist2": "p_1775579859505",
        "details": ""
      },
      {
        "id": "e_g_20260726_4_4",
        "type": "penalty",
        "period": 2,
        "time": "08:55",
        "teamId": "2",
        "player": "p_1771962944635",
        "details": "Slashing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260726_4_5",
        "type": "goal",
        "period": 2,
        "time": "10:15",
        "teamId": "t_1775579370484",
        "player": "p_1775579861062",
        "assist": "p_maxime_garceau_sr_sub",
        "assist2": "p_1775580097968",
        "details": ""
      },
      {
        "id": "e_g_20260726_4_6",
        "type": "penalty",
        "period": 2,
        "time": "12:20",
        "teamId": "2",
        "player": "p_1771962942416",
        "details": "Coup à la tête",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260726_4_7",
        "type": "goal",
        "period": 2,
        "time": "14:45",
        "teamId": "t_1775579370484",
        "player": "p_1775582149892",
        "assist": "p_maxime_garceau_sr_sub",
        "assist2": "p_1775579856558",
        "details": ""
      },
      {
        "id": "e_g_20260726_4_8",
        "type": "goal",
        "period": 3,
        "time": "03:45",
        "teamId": "t_1775579370484",
        "player": "p_1773774484701",
        "assist": "p_1775579857978",
        "assist2": "p_mathis_maurice_sub",
        "details": ""
      },
      {
        "id": "e_g_20260726_4_9",
        "type": "goal",
        "period": 3,
        "time": "11:50",
        "teamId": "2",
        "player": "p_1771962869757",
        "assist": "p_1771962945887",
        "assist2": "p_1771962942416",
        "details": ""
      },
      {
        "id": "e_g_20260726_4_10",
        "type": "goal",
        "period": 3,
        "time": "12:50",
        "teamId": "2",
        "player": "p_1771962942416",
        "assist": "p_1771962945887",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260726_4_11",
        "type": "penalty",
        "period": 3,
        "time": "14:38",
        "teamId": "t_1775579370484",
        "player": "p_1775579859505",
        "details": "Tripping",
        "penaltyMinutes": 2
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1775582169664",
        "shotsFaced": 23,
        "goalsAgainst": 4,
        "saves": 19
      },
      "awayGoalie": {
        "playerId": "goalie_1771963002603",
        "shotsFaced": 16,
        "goalsAgainst": 4,
        "saves": 12
      }
    }
  },
  "g_20260809_1": {
    "gameId": "g_20260809_1",
    "events": [
      {
        "id": "e_g_20260809_1_1",
        "type": "goal",
        "period": 1,
        "time": "11:31",
        "teamId": "4",
        "player": "p_1773774313607",
        "assist": "goalie_1773774693729",
        "assist2": "p_1773774609841",
        "details": ""
      },
      {
        "id": "e_g_20260809_1_2",
        "type": "goal",
        "period": 1,
        "time": "04:25",
        "teamId": "4",
        "player": "p_1773774486881",
        "assist": "p_1773774484701",
        "assist2": "p_1773774487631",
        "details": ""
      },
      {
        "id": "e_g_20260809_1_3",
        "type": "goal",
        "period": 1,
        "time": "03:35",
        "teamId": "6",
        "player": "p3",
        "assist": "p_sydina_gaye_178007",
        "assist2": "p1",
        "details": ""
      },
      {
        "id": "e_g_20260809_1_4",
        "type": "goal",
        "period": 1,
        "time": "01:05",
        "teamId": "6",
        "player": "p_dylan_molinaro_sub",
        "assist": "p3",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260809_1_5",
        "type": "penalty",
        "period": 2,
        "time": "13:43",
        "teamId": "4",
        "player": "p_1773774487631",
        "details": "slashing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260809_1_6",
        "type": "goal",
        "period": 2,
        "time": "09:55",
        "teamId": "4",
        "player": "p_1773774488345",
        "assist": "p_1773774484701",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260809_1_7",
        "type": "goal",
        "period": 3,
        "time": "21:45",
        "teamId": "6",
        "player": "p_joshua_sylvain",
        "assist": "p_vincent_belanger_178003",
        "assist2": "p1",
        "details": ""
      },
      {
        "id": "e_g_20260809_1_8",
        "type": "penalty",
        "period": 3,
        "time": "09:25",
        "teamId": "6",
        "player": "p_dylan_molinaro_sub",
        "details": "tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260809_1_9",
        "type": "goal",
        "period": 3,
        "time": "06:45",
        "teamId": "4",
        "player": "p_1767082310061",
        "assist": "p_1773774313607",
        "assist2": "p_1773774486881",
        "details": ""
      },
      {
        "id": "e_g_20260809_1_10",
        "type": "goal",
        "period": 3,
        "time": "05:15",
        "teamId": "6",
        "player": "p1",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260809_1_11",
        "type": "penalty",
        "period": 3,
        "time": "04:25",
        "teamId": "4",
        "player": "p_1767082310061",
        "details": "tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260809_1_12",
        "type": "penalty",
        "period": 3,
        "time": "03:45",
        "teamId": "4",
        "player": "p_1773774486160",
        "details": "tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260809_1_13",
        "type": "goal",
        "period": 3,
        "time": "02:15",
        "teamId": "4",
        "player": "p_1773774486160",
        "assist": "p_1773774488345",
        "assist2": "p_1773774313607",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_ephram_labonville_177914",
        "shotsFaced": 26,
        "goalsAgainst": 5,
        "saves": 21
      },
      "awayGoalie": {
        "playerId": "p_1773774609841",
        "shotsFaced": 21,
        "goalsAgainst": 4,
        "saves": 17
      }
    }
  },
  "g_20260809_2": {
    "gameId": "g_20260809_2",
    "events": [
      {
        "id": "e_g_20260809_2_1",
        "type": "goal",
        "period": 1,
        "time": "03:22",
        "teamId": "3",
        "player": "p_mathis_paulin_sub",
        "assist": "p_1772917094310",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260809_2_2",
        "type": "goal",
        "period": 1,
        "time": "04:35",
        "teamId": "3",
        "player": "p_1772917089084",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260809_2_3",
        "type": "penalty",
        "period": 1,
        "time": "04:35",
        "teamId": "2",
        "player": "p_1771962942416",
        "details": "highsticking",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260809_2_4",
        "type": "penalty",
        "period": 1,
        "time": "10:35",
        "teamId": "2",
        "player": "p_1771962942416",
        "details": "hooking",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260809_2_5",
        "type": "goal",
        "period": 2,
        "time": "02:36",
        "teamId": "2",
        "player": "p_1771962890109",
        "assist": "p_1771962944635",
        "assist2": "p1",
        "details": ""
      },
      {
        "id": "e_g_20260809_2_6",
        "type": "penalty",
        "period": 2,
        "time": "08:29",
        "teamId": "3",
        "player": "p_1772917090874",
        "details": "rudeness",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260809_2_7",
        "type": "goal",
        "period": 2,
        "time": "11:42",
        "teamId": "3",
        "player": "p_1772917204341",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260809_2_8",
        "type": "goal",
        "period": 2,
        "time": "14:51",
        "teamId": "3",
        "player": "p_1772917089971",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260809_2_9",
        "type": "goal",
        "period": 3,
        "time": "01:19",
        "teamId": "2",
        "player": "p_1773774484701",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260809_2_10",
        "type": "goal",
        "period": 3,
        "time": "02:13",
        "teamId": "3",
        "player": "p_1772917204934",
        "assist": "p_1772917204341",
        "assist2": "p_1772917065337",
        "details": ""
      },
      {
        "id": "e_g_20260809_2_11",
        "type": "penalty",
        "period": 3,
        "time": "05:15",
        "teamId": "3",
        "player": "p_1772917204341",
        "details": "rudeness",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260809_2_12",
        "type": "goal",
        "period": 3,
        "time": "09:39",
        "teamId": "3",
        "player": "p_1772917205487",
        "assist": "p_1772917065337",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260809_2_13",
        "type": "goal",
        "period": 3,
        "time": "12:31",
        "teamId": "2",
        "player": "p_1771962869757",
        "assist": "p_1771962945887",
        "assist2": "p_1771962876661",
        "details": ""
      },
      {
        "id": "e_g_20260809_2_14",
        "type": "goal",
        "period": 3,
        "time": "14:22",
        "teamId": "3",
        "player": "p_1772917205487",
        "assist": "p_1772917090874",
        "assist2": "p_1772917065337",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_maxime_aubin_sub",
        "shotsFaced": 24,
        "goalsAgainst": 3,
        "saves": 21
      },
      "awayGoalie": {
        "playerId": "goalie_guillaume_leduc",
        "shotsFaced": 25,
        "goalsAgainst": 7,
        "saves": 18
      }
    }
  },
  "g_20260809_3": {
    "gameId": "g_20260809_3",
    "events": [
      {
        "id": "e_g_20260809_3_1",
        "type": "goal",
        "period": 1,
        "time": "06:29",
        "teamId": "t_1775579370484",
        "player": "p_1775579860292",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260809_3_2",
        "type": "goal",
        "period": 1,
        "time": "11:05",
        "teamId": "1",
        "player": "p1",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260809_3_3",
        "type": "goal",
        "period": 1,
        "time": "14:00",
        "teamId": "1",
        "player": "p_1767082317648",
        "assist": "p1",
        "assist2": "p_xavier_lussier",
        "details": ""
      },
      {
        "id": "e_g_20260809_3_4",
        "type": "goal",
        "period": 2,
        "time": "03:07",
        "teamId": "t_1775579370484",
        "player": "p_1775579857978",
        "assist": "p_1775579857302",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260809_3_5",
        "type": "penalty",
        "period": 2,
        "time": "05:59",
        "teamId": "1",
        "player": "p_dylan_molinaro_sub",
        "details": "Interference",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260809_3_6",
        "type": "goal",
        "period": 2,
        "time": "10:25",
        "teamId": "t_1775579370484",
        "player": "p_1771962876661",
        "assist": "p_1775579861062",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260809_3_7",
        "type": "goal",
        "period": 2,
        "time": "14:30",
        "teamId": "1",
        "player": "p1",
        "assist": "p_1767082302464",
        "assist2": "p_xavier_lussier",
        "details": ""
      },
      {
        "id": "e_g_20260809_3_8",
        "type": "goal",
        "period": 3,
        "time": "03:25",
        "teamId": "1",
        "player": "p_xavier_lussier",
        "assist": "p1",
        "assist2": "p_1767082310061",
        "details": ""
      },
      {
        "id": "e_g_20260809_3_9",
        "type": "goal",
        "period": 3,
        "time": "04:15",
        "teamId": "1",
        "player": "p1",
        "assist": "p_1767082317648",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260809_3_10",
        "type": "goal",
        "period": 3,
        "time": "04:35",
        "teamId": "1",
        "player": "p_1767082302464",
        "assist": "p_1767082310061",
        "assist2": "p_1767082324693",
        "details": ""
      },
      {
        "id": "e_g_20260809_3_11",
        "type": "penalty",
        "period": 3,
        "time": "04:48",
        "teamId": "t_1775579370484",
        "player": "p_1771962876661",
        "details": "Hooking",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260809_3_12",
        "type": "goal",
        "period": 3,
        "time": "11:45",
        "teamId": "t_1775579370484",
        "player": "p_1775579857302",
        "assist": "p_1775579858742",
        "assist2": "p_1771962876661",
        "details": ""
      },
      {
        "id": "e_g_20260809_3_13",
        "type": "goal",
        "period": 3,
        "time": "14:51",
        "teamId": "1",
        "player": "p_dylan_molinaro_sub",
        "assist": "p_1767082324693",
        "assist2": "p1",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1775582169664",
        "shotsFaced": 29,
        "goalsAgainst": 7,
        "saves": 22
      },
      "awayGoalie": {
        "playerId": "goalie_1767082104234",
        "shotsFaced": 13,
        "goalsAgainst": 4,
        "saves": 9
      }
    }
  },
  "g_20260809_4": {
    "gameId": "g_20260809_4",
    "events": [
      {
        "id": "e_g_20260809_4_1",
        "type": "goal",
        "period": 1,
        "time": "06:49",
        "teamId": "5",
        "player": "p_michael_stejmann_sub",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260809_4_2",
        "type": "goal",
        "period": 1,
        "time": "10:19",
        "teamId": "5",
        "player": "p_maxime_lavoie",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260809_4_3",
        "type": "goal",
        "period": 1,
        "time": "11:48",
        "teamId": "5",
        "player": "p_thom_cusson",
        "assist": "p_maxime_lavoie",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260809_4_4",
        "type": "goal",
        "period": 2,
        "time": "01:45",
        "teamId": "5",
        "player": "p_maxime_lavoie",
        "assist": "p_thom_cusson",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260809_4_5",
        "type": "goal",
        "period": 2,
        "time": "06:55",
        "teamId": "t_1775579415800",
        "player": "p_samuel_payumo_sub",
        "assist": "p_1775591027128",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260809_4_6",
        "type": "goal",
        "period": 2,
        "time": "13:48",
        "teamId": "t_1775579415800",
        "player": "p_1775591027128",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260809_4_7",
        "type": "goal",
        "period": 3,
        "time": "04:09",
        "teamId": "5",
        "player": "p_thom_cusson",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260809_4_8",
        "type": "goal",
        "period": 3,
        "time": "14:22",
        "teamId": "5",
        "player": "p_michael_stejmann_sub",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260809_4_9",
        "type": "goal",
        "period": 3,
        "time": "14:57",
        "teamId": "5",
        "player": "p_michael_stejmann_sub",
        "assist": "p_thom_cusson",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_mathy_tessier",
        "shotsFaced": 15,
        "goalsAgainst": 2,
        "saves": 13
      },
      "awayGoalie": {
        "playerId": "g1",
        "shotsFaced": 33,
        "goalsAgainst": 7,
        "saves": 26
      }
    }
  },
  "g_20260816_1": {
    "gameId": "g_20260816_1",
    "events": [
      {
        "id": "e_g_20260816_1_p1_1",
        "type": "penalty",
        "period": 1,
        "time": "10:30",
        "teamId": "1",
        "player": "p_dylan_molinaro_sub",
        "details": "Tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260816_1_g1",
        "type": "goal",
        "period": 1,
        "time": "13:22",
        "teamId": "1",
        "player": "p_1767082324693",
        "assist": "p_1767082323831",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260816_1_g2",
        "type": "goal",
        "period": 2,
        "time": "2:45",
        "teamId": "6",
        "player": "p_1773774609841",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260816_1_g3",
        "type": "goal",
        "period": 2,
        "time": "8:15",
        "teamId": "1",
        "player": "p_dylan_molinaro_sub",
        "assist": "p3",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260816_1_p2_1",
        "type": "penalty",
        "period": 3,
        "time": "5:15",
        "teamId": "1",
        "player": "p_1767082286306",
        "details": "Tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260816_1_g4",
        "type": "goal",
        "period": 3,
        "time": "1:05",
        "teamId": "1",
        "player": "p_1767082323831",
        "assist": "p_1767082310061",
        "assist2": "p1",
        "details": ""
      },
      {
        "id": "e_g_20260816_1_g5",
        "type": "goal",
        "period": 3,
        "time": "14:43",
        "teamId": "1",
        "player": "p_1767082324693",
        "assist": "",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_ephram_labonville_177914",
        "shotsFaced": 27,
        "goalsAgainst": 4,
        "saves": 23
      },
      "awayGoalie": {
        "playerId": "g1",
        "shotsFaced": 12,
        "goalsAgainst": 0,
        "saves": 12
      }
    },
    "roster": {
      "homePlayers": [
        "p_alexandre_beaudry_178001",
        "p_alexandre_stefanson_178002",
        "p_vincent_belanger_178003",
        "p_nicholas_giacalone_178004",
        "p_maverick_bergeron_178005",
        "p_sydina_gaye_178007",
        "p_william_bilodeau_178008",
        "p_joshua_sylvain",
        "p_1773774484701",
        "p_1773774609841",
        "p_1773774610374",
        "p_charles_etienne_sub"
      ],
      "awayPlayers": [
        "p2",
        "p_1767082310061",
        "p3",
        "p_1767082302464",
        "p_1767082317648",
        "p_1767082324693",
        "p_1767082286306",
        "p_1767082323831",
        "p1",
        "p_dylan_molinaro_sub"
      ]
    }
  },
  "g_20260816_2": {
    "gameId": "g_20260816_2",
    "events": [
      {
        "id": "e_g_20260816_2_g1",
        "type": "goal",
        "period": 1,
        "time": "7:54",
        "teamId": "5",
        "player": "p_maxime_lavoie",
        "assist": "p_anthony_thibeault",
        "assist2": "p_alexanne_boyer_sub",
        "details": ""
      },
      {
        "id": "e_g_20260816_2_p1_1",
        "type": "penalty",
        "period": 2,
        "time": "14:08",
        "teamId": "5",
        "player": "goalie_mathy_tessier",
        "details": "Tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260816_2_g2",
        "type": "goal",
        "period": 2,
        "time": "14:52",
        "teamId": "2",
        "player": "p_felix_ferland",
        "assist": "p_1771962869757",
        "assist2": "p_1771962945887",
        "details": ""
      },
      {
        "id": "e_g_20260816_2_p2_1",
        "type": "penalty",
        "period": 3,
        "time": "4:50",
        "teamId": "2",
        "player": "p_1771962944635",
        "details": "Hooking",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260816_2_g3",
        "type": "goal",
        "period": 3,
        "time": "6:51",
        "teamId": "2",
        "player": "p_1771962945887",
        "assist": "p_1771962941457",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260816_2_g4",
        "type": "goal",
        "period": 3,
        "time": "8:02",
        "teamId": "2",
        "player": "p_1771962945887",
        "assist": "p_1771962869757",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260816_2_p3_1",
        "type": "penalty",
        "period": 3,
        "time": "8:35",
        "teamId": "5",
        "player": "p_anthony_thibeault",
        "details": "Tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260816_2_g5",
        "type": "goal",
        "period": 3,
        "time": "14:40",
        "teamId": "5",
        "player": "p_maxime_lavoie",
        "assist": "p_alexis_lachance",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_mathy_tessier",
        "shotsFaced": 41,
        "goalsAgainst": 3,
        "saves": 38
      },
      "awayGoalie": {
        "playerId": "goalie_nicolas_jubinville_sub",
        "shotsFaced": 17,
        "goalsAgainst": 2,
        "saves": 15
      }
    },
    "roster": {
      "homePlayers": [
        "p_maxime_lavoie",
        "p_alexis_lachance",
        "p_xavier_ladouceur",
        "p_anthony_thibeault",
        "p_jules_gurky",
        "p_mia_vaananen_sub",
        "p_alexanne_boyer_sub",
        "p_charles_rivest_sub"
      ],
      "awayPlayers": [
        "p_1767082325178",
        "p_1771962869757",
        "p_1771962942416",
        "p_1771962944635",
        "p_1771962890109",
        "p_1771962941457",
        "p_1771962945887",
        "p_kevin_murray_sub",
        "p_felix_ferland",
        "p_isaac_martel_sub"
      ]
    }
  },
  "g_20260816_3": {
    "gameId": "g_20260816_3",
    "events": [
      {
        "id": "e_g_20260816_3_g1",
        "type": "goal",
        "period": 1,
        "time": "3:01",
        "teamId": "t_1775579415800",
        "player": "p_1775591152854",
        "assist": "p_davin_lee_sub",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260816_3_g2",
        "type": "goal",
        "period": 1,
        "time": "9:25",
        "teamId": "t_1775579370484",
        "player": "p_1775579861768",
        "assist": "p_1775579856558",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260816_3_g3",
        "type": "goal",
        "period": 2,
        "time": "6:39",
        "teamId": "t_1775579370484",
        "player": "p_1775579860292",
        "assist": "p_1775579857302",
        "assist2": "p_1775579858742",
        "details": ""
      },
      {
        "id": "e_g_20260816_3_g4",
        "type": "goal",
        "period": 2,
        "time": "11:15",
        "teamId": "t_1775579415800",
        "player": "p_1773774609841",
        "assist": "p_1775591101053",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260816_3_p1_1",
        "type": "penalty",
        "period": 3,
        "time": "1:15",
        "teamId": "t_1775579370484",
        "player": "p_1775579861768",
        "details": "Tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260816_3_g5",
        "type": "goal",
        "period": 3,
        "time": "4:15",
        "teamId": "t_1775579415800",
        "player": "p_1775591141404",
        "assist": "p1",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260816_3_g6",
        "type": "goal",
        "period": 3,
        "time": "5:25",
        "teamId": "t_1775579415800",
        "player": "p1",
        "assist": "p_1775591152854",
        "assist2": "p_1775591141404",
        "details": ""
      },
      {
        "id": "e_g_20260816_3_p2_1",
        "type": "penalty",
        "period": 3,
        "time": "7:18",
        "teamId": "t_1775579415800",
        "player": "p_emeric_lavigne_sub",
        "details": "Tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260816_3_g7",
        "type": "goal",
        "period": 3,
        "time": "10:13",
        "teamId": "t_1775579415800",
        "player": "p_davin_lee_sub",
        "assist": "p_1775591141404",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260816_3_g8",
        "type": "goal",
        "period": 3,
        "time": "11:15",
        "teamId": "t_1775579370484",
        "player": "p_1775579859505",
        "assist": "p_1775582149892",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1775582169664",
        "shotsFaced": 26,
        "goalsAgainst": 5,
        "saves": 21
      },
      "awayGoalie": {
        "playerId": "g1",
        "shotsFaced": 45,
        "goalsAgainst": 3,
        "saves": 42
      }
    },
    "roster": {
      "homePlayers": [
        "p_1775582149892",
        "p_1775579857302",
        "p_1775579856558",
        "p_1775580097968",
        "p_1775579857978",
        "p_1775579861768",
        "p_1775579860292",
        "p_1775579859505",
        "p_1775579858742",
        "p_samuel_hebert_sub"
      ],
      "awayPlayers": [
        "p_1775591152854",
        "p_1775591141404",
        "p_1775591101053",
        "p_1775591028160",
        "p2",
        "p_samuel_payumo_sub",
        "p_davin_lee_sub",
        "p_emeric_lavigne_sub",
        "p1",
        "p_1773774609841"
      ]
    }
  },
  "g_20260816_4": {
    "gameId": "g_20260816_4",
    "events": [
      {
        "id": "e_g_20260816_4_g1",
        "type": "goal",
        "period": 1,
        "time": "2:30",
        "teamId": "4",
        "player": "p_1773774313607",
        "assist": "p_1773774483853",
        "assist2": "goalie_1773774693729",
        "details": ""
      },
      {
        "id": "e_g_20260816_4_g2",
        "type": "goal",
        "period": 1,
        "time": "5:22",
        "teamId": "4",
        "player": "p_1778475248942",
        "assist": "p_1773774313607",
        "assist2": "p_1773774483853",
        "details": ""
      },
      {
        "id": "e_g_20260816_4_g3",
        "type": "goal",
        "period": 1,
        "time": "12:10",
        "teamId": "4",
        "player": "p_1773774485424",
        "assist": "p_1773774610374",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260816_4_g4",
        "type": "goal",
        "period": 1,
        "time": "13:35",
        "teamId": "4",
        "player": "p_1773774484701",
        "assist": "p_1773774485424",
        "assist2": "p_1773774313607",
        "details": ""
      },
      {
        "id": "e_g_20260816_4_g5",
        "type": "goal",
        "period": 2,
        "time": "6:08",
        "teamId": "4",
        "player": "p_1773774488345",
        "assist": "p_1773774313607",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260816_4_p1_1",
        "type": "penalty",
        "period": 2,
        "time": "7:58",
        "teamId": "4",
        "player": "p_1773774488345",
        "details": "Roughing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260816_4_p2_1",
        "type": "penalty",
        "period": 2,
        "time": "11:00",
        "teamId": "3",
        "player": "p_1772917089971",
        "details": "Antisportif",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260816_4_p2_2",
        "type": "penalty",
        "period": 2,
        "time": "11:00",
        "teamId": "4",
        "player": "p_1773774485424",
        "details": "Roughing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260816_4_g6",
        "type": "goal",
        "period": 2,
        "time": "11:35",
        "teamId": "4",
        "player": "p_1773774610374",
        "assist": "p_1773774483853",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260816_4_p2_3",
        "type": "penalty",
        "period": 2,
        "time": "12:20",
        "teamId": "3",
        "player": "p_1772917092637",
        "details": "Tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260816_4_p3_1",
        "type": "penalty",
        "period": 3,
        "time": "1:00",
        "teamId": "3",
        "player": "p_1772917204934",
        "details": "Illegal hit",
        "penaltyMinutes": 10
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1773774693729",
        "shotsFaced": 15,
        "goalsAgainst": 0,
        "saves": 15
      },
      "awayGoalie": {
        "playerId": "goalie_1776783555439",
        "shotsFaced": 15,
        "goalsAgainst": 6,
        "saves": 9
      }
    },
    "roster": {
      "homePlayers": [
        "p_1773774313607",
        "p_1773774487631",
        "p_1773774484701",
        "p_1773774488345",
        "p_1773774483853",
        "p_1773774486881",
        "p_1773774610374",
        "p_1773774485424",
        "p_1773774486160",
        "p_1778475248942"
      ],
      "awayPlayers": [
        "p_1772917065337",
        "p_1772917091771",
        "p_1772917089971",
        "p_1772917094310",
        "p_1772917205487",
        "p_1772917089084",
        "p_1772917090874",
        "p_1772917092637",
        "p_1772917093420",
        "p_1772917204934",
        "p_1772917204341"
      ]
    }
  },
  "g_20260823_1": {
    "gameId": "g_20260823_1",
    "events": [
      {
        "id": "e_g_20260823_1_p1_1",
        "type": "penalty",
        "period": 1,
        "time": "0:00",
        "teamId": "2",
        "player": "goalie_1771963002603",
        "details": "Delay of game",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260823_1_g1",
        "type": "goal",
        "period": 1,
        "time": "7:25",
        "teamId": "2",
        "player": "p_1772917092637",
        "assist": "p_1771962944635",
        "assist2": "p_1771962869757",
        "details": ""
      },
      {
        "id": "e_g_20260823_1_g2",
        "type": "goal",
        "period": 1,
        "time": "9:02",
        "teamId": "2",
        "player": "p_1771962869757",
        "assist": "p_1767082325178",
        "assist2": "p1",
        "details": ""
      },
      {
        "id": "e_g_20260823_1_g3",
        "type": "goal",
        "period": 2,
        "time": "10:45",
        "teamId": "2",
        "player": "p_1773774484701",
        "assist": "p_1775579856558",
        "assist2": "p1",
        "details": ""
      },
      {
        "id": "e_g_20260823_1_g4",
        "type": "goal",
        "period": 3,
        "time": "4:52",
        "teamId": "2",
        "player": "p_1775579856558",
        "assist": "p_1767082325178",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260823_1_g5",
        "type": "goal",
        "period": 3,
        "time": "8:25",
        "teamId": "2",
        "player": "p_1771962869757",
        "assist": "p_1773774610374",
        "assist2": "p1",
        "details": ""
      },
      {
        "id": "e_g_20260823_1_g6",
        "type": "goal",
        "period": 3,
        "time": "14:25",
        "teamId": "2",
        "player": "p_1771962869757",
        "assist": "p_1773774610374",
        "assist2": "p1",
        "details": ""
      },
      {
        "id": "e_g_20260823_1_g7",
        "type": "goal",
        "period": 3,
        "time": "14:38",
        "teamId": "2",
        "player": "p_1771962869757",
        "assist": "p_1775579856558",
        "assist2": "p_1771962944635",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_adam_rizk",
        "shotsFaced": 38,
        "goalsAgainst": 7,
        "saves": 31
      },
      "awayGoalie": {
        "playerId": "goalie_1771963002603",
        "shotsFaced": 20,
        "goalsAgainst": 0,
        "saves": 20
      }
    },
    "roster": {
      "homePlayers": [
        "p3",
        "p_alexandre_beaudry_178001",
        "p_alexandre_stefanson_178002",
        "p_nicholas_giacalone_178004",
        "p_sydina_gaye_178007",
        "p_william_bilodeau_178008",
        "p_joshua_sylvain",
        "p2",
        "p_dylan_molinaro_sub",
        "p_william_malmedy_sub"
      ],
      "awayPlayers": [
        "p_1767082325178",
        "p_1771962869757",
        "p_1771962942416",
        "p_1771962944635",
        "p_1771962890109",
        "p_1771962941457",
        "p1",
        "p_1773774484701",
        "p_1773774610374",
        "p_1772917092637",
        "p_1775579856558"
      ]
    }
  },
  "g_20260823_2": {
    "gameId": "g_20260823_2",
    "events": [
      {
        "id": "e_g_20260823_2_g1",
        "type": "goal",
        "period": 1,
        "time": "11:15",
        "teamId": "t_1775579415800",
        "player": "p_1775591152854",
        "assist": "p_davin_lee_sub",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260823_2_g2",
        "type": "goal",
        "period": 1,
        "time": "12:15",
        "teamId": "t_1775579415800",
        "player": "p_1775591152854",
        "assist": "p_1775591027128",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260823_2_g3",
        "type": "goal",
        "period": 2,
        "time": "5:45",
        "teamId": "t_1775579415800",
        "player": "p_1773774484701",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260823_2_p1_1",
        "type": "penalty",
        "period": 2,
        "time": "6:55",
        "teamId": "3",
        "player": "p_1772917089971",
        "details": "Slashing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260823_2_p2_1",
        "type": "penalty",
        "period": 2,
        "time": "9:35",
        "teamId": "3",
        "player": "p_1772917204934",
        "details": "Cross checking",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260823_2_g4",
        "type": "goal",
        "period": 2,
        "time": "11:15",
        "teamId": "3",
        "player": "p_1772917094310",
        "assist": "p_1772917065337",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260823_2_g5",
        "type": "goal",
        "period": 3,
        "time": "3:45",
        "teamId": "3",
        "player": "p_1772917089971",
        "assist": "p_1772917092637",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260823_2_g6",
        "type": "goal",
        "period": 3,
        "time": "5:48",
        "teamId": "3",
        "player": "p_1772917204341",
        "assist": "p_1772917204934",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260823_2_g7",
        "type": "goal",
        "period": 3,
        "time": "11:45",
        "teamId": "3",
        "player": "p_1772917092637",
        "assist": "",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1773774693729",
        "shotsFaced": 25,
        "goalsAgainst": 4,
        "saves": 21
      },
      "awayGoalie": {
        "playerId": "goalie_1776783555439",
        "shotsFaced": 24,
        "goalsAgainst": 3,
        "saves": 21
      }
    },
    "roster": {
      "homePlayers": [
        "p_1775591152854",
        "p_1775591027128",
        "p_1775591029324",
        "p_1775591101053",
        "p_1775591028160",
        "p2",
        "p_davin_lee_sub",
        "p_1773774610374",
        "p_1773774484701",
        "p_michael_grenier"
      ],
      "awayPlayers": [
        "p_1772917065337",
        "p_1772917091771",
        "p_1772917089971",
        "p_1772917094310",
        "p_1772917205487",
        "p_1772917089084",
        "p_1772917090874",
        "p_1772917092637",
        "p_1772917093420",
        "p_1772917204934",
        "p_1772917204341"
      ]
    }
  },
  "g_20260823_3": {
    "gameId": "g_20260823_3",
    "events": [
      {
        "id": "e_g_20260823_3_g1",
        "type": "goal",
        "period": 1,
        "time": "4:55",
        "teamId": "4",
        "player": "p_1773774483853",
        "assist": "p_1773774486160",
        "assist2": "p_1773774313607",
        "details": ""
      },
      {
        "id": "e_g_20260823_3_g2",
        "type": "goal",
        "period": 1,
        "time": "11:48",
        "teamId": "4",
        "player": "p_1773774486881",
        "assist": "p_1773774485424",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260823_3_g3",
        "type": "goal",
        "period": 1,
        "time": "13:55",
        "teamId": "4",
        "player": "p_1773774488345",
        "assist": "p_1773774483853",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260823_3_p1_1",
        "type": "penalty",
        "period": 2,
        "time": "1:07",
        "teamId": "4",
        "player": "p_1773774313607",
        "details": "Tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260823_3_g4",
        "type": "goal",
        "period": 2,
        "time": "11:27",
        "teamId": "t_1775579370484",
        "player": "p_1775579856558",
        "assist": "p_mathis_maurice_sub",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260823_3_g5",
        "type": "goal",
        "period": 2,
        "time": "12:00",
        "teamId": "4",
        "player": "p_1773774485424",
        "assist": "p_1773774486160",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260823_3_g6",
        "type": "goal",
        "period": 2,
        "time": "12:28",
        "teamId": "4",
        "player": "p_1773774485424",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260823_3_g7",
        "type": "goal",
        "period": 2,
        "time": "13:55",
        "teamId": "4",
        "player": "p_1773774313607",
        "assist": "p_1773774486160",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260823_3_g8",
        "type": "goal",
        "period": 3,
        "time": "1:55",
        "teamId": "4",
        "player": "p_1773774313607",
        "assist": "p_1773774488345",
        "assist2": "p_1773774483853",
        "details": ""
      },
      {
        "id": "e_g_20260823_3_g9",
        "type": "goal",
        "period": 3,
        "time": "2:25",
        "teamId": "4",
        "player": "p_1773774313607",
        "assist": "p_1773774610374",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260823_3_p2_1",
        "type": "penalty",
        "period": 3,
        "time": "4:30",
        "teamId": "4",
        "player": "p_1773774485424",
        "details": "Tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260823_3_g10",
        "type": "goal",
        "period": 3,
        "time": "5:15",
        "teamId": "4",
        "player": "p_1773774486160",
        "assist": "p_1773774486881",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260823_3_g11",
        "type": "goal",
        "period": 3,
        "time": "6:25",
        "teamId": "4",
        "player": "p_1773774486160",
        "assist": "",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1773774693729",
        "shotsFaced": 24,
        "goalsAgainst": 1,
        "saves": 23
      },
      "awayGoalie": {
        "playerId": "goalie_1775582169664",
        "shotsFaced": 32,
        "goalsAgainst": 10,
        "saves": 22
      }
    },
    "roster": {
      "homePlayers": [
        "p_1773774313607",
        "p_1773774487631",
        "p_1773774484701",
        "p_1773774488345",
        "p_1773774483853",
        "p_1773774486881",
        "p_1773774610374",
        "p_1773774609841",
        "p_1773774489039",
        "p_1773774485424",
        "p_1773774486160",
        "p_1778475248942"
      ],
      "awayPlayers": [
        "p_1775582149892",
        "p_1775579857302",
        "p_1775579856558",
        "p_1775580097968",
        "p_1775579857978",
        "p_1775579861062",
        "p_1775579861768",
        "p_1775579860292",
        "p_1775579859505",
        "p_1775579858742",
        "p_mathis_maurice_sub",
        "p_christopher_hebert"
      ]
    }
  },
  "g_20260823_4": {
    "gameId": "g_20260823_4",
    "events": [
      {
        "id": "e_g_20260823_4_p1_1",
        "type": "penalty",
        "period": 1,
        "time": "6:02",
        "teamId": "1",
        "player": "p_1767082310061",
        "details": "Tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260823_4_g1",
        "type": "goal",
        "period": 1,
        "time": "8:35",
        "teamId": "5",
        "player": "p_maxime_lavoie",
        "assist": "p_michael_stejmann_sub",
        "assist2": "p_alexis_lachance",
        "details": ""
      },
      {
        "id": "e_g_20260823_4_g2",
        "type": "goal",
        "period": 1,
        "time": "13:05",
        "teamId": "1",
        "player": "p_1773774483853",
        "assist": "p_1767082323831",
        "assist2": "p2",
        "details": ""
      },
      {
        "id": "e_g_20260823_4_g3",
        "type": "goal",
        "period": 2,
        "time": "2:35",
        "teamId": "1",
        "player": "p_1773774483853",
        "assist": "p_1767082323831",
        "assist2": "p1",
        "details": ""
      },
      {
        "id": "e_g_20260823_4_g4",
        "type": "goal",
        "period": 2,
        "time": "4:35",
        "teamId": "5",
        "player": "p_maxime_lavoie",
        "assist": "p_alexis_lachance",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260823_4_g5",
        "type": "goal",
        "period": 2,
        "time": "12:35",
        "teamId": "1",
        "player": "p_1767082317648",
        "assist": "p_xavier_lussier",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260823_4_g6",
        "type": "goal",
        "period": 2,
        "time": "13:55",
        "teamId": "1",
        "player": "p1",
        "assist": "p_1767082302464",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260823_4_g7",
        "type": "goal",
        "period": 3,
        "time": "2:55",
        "teamId": "1",
        "player": "p_dylan_molinaro_sub",
        "assist": "p_xavier_lussier",
        "assist2": "p1",
        "details": ""
      },
      {
        "id": "e_g_20260823_4_g8",
        "type": "goal",
        "period": 3,
        "time": "8:02",
        "teamId": "1",
        "player": "p_dylan_molinaro_sub",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260823_4_g9",
        "type": "goal",
        "period": 3,
        "time": "9:22",
        "teamId": "1",
        "player": "p_dylan_molinaro_sub",
        "assist": "p_1767082317648",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1767082104234",
        "shotsFaced": 23,
        "goalsAgainst": 2,
        "saves": 21
      },
      "awayGoalie": {
        "playerId": "goalie_mathy_tessier",
        "shotsFaced": 29,
        "goalsAgainst": 7,
        "saves": 22
      }
    },
    "roster": {
      "homePlayers": [
        "p2",
        "p_1767082310061",
        "p3",
        "p_1767082302464",
        "p_1767082317648",
        "p_1767082323831",
        "p1",
        "p_dylan_molinaro_sub",
        "p_xavier_lussier",
        "p_1773774483853"
      ],
      "awayPlayers": [
        "p_1775579857302",
        "p_louis_charle_lavoie",
        "p_maxime_lavoie",
        "p_shahin_ouest",
        "p_alexis_lachance",
        "p_xavier_leduc",
        "p_xavier_ladouceur",
        "p_anthony_thibeault",
        "p_jules_gurky",
        "p_michael_stejmann_sub",
        "p_alexanne_boyer_sub",
        "p_charles_rivest_sub",
        "p_1778475248942"
      ]
    }
  },
  "g_20260830_1": {
    "gameId": "g_20260830_1",
    "events": [
      {
        "id": "e_g_20260830_1_g1",
        "type": "goal",
        "period": 1,
        "time": "7:49",
        "teamId": "6",
        "player": "p_dylan_molinaro_sub",
        "assist": "p1",
        "assist2": "p2",
        "details": ""
      },
      {
        "id": "e_g_20260830_1_g2",
        "type": "goal",
        "period": 1,
        "time": "8:25",
        "teamId": "6",
        "player": "p1",
        "assist": "p_dylan_molinaro_sub",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260830_1_p1_1",
        "type": "penalty",
        "period": 1,
        "time": "9:55",
        "teamId": "5",
        "player": "p_xavier_leduc",
        "details": "Tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260830_1_g3",
        "type": "goal",
        "period": 2,
        "time": "3:50",
        "teamId": "5",
        "player": "p_1775579857302",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260830_1_g4",
        "type": "goal",
        "period": 2,
        "time": "5:25",
        "teamId": "5",
        "player": "p_kade_cod",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260830_1_g5",
        "type": "goal",
        "period": 2,
        "time": "6:45",
        "teamId": "5",
        "player": "p_loik_riel",
        "assist": "p_maxime_lavoie",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260830_1_g6",
        "type": "goal",
        "period": 2,
        "time": "8:15",
        "teamId": "6",
        "player": "p3",
        "assist": "p_1767082310061",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260830_1_g7",
        "type": "goal",
        "period": 2,
        "time": "13:48",
        "teamId": "6",
        "player": "p1",
        "assist": "p_dylan_molinaro_sub",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260830_1_g8",
        "type": "goal",
        "period": 3,
        "time": "2:59",
        "teamId": "5",
        "player": "p_1775579857302",
        "assist": "p_shahin_ouest",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260830_1_p1_2",
        "type": "penalty",
        "period": 3,
        "time": "5:45",
        "teamId": "6",
        "player": "p_william_malmedy_sub",
        "details": "Roughing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260830_1_g9",
        "type": "goal",
        "period": 3,
        "time": "6:35",
        "teamId": "5",
        "player": "p_maxime_lavoie",
        "assist": "p_kade_cod",
        "assist2": "goalie_mathy_tessier",
        "details": ""
      },
      {
        "id": "e_g_20260830_1_g10",
        "type": "goal",
        "period": 3,
        "time": "7:15",
        "teamId": "6",
        "player": "p2",
        "assist": "p1",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260830_1_g11",
        "type": "goal",
        "period": 3,
        "time": "8:45",
        "teamId": "6",
        "player": "p_1767082310061",
        "assist": "p2",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260830_1_g12",
        "type": "goal",
        "period": 3,
        "time": "12:45",
        "teamId": "6",
        "player": "p_dylan_molinaro_sub",
        "assist": "p1",
        "assist2": "p2",
        "details": ""
      },
      {
        "id": "e_g_20260830_1_g13",
        "type": "goal",
        "period": 3,
        "time": "14:22",
        "teamId": "6",
        "player": "p_joshua_sylvain",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260830_1_g14",
        "type": "goal",
        "period": 3,
        "time": "14:55",
        "teamId": "6",
        "player": "p_joshua_sylvain",
        "assist": "",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_adam_rizk",
        "shotsFaced": 15,
        "goalsAgainst": 5,
        "saves": 10
      },
      "awayGoalie": {
        "playerId": "goalie_mathy_tessier",
        "shotsFaced": 31,
        "goalsAgainst": 9,
        "saves": 22
      }
    },
    "roster": {
      "homePlayers": [
        "p3",
        "p_alexandre_beaudry_178001",
        "p_alexandre_stefanson_178002",
        "p_vincent_belanger_178003",
        "p_nicholas_giacalone_178004",
        "p_william_doyle_178006",
        "p_sydina_gaye_178007",
        "p_william_bilodeau_178008",
        "p_joshua_sylvain",
        "p2",
        "p_dylan_molinaro_sub",
        "p_william_malmedy_sub",
        "p1",
        "p_1767082310061"
      ],
      "awayPlayers": [
        "p_1775579857302",
        "p_louis_charle_lavoie",
        "p_maxime_lavoie",
        "p_shahin_ouest",
        "p_alexis_lachance",
        "p_xavier_leduc",
        "p_xavier_ladouceur",
        "p_anthony_thibeault",
        "p_jules_gurky",
        "p_loik_riel",
        "p_charles_rivest_sub",
        "p_kade_cod"
      ]
    }
  },
  "g_20260830_2": {
    "gameId": "g_20260830_2",
    "events": [
      {
        "id": "e_g_20260830_2_p1_1",
        "type": "penalty",
        "period": 1,
        "time": "3:55",
        "teamId": "3",
        "player": "p_1772917093420",
        "details": "Tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260830_2_g1",
        "type": "goal",
        "period": 1,
        "time": "5:45",
        "teamId": "3",
        "player": "p_1772917094310",
        "assist": "p_1772917092637",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260830_2_g2",
        "type": "goal",
        "period": 1,
        "time": "6:45",
        "teamId": "t_1775579370484",
        "player": "p_1775582149892",
        "assist": "p_1775579861062",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260830_2_g3",
        "type": "goal",
        "period": 2,
        "time": "2:45",
        "teamId": "3",
        "player": "p_1772917205487",
        "assist": "p_1772917204341",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260830_2_g4",
        "type": "goal",
        "period": 2,
        "time": "9:04",
        "teamId": "t_1775579370484",
        "player": "p_1775579860292",
        "assist": "p_1775579857302",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260830_2_p1_2",
        "type": "penalty",
        "period": 2,
        "time": "13:25",
        "teamId": "3",
        "player": "p_1772917204934",
        "details": "Body checking",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260830_2_g5",
        "type": "goal",
        "period": 2,
        "time": "13:55",
        "teamId": "3",
        "player": "p_1772917089971",
        "assist": "p_1772917090874",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260830_2_g6",
        "type": "goal",
        "period": 3,
        "time": "1:15",
        "teamId": "t_1775579370484",
        "player": "p_1775579860292",
        "assist": "p_1775579861062",
        "assist2": "p1",
        "details": ""
      },
      {
        "id": "e_g_20260830_2_g7",
        "type": "goal",
        "period": 3,
        "time": "7:35",
        "teamId": "t_1775579370484",
        "player": "p1",
        "assist": "p_1775579858742",
        "assist2": "p_1775582149892",
        "details": ""
      },
      {
        "id": "e_g_20260830_2_g8",
        "type": "goal",
        "period": 3,
        "time": "13:35",
        "teamId": "3",
        "player": "p_1772917092637",
        "assist": "p_1772917205487",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1776783555439",
        "shotsFaced": 31,
        "goalsAgainst": 4,
        "saves": 27
      },
      "awayGoalie": {
        "playerId": "goalie_1775582169664",
        "shotsFaced": 32,
        "goalsAgainst": 4,
        "saves": 28
      }
    },
    "roster": {
      "homePlayers": [
        "p_1772917065337",
        "p_1772917091771",
        "p_1772917089971",
        "p_1772917094310",
        "p_1772917205487",
        "p_1772917089084",
        "p_1772917090874",
        "p_1772917092637",
        "p_1772917093420",
        "p_1772917204934",
        "p_1772917204341"
      ],
      "awayPlayers": [
        "p_1775582149892",
        "p_1775579857302",
        "p_1775580097968",
        "p_1775579857978",
        "p_1775579861062",
        "p_1775579861768",
        "p_1775579860292",
        "p_1775579859505",
        "p_1775579858742",
        "p1"
      ]
    }
  },
  "g_20260830_3": {
    "gameId": "g_20260830_3",
    "events": [
      {
        "id": "e_g_20260830_3_g1",
        "type": "goal",
        "period": 1,
        "time": "3:08",
        "teamId": "2",
        "player": "p_1771962869757",
        "assist": "p_1771962945887",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260830_3_g2",
        "type": "goal",
        "period": 1,
        "time": "4:59",
        "teamId": "1",
        "player": "p_1767082317648",
        "assist": "p1",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260830_3_p1_1",
        "type": "penalty",
        "period": 1,
        "time": "6:38",
        "teamId": "1",
        "player": "p3",
        "details": "Hooking",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260830_3_g3",
        "type": "goal",
        "period": 1,
        "time": "7:59",
        "teamId": "1",
        "player": "p_1767082323831",
        "assist": "p_1767082324693",
        "assist2": "p1",
        "details": ""
      },
      {
        "id": "e_g_20260830_3_g4",
        "type": "goal",
        "period": 1,
        "time": "14:15",
        "teamId": "2",
        "player": "p_1771962869757",
        "assist": "p_1771962945887",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260830_3_g5",
        "type": "goal",
        "period": 2,
        "time": "0:49",
        "teamId": "1",
        "player": "p_dylan_molinaro_sub",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260830_3_g6",
        "type": "goal",
        "period": 2,
        "time": "7:15",
        "teamId": "1",
        "player": "p_1767082323831",
        "assist": "p_1767082302464",
        "assist2": "p_1767082324693",
        "details": ""
      },
      {
        "id": "e_g_20260830_3_p1_2",
        "type": "penalty",
        "period": 2,
        "time": "9:59",
        "teamId": "1",
        "player": "p2",
        "details": "Tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260830_3_g7",
        "type": "goal",
        "period": 3,
        "time": "9:21",
        "teamId": "1",
        "player": "p_1767082323831",
        "assist": "p_1767082324693",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260830_3_g8",
        "type": "goal",
        "period": 3,
        "time": "11:07",
        "teamId": "1",
        "player": "p_dylan_molinaro_sub",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260830_3_p1_3",
        "type": "penalty",
        "period": 3,
        "time": "13:05",
        "teamId": "2",
        "player": "p_1773774609841",
        "details": "Cross-checking",
        "penaltyMinutes": 2
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1771963002603",
        "shotsFaced": 30,
        "goalsAgainst": 6,
        "saves": 24
      },
      "awayGoalie": {
        "playerId": "goalie_1767082104234",
        "shotsFaced": 29,
        "goalsAgainst": 2,
        "saves": 27
      }
    },
    "roster": {
      "homePlayers": [
        "p_1767082325178",
        "p_1771962869757",
        "p_1771962942416",
        "p_1771962944635",
        "p_1771962890109",
        "p_1771962941457",
        "p_1771962876661",
        "p_1775162084185",
        "p_1771962945887",
        "p_1771962943297",
        "p_felix_ferland",
        "p_1773774609841"
      ],
      "awayPlayers": [
        "p2",
        "p_1767082310061",
        "p3",
        "p_1767082302464",
        "p_1767082317648",
        "p_1767082324693",
        "p_1767082286306",
        "p_1767082323831",
        "p1",
        "p_dylan_molinaro_sub"
      ]
    }
  },
  "g_20260830_4": {
    "gameId": "g_20260830_4",
    "events": [
      {
        "id": "e_g_20260830_4_g1",
        "type": "goal",
        "period": 1,
        "time": "0:01",
        "teamId": "4",
        "player": "p_1773774610888",
        "assist": "",
        "assist2": "",
        "details": "Forfeit"
      }
    ],
    "roster": {
      "homePlayers": [
        "p_1773774610888",
        "p_1773774313607",
        "p_1773774487631",
        "p_1773774484701",
        "p_1773774488345",
        "p_1773774483853",
        "p_1773774486881",
        "p_1773774610374",
        "p_1773774609841",
        "p_1773774489039",
        "p_1773774486160",
        "p_1773774485424"
      ],
      "awayPlayers": []
    }
  },
  "g_20260906_1": {
    "gameId": "g_20260906_1",
    "events": [
      {
        "id": "e_g_20260906_1_g1",
        "type": "goal",
        "period": 1,
        "time": "14:08",
        "teamId": "3",
        "player": "p_1772917094310",
        "assist": "p_1772917204341",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260906_1_p1",
        "type": "penalty",
        "period": 2,
        "time": "1:09",
        "teamId": "3",
        "player": "p_1772917090874",
        "details": "Tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260906_1_p2",
        "type": "penalty",
        "period": 2,
        "time": "4:35",
        "teamId": "3",
        "player": "p_1772917065337",
        "details": "Slashing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260906_1_g2",
        "type": "goal",
        "period": 2,
        "time": "6:34",
        "teamId": "1",
        "player": "p_1767082324693",
        "assist": "p_1767082310061",
        "assist2": "p_1767082302464",
        "details": ""
      },
      {
        "id": "e_g_20260906_1_p3",
        "type": "penalty",
        "period": 2,
        "time": "8:05",
        "teamId": "3",
        "player": "p_1772917065337",
        "details": "Roughing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260906_1_g3",
        "type": "goal",
        "period": 3,
        "time": "5:28",
        "teamId": "3",
        "player": "p_1772917092637",
        "assist": "p_1772917204341",
        "assist2": "p_1772917205487",
        "details": ""
      },
      {
        "id": "e_g_20260906_1_p4",
        "type": "penalty",
        "period": 3,
        "time": "6:55",
        "teamId": "1",
        "player": "p_1767082286306",
        "details": "Boarding",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260906_1_p5",
        "type": "penalty",
        "period": 3,
        "time": "8:25",
        "teamId": "1",
        "player": "p3",
        "details": "Boarding",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260906_1_g4",
        "type": "goal",
        "period": 3,
        "time": "12:58",
        "teamId": "3",
        "player": "p_1772917094310",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260906_1_g5",
        "type": "goal",
        "period": 3,
        "time": "14:10",
        "teamId": "3",
        "player": "p_1772917089971",
        "assist": "p_1772917092637",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1767082104234",
        "shotsFaced": 31,
        "goalsAgainst": 4,
        "saves": 27
      },
      "awayGoalie": {
        "playerId": "goalie_1776783555439",
        "shotsFaced": 27,
        "goalsAgainst": 1,
        "saves": 26
      }
    },
    "roster": {
      "homePlayers": [
        "p2",
        "p_1767082310061",
        "p3",
        "p_1767082302464",
        "p_1767082317648",
        "p_1767082324693",
        "p_1767082286306",
        "p_1767082323831",
        "p1",
        "p_dylan_molinaro_sub"
      ],
      "awayPlayers": [
        "p_1772917065337",
        "p_1772917091771",
        "p_1772917089971",
        "p_1772917094310",
        "p_1772917205487",
        "p_1772917089084",
        "p_1772917090874",
        "p_1772917092637",
        "p_1772917093420",
        "p_1772917204934",
        "p_1772917204341"
      ]
    }
  },
  "g_20260906_2": {
    "gameId": "g_20260906_2",
    "events": [
      {
        "id": "e_g_20260906_2_g1",
        "type": "goal",
        "period": 1,
        "time": "5:30",
        "teamId": "4",
        "player": "p_1773774483853",
        "assist": "p_1773774486160",
        "assist2": "p_1773774313607",
        "details": ""
      },
      {
        "id": "e_g_20260906_2_g2",
        "type": "goal",
        "period": 1,
        "time": "10:15",
        "teamId": "4",
        "player": "p_1773774485424",
        "assist": "p_1773774484701",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260906_2_g3",
        "type": "goal",
        "period": 2,
        "time": "5:25",
        "teamId": "4",
        "player": "p_1773774483853",
        "assist": "p_1773774485424",
        "assist2": "p_1778475248942",
        "details": ""
      },
      {
        "id": "e_g_20260906_2_p1",
        "type": "penalty",
        "period": 2,
        "time": "8:22",
        "teamId": "2",
        "player": "p_1771962869757",
        "details": "Hooking",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260906_2_p2",
        "type": "penalty",
        "period": 2,
        "time": "8:22",
        "teamId": "2",
        "player": "p_1771962869757",
        "details": "Roughing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260906_2_p3",
        "type": "penalty",
        "period": 2,
        "time": "8:22",
        "teamId": "2",
        "player": "p_1771962876661",
        "details": "Roughing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260906_2_p4",
        "type": "penalty",
        "period": 2,
        "time": "8:22",
        "teamId": "4",
        "player": "p_1773774485424",
        "details": "Roughing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260906_2_p5",
        "type": "penalty",
        "period": 2,
        "time": "8:22",
        "teamId": "4",
        "player": "p_1773774483853",
        "details": "Roughing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260906_2_p6",
        "type": "penalty",
        "period": 3,
        "time": "3:57",
        "teamId": "2",
        "player": "p_1775162084185",
        "details": "Tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260906_2_g4",
        "type": "goal",
        "period": 3,
        "time": "5:55",
        "teamId": "2",
        "player": "p_kevin_murray_sub",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260906_2_p7",
        "type": "penalty",
        "period": 3,
        "time": "7:34",
        "teamId": "4",
        "player": "p_1773774610374",
        "details": "Tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260906_2_p8",
        "type": "penalty",
        "period": 3,
        "time": "9:16",
        "teamId": "4",
        "player": "p_1773774485424",
        "details": "Hooking",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260906_2_g5",
        "type": "goal",
        "period": 3,
        "time": "10:55",
        "teamId": "2",
        "player": "p_1775579856558",
        "assist": "p_kevin_murray_sub",
        "assist2": "p_1771962945887",
        "details": ""
      },
      {
        "id": "e_g_20260906_2_p9",
        "type": "penalty",
        "period": 3,
        "time": "13:59",
        "teamId": "2",
        "player": "p_1775579856558",
        "details": "Roughing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260906_2_p10",
        "type": "penalty",
        "period": 3,
        "time": "13:59",
        "teamId": "4",
        "player": "p_1773774313607",
        "details": "Roughing",
        "penaltyMinutes": 2
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1773774693729",
        "shotsFaced": 32,
        "goalsAgainst": 2,
        "saves": 30
      },
      "awayGoalie": {
        "playerId": "goalie_1771963002603",
        "shotsFaced": 28,
        "goalsAgainst": 3,
        "saves": 25
      }
    },
    "roster": {
      "homePlayers": [
        "p_1773774313607",
        "p_1773774487631",
        "p_1773774484701",
        "p_1773774488345",
        "p_1773774483853",
        "p_1773774486881",
        "p_1773774610374",
        "p_1773774609841",
        "p_1773774489039",
        "p_1773774485424",
        "p_1773774486160",
        "p_1778475248942"
      ],
      "awayPlayers": [
        "p_1771962869757",
        "p_1771962942416",
        "p_1771962944635",
        "p_1771962890109",
        "p_1771962941457",
        "p_1771962876661",
        "p_1775162084185",
        "p_1771962945887",
        "p_1771962943297",
        "p_1775579856558",
        "p_isaac_martel_sub",
        "p_kevin_murray_sub"
      ]
    }
  },
  "g_20260906_3": {
    "gameId": "g_20260906_3",
    "events": [
      {
        "id": "e_g_20260906_3_p1",
        "type": "penalty",
        "period": 1,
        "time": "01:50",
        "teamId": "3",
        "player": "p_1772917089971",
        "details": "Slashing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260906_3_p2",
        "type": "penalty",
        "period": 1,
        "time": "06:36",
        "teamId": "4",
        "player": "p_1773774313607",
        "details": "Hooking",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260906_3_p3",
        "type": "penalty",
        "period": 1,
        "time": "10:25",
        "teamId": "4",
        "player": "p_1773774485424",
        "details": "Roughing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260906_3_g1",
        "type": "goal",
        "period": 1,
        "time": "13:25",
        "teamId": "3",
        "player": "p_1772917204341",
        "assist": "p_1772917065337",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260906_3_p4",
        "type": "penalty",
        "period": 1,
        "time": "13:45",
        "teamId": "4",
        "player": "p_1773774488345",
        "details": "Cross-checking",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260906_3_g2",
        "type": "goal",
        "period": 2,
        "time": "01:45",
        "teamId": "3",
        "player": "p_1772917205487",
        "assist": "p_1772917094310",
        "assist2": "p_1772917089084",
        "details": ""
      },
      {
        "id": "e_g_20260906_3_g3",
        "type": "goal",
        "period": 2,
        "time": "02:34",
        "teamId": "3",
        "player": "p_1772917094310",
        "assist": "p_1772917089971",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260906_3_g4",
        "type": "goal",
        "period": 2,
        "time": "06:57",
        "teamId": "3",
        "player": "p_1772917094310",
        "assist": "p_1772917204934",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260906_3_g5",
        "type": "goal",
        "period": 2,
        "time": "09:30",
        "teamId": "3",
        "player": "p_1772917093420",
        "assist": "p_1772917204341",
        "assist2": "p_1772917094310",
        "details": ""
      },
      {
        "id": "e_g_20260906_3_g6",
        "type": "goal",
        "period": 2,
        "time": "14:20",
        "teamId": "4",
        "player": "p_1773774486160",
        "assist": "p_1773774313607",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260906_3_g7",
        "type": "goal",
        "period": 2,
        "time": "14:40",
        "teamId": "3",
        "player": "p_1772917091771",
        "assist": "p_1772917204341",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260906_3_g8",
        "type": "goal",
        "period": 3,
        "time": "00:15",
        "teamId": "3",
        "player": "p_1772917094310",
        "assist": "p_1772917204934",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260906_3_g9",
        "type": "goal",
        "period": 3,
        "time": "05:15",
        "teamId": "4",
        "player": "p_1773774488345",
        "assist": "p_1773774485424",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260906_3_g10",
        "type": "goal",
        "period": 3,
        "time": "07:40",
        "teamId": "3",
        "player": "p_1772917089971",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_20260906_3_p5",
        "type": "penalty",
        "period": 3,
        "time": "09:30",
        "teamId": "3",
        "player": "p_1772917090874",
        "details": "Slashing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260906_3_p6",
        "type": "penalty",
        "period": 3,
        "time": "09:30",
        "teamId": "4",
        "player": "p_1773774313607",
        "details": "Slashing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_20260906_3_p7",
        "type": "penalty",
        "period": 3,
        "time": "10:54",
        "teamId": "4",
        "player": "p_1773774489039",
        "details": "Coup à la tête",
        "penaltyMinutes": 2
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1773774693729",
        "shotsFaced": 27,
        "goalsAgainst": 8,
        "saves": 19
      },
      "awayGoalie": {
        "playerId": "goalie_1776783555439",
        "shotsFaced": 21,
        "goalsAgainst": 2,
        "saves": 19
      }
    },
    "roster": {
      "homePlayers": [
        "p_1773774313607",
        "p_1773774487631",
        "p_1773774484701",
        "p_1773774488345",
        "p_1773774483853",
        "p_1773774486881",
        "p_1773774610374",
        "p_1773774609841",
        "p_1773774489039",
        "p_1773774485424",
        "p_1773774486160",
        "p_1778475248942"
      ],
      "awayPlayers": [
        "p_1772917065337",
        "p_1772917091771",
        "p_1772917089971",
        "p_1772917094310",
        "p_1772917205487",
        "p_1772917089084",
        "p_1772917090874",
        "p_1772917092637",
        "p_1772917093420",
        "p_1772917204934",
        "p_1772917204341"
      ]
    }
  },
  "g_w_1": {
    "gameId": "g_w_1",
    "events": [
      {
        "id": "e_g_w_1_g1",
        "type": "goal",
        "period": 1,
        "time": "02:15",
        "teamId": "w_kraken",
        "player": "w_p_thomas_burton",
        "assist": "w_p_arjun_srivastava",
        "assist2": "w_p_giustino_porco",
        "details": ""
      },
      {
        "id": "e_g_w_1_g2",
        "type": "goal",
        "period": 2,
        "time": "02:30",
        "teamId": "w_timbits",
        "player": "p_1773774488345",
        "assist": "w_p_etienne_routhier",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_1_g3",
        "type": "goal",
        "period": 2,
        "time": "08:40",
        "teamId": "w_timbits",
        "player": "w_p_antoine_perreault",
        "assist": "w_p_benjamin_sasseville",
        "assist2": "w_p_jean_christophe_malo_pepin",
        "details": ""
      },
      {
        "id": "e_g_w_1_g4",
        "type": "goal",
        "period": 2,
        "time": "10:28",
        "teamId": "w_timbits",
        "player": "p_1773774488345",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_1_p1",
        "type": "penalty",
        "period": 2,
        "time": "13:30",
        "teamId": "w_timbits",
        "player": "w_p_etienne_routhier",
        "details": "Hooking",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_1_g5",
        "type": "goal",
        "period": 2,
        "time": "14:06",
        "teamId": "w_kraken",
        "player": "w_p_ben_siegl",
        "assist": "w_p_evan_getty",
        "assist2": "p_joshua_sylvain",
        "details": ""
      },
      {
        "id": "e_g_w_1_p2",
        "type": "penalty",
        "period": 2,
        "time": "14:31",
        "teamId": "w_kraken",
        "player": "w_p_ben_siegl",
        "details": "Tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_1_g6",
        "type": "goal",
        "period": 3,
        "time": "01:45",
        "teamId": "w_kraken",
        "player": "w_p_thomas_burton",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_1_g7",
        "type": "goal",
        "period": 3,
        "time": "09:05",
        "teamId": "w_kraken",
        "player": "w_p_ben_siegl",
        "assist": "",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_ephram_labonville_177914",
        "shotsFaced": 33,
        "goalsAgainst": 3,
        "saves": 30
      },
      "awayGoalie": {
        "playerId": "goalie_1775582169664",
        "shotsFaced": 35,
        "goalsAgainst": 4,
        "saves": 31
      }
    },
    "roster": {
      "homePlayers": [
        "goalie_ephram_labonville_177914",
        "p3",
        "w_p_ben_siegl",
        "p_joshua_sylvain",
        "w_p_thomas_burton",
        "w_p_evan_getty",
        "w_p_thomas_desveaux",
        "w_p_jacob_lacombe",
        "w_p_arjun_srivastava",
        "w_p_giustino_porco",
        "p_alexandre_beaudry_178001"
      ],
      "awayPlayers": [
        "goalie_1775582169664",
        "w_p_etienne_routhier",
        "w_p_antoine_perreault",
        "w_p_jacob_fournier",
        "w_p_benjamin_sasseville",
        "w_p_jean_christophe_malo_pepin",
        "w_p_francois_fontaine",
        "w_p_antoine_bertrand",
        "p_1773774488345"
      ]
    }
  },
  "g_w_2": {
    "gameId": "g_w_2",
    "events": [
      {
        "id": "e_g_w_2_g1",
        "type": "goal",
        "period": 1,
        "time": "03:54",
        "teamId": "w_bots",
        "player": "w_p_joshua_laekas",
        "assist": "p_1775579857302",
        "assist2": "p1",
        "details": ""
      },
      {
        "id": "e_g_w_2_g2",
        "type": "goal",
        "period": 1,
        "time": "06:00",
        "teamId": "w_seamen",
        "player": "w_p_devin_menary",
        "assist": "w_p_noah_bonspille",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_2_g3",
        "type": "goal",
        "period": 1,
        "time": "13:51",
        "teamId": "w_bots",
        "player": "w_p_joshua_laekas",
        "assist": "p1",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_2_g4",
        "type": "goal",
        "period": 2,
        "time": "04:54",
        "teamId": "w_bots",
        "player": "p_1767082317648",
        "assist": "p_1767082323831",
        "assist2": "p_1778475181683",
        "details": ""
      },
      {
        "id": "e_g_w_2_g5",
        "type": "goal",
        "period": 2,
        "time": "05:58",
        "teamId": "w_bots",
        "player": "p_1767082323831",
        "assist": "p_1778475181683",
        "assist2": "p3",
        "details": ""
      },
      {
        "id": "e_g_w_2_g6",
        "type": "goal",
        "period": 2,
        "time": "08:23",
        "teamId": "w_seamen",
        "player": "p_dylan_molinaro_sub",
        "assist": "w_p_noah_goyens",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_2_g7",
        "type": "goal",
        "period": 2,
        "time": "09:48",
        "teamId": "w_bots",
        "player": "w_p_joshua_laekas",
        "assist": "p_1775579857302",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_2_g8",
        "type": "goal",
        "period": 2,
        "time": "14:27",
        "teamId": "w_bots",
        "player": "p_1767082323831",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_2_g9",
        "type": "goal",
        "period": 3,
        "time": "03:59",
        "teamId": "w_seamen",
        "player": "w_p_brendan_walsh",
        "assist": "p_dylan_molinaro_sub",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_2_p1",
        "type": "penalty",
        "period": 3,
        "time": "05:40",
        "teamId": "w_seamen",
        "player": "w_p_alexandre_derome",
        "details": "Slashing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_2_g10",
        "type": "goal",
        "period": 3,
        "time": "09:43",
        "teamId": "w_bots",
        "player": "w_p_joshua_laekas",
        "assist": "p2",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_2_p2",
        "type": "penalty",
        "period": 3,
        "time": "11:40",
        "teamId": "w_seamen",
        "player": "p_dylan_molinaro_sub",
        "details": "Unsportsmanlike Conduct",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_2_p3",
        "type": "penalty",
        "period": 3,
        "time": "11:40",
        "teamId": "w_bots",
        "player": "p2",
        "details": "Roughing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_2_g11",
        "type": "goal",
        "period": 3,
        "time": "14:55",
        "teamId": "w_bots",
        "player": "p_1775579857302",
        "assist": "p1",
        "assist2": "",
        "details": "Empty Net"
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_adam_rizk",
        "shotsFaced": 30,
        "goalsAgainst": 7,
        "saves": 23
      },
      "awayGoalie": {
        "playerId": "goalie_1767082104234",
        "shotsFaced": 30,
        "goalsAgainst": 3,
        "saves": 27
      }
    },
    "roster": {
      "homePlayers": [
        "goalie_adam_rizk",
        "p_dylan_molinaro_sub",
        "p_ethan_black_sub",
        "w_p_brendan_walsh",
        "w_p_noah_goyens",
        "w_p_william_goyens",
        "w_p_noah_bonspille",
        "w_p_olivier_sylvain",
        "w_p_alexandre_derome",
        "w_p_devin_menary",
        "w_p_owen_dunn"
      ],
      "awayPlayers": [
        "goalie_1767082104234",
        "p_1767082310061",
        "p_1775579857302",
        "p3",
        "p_1767082302464",
        "p2",
        "p_1767082323831",
        "p_1767082317648",
        "p_1778475181683",
        "w_p_joshua_laekas",
        "p1"
      ]
    }
  },
  "g_w_3": {
    "gameId": "g_w_3",
    "events": [
      {
        "id": "e_g_w_3_g1",
        "type": "goal",
        "period": 1,
        "time": "06:06",
        "teamId": "w_bots",
        "player": "p_1778475181683",
        "assist": "p1",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_3_g2",
        "type": "goal",
        "period": 1,
        "time": "07:07",
        "teamId": "w_timbits",
        "player": "w_p_jean_christophe_malo_pepin",
        "assist": "w_p_jacob_fournier",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_3_g3",
        "type": "goal",
        "period": 1,
        "time": "10:17",
        "teamId": "w_bots",
        "player": "p2",
        "assist": "p1",
        "assist2": "p3",
        "details": ""
      },
      {
        "id": "e_g_w_3_g4",
        "type": "goal",
        "period": 2,
        "time": "05:07",
        "teamId": "w_bots",
        "player": "p1",
        "assist": "w_p_joshua_laekas",
        "assist2": "p_1775579857302",
        "details": ""
      },
      {
        "id": "e_g_w_3_g5",
        "type": "goal",
        "period": 2,
        "time": "10:48",
        "teamId": "w_bots",
        "player": "w_p_joshua_laekas",
        "assist": "p_1775579857302",
        "assist2": "p1",
        "details": ""
      },
      {
        "id": "e_g_w_3_g6",
        "type": "goal",
        "period": 2,
        "time": "14:07",
        "teamId": "w_bots",
        "player": "p_1767082317648",
        "assist": "p_1767082323831",
        "assist2": "p_1778475181683",
        "details": ""
      },
      {
        "id": "e_g_w_3_g7",
        "type": "goal",
        "period": 2,
        "time": "15:51",
        "teamId": "w_bots",
        "player": "w_p_joshua_laekas",
        "assist": "p_1775579857302",
        "assist2": "p1",
        "details": ""
      },
      {
        "id": "e_g_w_3_g8",
        "type": "goal",
        "period": 3,
        "time": "04:07",
        "teamId": "w_bots",
        "player": "p_1767082323831",
        "assist": "p_1778475181683",
        "assist2": "p_1767082310061",
        "details": ""
      },
      {
        "id": "e_g_w_3_g9",
        "type": "goal",
        "period": 3,
        "time": "06:33",
        "teamId": "w_bots",
        "player": "p3",
        "assist": "w_p_joshua_laekas",
        "assist2": "p_1775579857302",
        "details": ""
      },
      {
        "id": "e_g_w_3_g10",
        "type": "goal",
        "period": 3,
        "time": "11:20",
        "teamId": "w_timbits",
        "player": "w_p_etienne_routhier",
        "assist": "w_p_raphael_rivet",
        "assist2": "p_1773774610374",
        "details": ""
      },
      {
        "id": "e_g_w_3_g11",
        "type": "goal",
        "period": 3,
        "time": "12:14",
        "teamId": "w_timbits",
        "player": "w_p_etienne_routhier",
        "assist": "w_p_raphael_rivet",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1775582169664",
        "shotsFaced": 38,
        "goalsAgainst": 8,
        "saves": 30
      },
      "awayGoalie": {
        "playerId": "g1",
        "shotsFaced": 29,
        "goalsAgainst": 3,
        "saves": 26
      }
    },
    "roster": {
      "homePlayers": [
        "goalie_1775582169664",
        "w_p_etienne_routhier",
        "w_p_antoine_perreault",
        "w_p_jacob_fournier",
        "w_p_benjamin_sasseville",
        "w_p_jean_christophe_malo_pepin",
        "w_p_francois_fontaine",
        "w_p_antoine_bertrand",
        "w_p_raphael_rivet",
        "p_1771962890109",
        "p_1773774610374"
      ],
      "awayPlayers": [
        "g1",
        "p_1767082310061",
        "p_1775579857302",
        "p3",
        "p_1767082302464",
        "p2",
        "p_1767082323831",
        "p_1767082317648",
        "p_1778475181683",
        "w_p_joshua_laekas",
        "p1"
      ]
    }
  },
  "g_w_4": {
    "gameId": "g_w_4",
    "events": [
      {
        "id": "e_g_w_4_g1",
        "type": "goal",
        "period": 1,
        "time": "04:30",
        "teamId": "w_seamen",
        "player": "w_p_noah_bonspille",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_4_p1",
        "type": "penalty",
        "period": 1,
        "time": "08:30",
        "teamId": "w_kraken",
        "player": "w_p_arjun_srivastava",
        "details": "Tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_4_g2",
        "type": "goal",
        "period": 1,
        "time": "10:35",
        "teamId": "w_seamen",
        "player": "w_p_brendan_walsh",
        "assist": "p_liam_john_mckelvey_sub",
        "assist2": "w_p_owen_dunn",
        "details": ""
      },
      {
        "id": "e_g_w_4_g3",
        "type": "goal",
        "period": 1,
        "time": "11:10",
        "teamId": "w_kraken",
        "player": "p_nathan_lapointe_sub",
        "assist": "p_joshua_sylvain",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_4_g4",
        "type": "goal",
        "period": 2,
        "time": "00:00",
        "teamId": "w_kraken",
        "player": "w_p_joshua_laekas",
        "assist": "p3",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_4_g5",
        "type": "goal",
        "period": 2,
        "time": "03:45",
        "teamId": "w_seamen",
        "player": "w_p_brendan_walsh",
        "assist": "w_p_noah_bonspille",
        "assist2": "p_dylan_molinaro_sub",
        "details": ""
      },
      {
        "id": "e_g_w_4_p2",
        "type": "penalty",
        "period": 2,
        "time": "10:10",
        "teamId": "w_kraken",
        "player": "p_nathan_lapointe_sub",
        "details": "Hooking",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_4_g6",
        "type": "goal",
        "period": 2,
        "time": "13:00",
        "teamId": "w_seamen",
        "player": "w_p_noah_bonspille",
        "assist": "w_p_olivier_sylvain",
        "assist2": "w_p_noah_goyens",
        "details": ""
      },
      {
        "id": "e_g_w_4_p3",
        "type": "penalty",
        "period": 2,
        "time": "14:30",
        "teamId": "w_seamen",
        "player": "p_ethan_black_sub",
        "details": "Tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_4_g7",
        "type": "goal",
        "period": 3,
        "time": "12:55",
        "teamId": "w_seamen",
        "player": "w_p_noah_bonspille",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_4_p4",
        "type": "penalty",
        "period": 3,
        "time": "15:23",
        "teamId": "w_kraken",
        "player": "w_p_joshua_laekas",
        "details": "Hooking",
        "penaltyMinutes": 2
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_adam_rizk",
        "shotsFaced": 28,
        "goalsAgainst": 2,
        "saves": 26
      },
      "awayGoalie": {
        "playerId": "goalie_ephram_labonville_177914",
        "shotsFaced": 30,
        "goalsAgainst": 5,
        "saves": 25
      }
    },
    "roster": {
      "homePlayers": [
        "goalie_adam_rizk",
        "p_dylan_molinaro_sub",
        "p_ethan_black_sub",
        "w_p_brendan_walsh",
        "w_p_noah_goyens",
        "w_p_william_goyens",
        "w_p_noah_bonspille",
        "w_p_olivier_sylvain",
        "w_p_alexandre_derome",
        "w_p_owen_dunn",
        "p_liam_john_mckelvey_sub"
      ],
      "awayPlayers": [
        "goalie_ephram_labonville_177914",
        "p3",
        "w_p_ben_siegl",
        "p_joshua_sylvain",
        "w_p_jacob_lacombe",
        "w_p_arjun_srivastava",
        "w_p_giustino_porco",
        "p_nicholas_giacalone_178004",
        "w_p_joshua_laekas",
        "p_nathan_lapointe_sub",
        "p_ben_carr_sub"
      ]
    }
  },
  "g_w_5": {
    "gameId": "g_w_5",
    "events": [
      {
        "id": "e_g_w_5_g1",
        "type": "goal",
        "period": 1,
        "time": "03:41",
        "teamId": "w_bots",
        "player": "p_1767082323831",
        "assist": "p_1775579857302",
        "assist2": "p2",
        "details": ""
      },
      {
        "id": "e_g_w_5_p1",
        "type": "penalty",
        "period": 1,
        "time": "09:05",
        "teamId": "w_bots",
        "player": "p_1775579857302",
        "details": "Tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_5_g2",
        "type": "goal",
        "period": 1,
        "time": "15:57",
        "teamId": "w_kraken",
        "player": "w_p_ben_siegl",
        "assist": "p_ben_carr_sub",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_5_g3",
        "type": "goal",
        "period": 2,
        "time": "02:38",
        "teamId": "w_bots",
        "player": "p_1767082317648",
        "assist": "p1",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_5_p2",
        "type": "penalty",
        "period": 2,
        "time": "05:55",
        "teamId": "w_kraken",
        "player": "p_keean_herring_sub",
        "details": "Tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_5_g4",
        "type": "goal",
        "period": 2,
        "time": "08:45",
        "teamId": "w_bots",
        "player": "p2",
        "assist": "p_1767082323831",
        "assist2": "p_1778475181683",
        "details": ""
      },
      {
        "id": "e_g_w_5_g5",
        "type": "goal",
        "period": 2,
        "time": "12:10",
        "teamId": "w_bots",
        "player": "p_1775579857302",
        "assist": "p1",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_5_p3",
        "type": "penalty",
        "period": 2,
        "time": "13:45",
        "teamId": "w_kraken",
        "player": "w_p_thomas_burton",
        "details": "Tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_5_g6",
        "type": "goal",
        "period": 3,
        "time": "08:35",
        "teamId": "w_bots",
        "player": "p_1767082323831",
        "assist": "p_1767082317648",
        "assist2": "p_1767082310061",
        "details": ""
      },
      {
        "id": "e_g_w_5_g7",
        "type": "goal",
        "period": 3,
        "time": "14:15",
        "teamId": "w_bots",
        "player": "p_1767082323831",
        "assist": "p3",
        "assist2": "p2",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1767082104234",
        "shotsFaced": 21,
        "goalsAgainst": 1,
        "saves": 20
      },
      "awayGoalie": {
        "playerId": "g1",
        "shotsFaced": 40,
        "goalsAgainst": 6,
        "saves": 34
      }
    },
    "roster": {
      "homePlayers": [
        "goalie_1767082104234",
        "p_1767082310061",
        "p_1775579857302",
        "p3",
        "p_1767082302464",
        "p2",
        "p_1767082323831",
        "p_1767082317648",
        "p_1778475181683",
        "p1",
        "p_1778425131558"
      ],
      "awayPlayers": [
        "g1",
        "w_p_ben_siegl",
        "p_joshua_sylvain",
        "w_p_thomas_burton",
        "w_p_evan_getty",
        "w_p_thomas_desveaux",
        "w_p_jacob_lacombe",
        "w_p_arjun_srivastava",
        "w_p_giustino_porco",
        "p_nicholas_giacalone_178004",
        "p_ben_carr_sub",
        "p_keean_herring_sub"
      ]
    }
  },
  "g_w_6": {
    "gameId": "g_w_6",
    "events": [
      {
        "id": "e_g_w_6_g1",
        "type": "goal",
        "period": 1,
        "time": "05:35",
        "teamId": "w_seamen",
        "player": "w_p_brendan_walsh",
        "assist": "p_dylan_molinaro_sub",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_6_g2",
        "type": "goal",
        "period": 2,
        "time": "02:35",
        "teamId": "w_seamen",
        "player": "w_p_alexandre_derome",
        "assist": "w_p_noah_bonspille",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_6_g3",
        "type": "goal",
        "period": 2,
        "time": "15:34",
        "teamId": "w_seamen",
        "player": "w_p_brendan_walsh",
        "assist": "p_dylan_molinaro_sub",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_6_g4",
        "type": "goal",
        "period": 3,
        "time": "05:05",
        "teamId": "w_seamen",
        "player": "w_p_brendan_walsh",
        "assist": "p_dylan_molinaro_sub",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_6_g5",
        "type": "goal",
        "period": 3,
        "time": "08:35",
        "teamId": "w_seamen",
        "player": "w_p_alexandre_derome",
        "assist": "w_p_olivier_sylvain",
        "assist2": "w_p_owen_dunn",
        "details": ""
      },
      {
        "id": "e_g_w_6_g6",
        "type": "goal",
        "period": 3,
        "time": "12:10",
        "teamId": "w_seamen",
        "player": "w_p_brendan_walsh",
        "assist": "p_dylan_molinaro_sub",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_6_g7",
        "type": "goal",
        "period": 3,
        "time": "13:25",
        "teamId": "w_seamen",
        "player": "p_dylan_molinaro_sub",
        "assist": "w_p_noah_goyens",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_6_g8",
        "type": "goal",
        "period": 3,
        "time": "15:59",
        "teamId": "w_timbits",
        "player": "p_1775582149892",
        "assist": "p1",
        "assist2": "w_p_benjamin_sasseville",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_adam_rizk",
        "shotsFaced": 26,
        "goalsAgainst": 1,
        "saves": 25
      },
      "awayGoalie": {
        "playerId": "goalie_1775582169664",
        "shotsFaced": 44,
        "goalsAgainst": 7,
        "saves": 37
      }
    },
    "roster": {
      "homePlayers": [
        "goalie_adam_rizk",
        "p_dylan_molinaro_sub",
        "p_ethan_black_sub",
        "w_p_brendan_walsh",
        "w_p_noah_goyens",
        "w_p_william_goyens",
        "w_p_noah_bonspille",
        "w_p_olivier_sylvain",
        "w_p_alexandre_derome",
        "w_p_devin_menary",
        "w_p_owen_dunn"
      ],
      "awayPlayers": [
        "goalie_1775582169664",
        "w_p_antoine_perreault",
        "w_p_jacob_fournier",
        "w_p_benjamin_sasseville",
        "w_p_francois_fontaine",
        "w_p_antoine_bertrand",
        "p_1775580097968",
        "p_1775582149892",
        "w_p_raphael_rivet",
        "p_1771962941457",
        "p1"
      ]
    }
  },
  "g_w_8": {
    "gameId": "g_w_8",
    "events": [
      {
        "id": "e_g_w_8_g1",
        "type": "goal",
        "period": 1,
        "time": "02:35",
        "teamId": "w_seamen",
        "player": "w_p_brendan_walsh",
        "assist": "w_p_noah_goyens",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_8_g2",
        "type": "goal",
        "period": 1,
        "time": "07:08",
        "teamId": "w_bots",
        "player": "p_1767082317648",
        "assist": "p_1775579857302",
        "assist2": "p1",
        "details": ""
      },
      {
        "id": "e_g_w_8_g3",
        "type": "goal",
        "period": 1,
        "time": "13:04",
        "teamId": "w_seamen",
        "player": "w_p_william_goyens",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_8_g4",
        "type": "goal",
        "period": 1,
        "time": "14:07",
        "teamId": "w_seamen",
        "player": "p_ethan_black_sub",
        "assist": "w_p_alexandre_derome",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_8_p1",
        "type": "penalty",
        "period": 2,
        "time": "04:15",
        "teamId": "w_bots",
        "player": "p3",
        "details": "Hooking",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_8_g5",
        "type": "goal",
        "period": 2,
        "time": "12:08",
        "teamId": "w_bots",
        "player": "p_1767082323831",
        "assist": "p_1775579857302",
        "assist2": "p2",
        "details": ""
      },
      {
        "id": "e_g_w_8_g6",
        "type": "goal",
        "period": 2,
        "time": "15:20",
        "teamId": "w_bots",
        "player": "p2",
        "assist": "p_1775579857302",
        "assist2": "p_1767082317648",
        "details": ""
      },
      {
        "id": "e_g_w_8_g7",
        "type": "goal",
        "period": 3,
        "time": "02:54",
        "teamId": "w_seamen",
        "player": "w_p_noah_goyens",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_8_g8",
        "type": "goal",
        "period": 3,
        "time": "07:45",
        "teamId": "w_seamen",
        "player": "p_ethan_black_sub",
        "assist": "w_p_alexandre_derome",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_8_g9",
        "type": "goal",
        "period": 3,
        "time": "12:35",
        "teamId": "w_bots",
        "player": "p_1767082323831",
        "assist": "p_1775579857302",
        "assist2": "p1",
        "details": ""
      },
      {
        "id": "e_g_w_8_g10",
        "type": "goal",
        "period": 3,
        "time": "15:25",
        "teamId": "w_bots",
        "player": "p_1767082323831",
        "assist": "p2",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_8_g11",
        "type": "goal",
        "period": 4,
        "time": "SO",
        "teamId": "w_seamen",
        "player": "p_ethan_black_sub",
        "assist": "",
        "assist2": "",
        "details": "Shootout Deciding Goal"
      }
    ],
    "shootout": [
      {
        "round": 1,
        "homePlayer": "w_p_owen_dunn",
        "homeResult": "miss",
        "awayPlayer": "p_1775579857302",
        "awayResult": "miss"
      },
      {
        "round": 2,
        "homePlayer": "p_dylan_molinaro_sub",
        "homeResult": "miss",
        "awayPlayer": "p_1767082323831",
        "awayResult": "miss"
      },
      {
        "round": 3,
        "homePlayer": "w_p_alexandre_derome",
        "homeResult": "miss",
        "awayPlayer": "p1",
        "awayResult": "miss"
      },
      {
        "round": 4,
        "homePlayer": "w_p_brendan_walsh",
        "homeResult": "miss",
        "awayPlayer": "p_1767082317648",
        "awayResult": "miss"
      },
      {
        "round": 5,
        "homePlayer": "p_ethan_black_sub",
        "homeResult": "goal",
        "awayPlayer": "p2",
        "awayResult": "miss"
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_adam_rizk",
        "shotsFaced": 43,
        "goalsAgainst": 5,
        "saves": 38
      },
      "awayGoalie": {
        "playerId": "goalie_1775582169664",
        "shotsFaced": 36,
        "goalsAgainst": 5,
        "saves": 31
      }
    },
    "roster": {
      "homePlayers": [
        "goalie_adam_rizk",
        "p_dylan_molinaro_sub",
        "p_ethan_black_sub",
        "w_p_brendan_walsh",
        "w_p_noah_goyens",
        "w_p_william_goyens",
        "w_p_noah_bonspille",
        "w_p_olivier_sylvain",
        "w_p_alexandre_derome",
        "w_p_devin_menary",
        "w_p_owen_dunn",
        "p_liam_john_mckelvey_sub"
      ],
      "awayPlayers": [
        "goalie_1775582169664",
        "p_1767082310061",
        "p_1775579857302",
        "p3",
        "p4",
        "p_1767082302464",
        "p2",
        "p_1767082323831",
        "p_1767082317648",
        "p1",
        "p_1775580097968",
        "p_1778425131558",
        "p_1775582149892"
      ]
    }
  },
  "g_w_9": {
    "gameId": "g_w_9",
    "events": [
      {
        "id": "e_g_w_9_g1",
        "type": "goal",
        "period": 1,
        "time": "03:55",
        "teamId": "w_bots",
        "player": "p_1775579857302",
        "assist": "p_1767082310061",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_9_p1",
        "type": "penalty",
        "period": 1,
        "time": "05:30",
        "teamId": "w_bots",
        "player": "p2",
        "details": "Roughing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_9_g2",
        "type": "goal",
        "period": 1,
        "time": "12:15",
        "teamId": "w_bots",
        "player": "p_1767082317648",
        "assist": "p2",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_9_g3",
        "type": "goal",
        "period": 1,
        "time": "13:45",
        "teamId": "w_timbits",
        "player": "p_1773774485424",
        "assist": "w_p_antoine_perreault",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_9_g4",
        "type": "goal",
        "period": 2,
        "time": "03:35",
        "teamId": "w_timbits",
        "player": "w_p_francois_fontaine",
        "assist": "p_1773774486160",
        "assist2": "w_p_antoine_perreault",
        "details": ""
      },
      {
        "id": "e_g_w_9_p2",
        "type": "penalty",
        "period": 2,
        "time": "10:00",
        "teamId": "w_timbits",
        "player": "p_1773774486160",
        "details": "Tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_9_g5",
        "type": "goal",
        "period": 2,
        "time": "10:15",
        "teamId": "w_timbits",
        "player": "p_1778475181683",
        "assist": "p_1767082323831",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_9_g6",
        "type": "goal",
        "period": 3,
        "time": "01:55",
        "teamId": "w_timbits",
        "player": "w_p_etienne_routhier",
        "assist": "p_1767082323831",
        "assist2": "p_1773774485424",
        "details": ""
      },
      {
        "id": "e_g_w_9_g7",
        "type": "goal",
        "period": 3,
        "time": "04:15",
        "teamId": "w_bots",
        "player": "p_1775579857302",
        "assist": "p_1767082317648",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_9_g8",
        "type": "goal",
        "period": 3,
        "time": "05:45",
        "teamId": "w_timbits",
        "player": "p_1778475181683",
        "assist": "p_1767082323831",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_9_g9",
        "type": "goal",
        "period": 3,
        "time": "08:25",
        "teamId": "w_timbits",
        "player": "w_p_francois_fontaine",
        "assist": "p_1773774486160",
        "assist2": "p_1773774485424",
        "details": ""
      },
      {
        "id": "e_g_w_9_g10",
        "type": "goal",
        "period": 3,
        "time": "08:55",
        "teamId": "w_bots",
        "player": "p_1775579857302",
        "assist": "p2",
        "assist2": "p_1767082317648",
        "details": ""
      },
      {
        "id": "e_g_w_9_g11",
        "type": "goal",
        "period": 3,
        "time": "12:45",
        "teamId": "w_timbits",
        "player": "p_1767082323831",
        "assist": "p_1778475181683",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_9_g12",
        "type": "goal",
        "period": 3,
        "time": "15:15",
        "teamId": "w_bots",
        "player": "p_1778425131558",
        "assist": "p1",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1767082104234",
        "shotsFaced": 33,
        "goalsAgainst": 5,
        "saves": 28
      },
      "awayGoalie": {
        "playerId": "goalie_1775582169664",
        "shotsFaced": 33,
        "goalsAgainst": 7,
        "saves": 26
      }
    },
    "roster": {
      "homePlayers": [
        "goalie_1767082104234",
        "w_p_etienne_routhier",
        "w_p_antoine_perreault",
        "w_p_francois_fontaine",
        "w_p_antoine_bertrand",
        "w_p_raphael_rivet",
        "p_1767082323831",
        "p_1778475181683",
        "w_p_vincent_robert",
        "p_laurent_loiselle_sub",
        "p_1773774486160",
        "p_1773774485424"
      ],
      "awayPlayers": [
        "goalie_1775582169664",
        "p_1767082310061",
        "p_1775579857302",
        "p3",
        "p4",
        "p_1767082302464",
        "p2",
        "p_1775580097968",
        "p_1767082317648",
        "p1",
        "p_1778425131558"
      ]
    }
  },
  "g_w_10": {
    "gameId": "g_w_10",
    "events": [
      {
        "id": "e_g_w_10_g1",
        "type": "goal",
        "period": 1,
        "time": "13:41",
        "teamId": "w_seamen",
        "player": "w_p_alexandre_derome",
        "assist": "w_p_noah_goyens",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_10_g2",
        "type": "goal",
        "period": 1,
        "time": "14:37",
        "teamId": "w_seamen",
        "player": "w_p_alexandre_derome",
        "assist": "w_p_olivier_sylvain",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_10_g3",
        "type": "goal",
        "period": 2,
        "time": "04:35",
        "teamId": "w_kraken",
        "player": "p_joshua_sylvain",
        "assist": "p4",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_10_g4",
        "type": "goal",
        "period": 3,
        "time": "02:45",
        "teamId": "w_seamen",
        "player": "w_p_devin_menary",
        "assist": "p_ethan_black_sub",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_10_g5",
        "type": "goal",
        "period": 3,
        "time": "05:15",
        "teamId": "w_seamen",
        "player": "w_p_olivier_sylvain",
        "assist": "w_p_alexandre_derome",
        "assist2": "w_p_noah_bonspille",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_adam_rizk",
        "shotsFaced": 26,
        "goalsAgainst": 1,
        "saves": 25
      },
      "awayGoalie": {
        "playerId": "goalie_elliot_lavoie_sub",
        "shotsFaced": 36,
        "goalsAgainst": 4,
        "saves": 32
      }
    },
    "roster": {
      "homePlayers": [
        "goalie_adam_rizk",
        "p_dylan_molinaro_sub",
        "p_ethan_black_sub",
        "w_p_brendan_walsh",
        "w_p_noah_goyens",
        "w_p_william_goyens",
        "w_p_noah_bonspille",
        "w_p_olivier_sylvain",
        "w_p_alexandre_derome",
        "w_p_devin_menary",
        "w_p_owen_dunn"
      ],
      "awayPlayers": [
        "goalie_elliot_lavoie_sub",
        "p3",
        "w_p_ben_siegl",
        "p_joshua_sylvain",
        "w_p_jacob_lacombe",
        "w_p_arjun_srivastava",
        "w_p_giustino_porco",
        "p4",
        "p_nathan_lapointe_sub",
        "p_ben_carr_sub",
        "p1"
      ]
    }
  },
  "g_w_7": {
    "gameId": "g_w_7",
    "events": [
      {
        "id": "e_g_w_7_g1",
        "type": "goal",
        "period": 1,
        "time": "08:00",
        "teamId": "w_kraken",
        "player": "w_p_ben_siegl",
        "assist": "w_p_thomas_burton",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_7_p1",
        "type": "penalty",
        "period": 1,
        "time": "09:10",
        "teamId": "w_kraken",
        "player": "p_joshua_sylvain",
        "details": "Tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_7_g2",
        "type": "goal",
        "period": 1,
        "time": "13:30",
        "teamId": "w_kraken",
        "player": "p3",
        "assist": "w_p_joshua_laekas",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_7_g3",
        "type": "goal",
        "period": 2,
        "time": "02:45",
        "teamId": "w_kraken",
        "player": "w_p_thomas_burton",
        "assist": "p_joshua_sylvain",
        "assist2": "w_p_joshua_laekas",
        "details": ""
      },
      {
        "id": "e_g_w_7_g4",
        "type": "goal",
        "period": 2,
        "time": "08:55",
        "teamId": "w_kraken",
        "player": "w_p_joshua_laekas",
        "assist": "w_p_ben_siegl",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_7_g5",
        "type": "goal",
        "period": 2,
        "time": "13:30",
        "teamId": "w_kraken",
        "player": "p_joshua_sylvain",
        "assist": "p_guillaume_cote_sub",
        "assist2": "w_p_ben_siegl",
        "details": ""
      },
      {
        "id": "e_g_w_7_g6",
        "type": "goal",
        "period": 2,
        "time": "15:55",
        "teamId": "w_kraken",
        "player": "p4",
        "assist": "w_p_thomas_desveaux",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_7_g7",
        "type": "goal",
        "period": 3,
        "time": "01:00",
        "teamId": "w_kraken",
        "player": "w_p_thomas_desveaux",
        "assist": "w_p_joshua_laekas",
        "assist2": "p4",
        "details": ""
      },
      {
        "id": "e_g_w_7_g8",
        "type": "goal",
        "period": 3,
        "time": "03:45",
        "teamId": "w_timbits",
        "player": "p_1773774486881",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_7_g9",
        "type": "goal",
        "period": 3,
        "time": "06:20",
        "teamId": "w_timbits",
        "player": "p_1767082323831",
        "assist": "p_1773774486881",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_7_g10",
        "type": "goal",
        "period": 3,
        "time": "13:52",
        "teamId": "w_kraken",
        "player": "w_p_ben_siegl",
        "assist": "w_p_joshua_laekas",
        "assist2": "p3",
        "details": ""
      },
      {
        "id": "e_g_w_7_g11",
        "type": "goal",
        "period": 3,
        "time": "15:30",
        "teamId": "w_kraken",
        "player": "p4",
        "assist": "w_p_arjun_srivastava",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_ephram_labonville_177914",
        "shotsFaced": 15,
        "goalsAgainst": 2,
        "saves": 13
      },
      "awayGoalie": {
        "playerId": "goalie_1775582169664",
        "shotsFaced": 33,
        "goalsAgainst": 9,
        "saves": 24
      }
    },
    "roster": {
      "homePlayers": [
        "goalie_ephram_labonville_177914",
        "p3",
        "w_p_ben_siegl",
        "p_joshua_sylvain",
        "w_p_thomas_burton",
        "w_p_thomas_desveaux",
        "w_p_arjun_srivastava",
        "w_p_giustino_porco",
        "p4",
        "w_p_joshua_laekas",
        "p_guillaume_cote_sub"
      ],
      "awayPlayers": [
        "goalie_1775582169664",
        "w_p_etienne_routhier",
        "w_p_antoine_perreault",
        "w_p_francois_fontaine",
        "w_p_antoine_bertrand",
        "w_p_raphael_rivet",
        "p_1767082323831",
        "w_p_vincent_robert",
        "p_1773774486881",
        "p_zackary_thorne_sub",
        "p_ben_carr_sub"
      ]
    }
  },
  "g_w_12": {
    "gameId": "g_w_12",
    "referees": ["Nathan Auclair", "Mathis Maurice"],
    "shots": {
      "home": 48,
      "away": 14
    },
    "events": [
      {
        "id": "e_g_w_12_g1",
        "type": "goal",
        "period": 1,
        "time": "05:25",
        "teamId": "w_timbits",
        "player": "p_1767082323831",
        "assist": "p_1778475181683",
        "assist2": "p_1771962941457",
        "details": ""
      },
      {
        "id": "e_g_w_12_g2",
        "type": "goal",
        "period": 1,
        "time": "15:32",
        "teamId": "w_seamen",
        "player": "p_dylan_molinaro_sub",
        "assist": "w_p_brendan_walsh",
        "assist2": "p_ethan_black_sub",
        "details": ""
      },
      {
        "id": "e_g_w_12_g3",
        "type": "goal",
        "period": 2,
        "time": "09:45",
        "teamId": "w_timbits",
        "player": "w_p_jacob_fournier",
        "assist": "w_p_etienne_routhier",
        "assist2": "p_1771962941457",
        "details": ""
      },
      {
        "id": "e_g_w_12_p1",
        "type": "penalty",
        "period": 2,
        "time": "14:00",
        "teamId": "w_timbits",
        "player": "w_p_vincent_robert",
        "details": "Tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_12_g4",
        "type": "goal",
        "period": 3,
        "time": "00:45",
        "teamId": "w_seamen",
        "player": "w_p_brendan_walsh",
        "assist": "p_ethan_black_sub",
        "assist2": "p_dylan_molinaro_sub",
        "details": ""
      },
      {
        "id": "e_g_w_12_g5",
        "type": "goal",
        "period": 3,
        "time": "03:10",
        "teamId": "w_seamen",
        "player": "w_p_noah_bonspille",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_12_g6",
        "type": "goal",
        "period": 3,
        "time": "06:25",
        "teamId": "w_seamen",
        "player": "p_dylan_molinaro_sub",
        "assist": "w_p_brendan_walsh",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_12_g7",
        "type": "goal",
        "period": 3,
        "time": "08:15",
        "teamId": "w_seamen",
        "player": "w_p_alexandre_derome",
        "assist": "w_p_noah_bonspille",
        "assist2": "w_p_william_goyens",
        "details": ""
      },
      {
        "id": "e_g_w_12_p2",
        "type": "penalty",
        "period": 3,
        "time": "10:00",
        "teamId": "w_timbits",
        "player": "p_1767082323831",
        "details": "Tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_12_g8",
        "type": "goal",
        "period": 3,
        "time": "14:06",
        "teamId": "w_seamen",
        "player": "w_p_olivier_sylvain",
        "assist": "w_p_alexandre_derome",
        "assist2": "w_p_owen_dunn",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_charles_plouffe_sub",
        "shotsFaced": 14,
        "goalsAgainst": 2,
        "saves": 12
      },
      "awayGoalie": {
        "playerId": "goalie_1767082104234",
        "shotsFaced": 48,
        "goalsAgainst": 6,
        "saves": 42
      }
    },
    "roster": {
      "homePlayers": [
        "goalie_charles_plouffe_sub",
        "p_dylan_molinaro_sub",
        "p_ethan_black_sub",
        "w_p_brendan_walsh",
        "w_p_noah_goyens",
        "w_p_william_goyens",
        "w_p_noah_bonspille",
        "w_p_olivier_sylvain",
        "w_p_alexandre_derome",
        "w_p_devin_menary",
        "w_p_owen_dunn"
      ],
      "awayPlayers": [
        "goalie_1767082104234",
        "w_p_etienne_routhier",
        "w_p_antoine_perreault",
        "w_p_jacob_fournier",
        "p_1767082323831",
        "p_1778475181683",
        "w_p_vincent_robert",
        "p_ben_carr_sub",
        "p_1771962941457"
      ]
    },
    "absentPlayers": {
      "homePlayers": [
        "goalie_adam_rizk"
      ],
      "awayPlayers": [
        "w_p_benjamin_sasseville",
        "w_p_jean_christophe_malo_pepin",
        "w_p_francois_fontaine",
        "w_p_antoine_bertrand",
        "w_p_raphael_rivet"
      ]
    },
    "playerNumbers": {
      "goalie_charles_plouffe_sub": "30",
      "goalie_adam_rizk": "30",
      "p_dylan_molinaro_sub": "7",
      "p_ethan_black_sub": "19",
      "w_p_brendan_walsh": "18",
      "w_p_noah_goyens": "20",
      "w_p_william_goyens": "14",
      "w_p_noah_bonspille": "5",
      "w_p_olivier_sylvain": "8",
      "w_p_alexandre_derome": "12",
      "w_p_devin_menary": "13",
      "w_p_owen_dunn": "11",
      "goalie_1767082104234": "30",
      "w_p_etienne_routhier": "0",
      "w_p_antoine_perreault": "44",
      "w_p_jacob_fournier": "66",
      "p_1767082323831": "4",
      "p_1778475181683": "3",
      "w_p_vincent_robert": "37",
      "p_ben_carr_sub": "1",
      "p_1771962941457": "20",
      "w_p_benjamin_sasseville": "3",
      "w_p_jean_christophe_malo_pepin": "7",
      "w_p_francois_fontaine": "6",
      "w_p_antoine_bertrand": "2",
      "w_p_raphael_rivet": "55"
    }
  },
  "g_w_11": {
    "gameId": "g_w_11",
    "events": [
      {
        "id": "e_g_w_11_g1",
        "type": "goal",
        "period": 1,
        "time": "05:55",
        "teamId": "w_bots",
        "player": "p_1767082317648",
        "assist": "p1",
        "assist2": "p_1767082310061",
        "details": ""
      },
      {
        "id": "e_g_w_11_g2",
        "type": "goal",
        "period": 1,
        "time": "07:48",
        "teamId": "w_kraken",
        "player": "p4",
        "assist": "w_p_evan_getty",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_11_p1",
        "type": "penalty",
        "period": 1,
        "time": "11:42",
        "teamId": "w_kraken",
        "player": "w_p_thomas_burton",
        "details": "tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_11_g3",
        "type": "goal",
        "period": 1,
        "time": "15:00",
        "teamId": "w_bots",
        "player": "p_1775579857302",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_11_g4",
        "type": "goal",
        "period": 1,
        "time": "15:30",
        "teamId": "w_bots",
        "player": "p1",
        "assist": "p_1767082310061",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_11_g5",
        "type": "goal",
        "period": 2,
        "time": "05:35",
        "teamId": "w_kraken",
        "player": "p_joshua_sylvain",
        "assist": "w_p_ben_siegl",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_11_g6",
        "type": "goal",
        "period": 2,
        "time": "08:45",
        "teamId": "w_bots",
        "player": "p_nicolas_primiani_sub",
        "assist": "p_1775579857302",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_11_g7",
        "type": "goal",
        "period": 2,
        "time": "10:15",
        "teamId": "w_kraken",
        "player": "w_p_ben_siegl",
        "assist": "p_joshua_sylvain",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_11_g8",
        "type": "goal",
        "period": 2,
        "time": "13:15",
        "teamId": "w_bots",
        "player": "p1",
        "assist": "p_nicolas_primiani_sub",
        "assist2": "p_1767082310061",
        "details": ""
      },
      {
        "id": "e_g_w_11_g9",
        "type": "goal",
        "period": 3,
        "time": "09:05",
        "teamId": "w_bots",
        "player": "p_nicolas_primiani_sub",
        "assist": "p_1767082310061",
        "assist2": "p1",
        "details": ""
      },
      {
        "id": "e_g_w_11_g10",
        "type": "goal",
        "period": 3,
        "time": "14:10",
        "teamId": "w_kraken",
        "player": "p4",
        "assist": "w_p_ben_siegl",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_11_g11",
        "type": "goal",
        "period": 3,
        "time": "15:30",
        "teamId": "w_bots",
        "player": "p_nicolas_primiani_sub",
        "assist": "p_1775579857302",
        "assist2": "p1",
        "details": "Empty Net"
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1775582169664",
        "shotsFaced": 32,
        "goalsAgainst": 4,
        "saves": 28
      },
      "awayGoalie": {
        "playerId": "goalie_ephram_labonville_177914",
        "shotsFaced": 34,
        "goalsAgainst": 6,
        "saves": 28
      }
    },
    "roster": {
      "homePlayers": [
        "goalie_1775582169664",
        "p_1767082310061",
        "p_1775579857302",
        "p_1775580097968",
        "p_1767082317648",
        "p1",
        "p_ethan_black_sub",
        "p_ben_carr_sub",
        "p_nicolas_primiani_sub"
      ],
      "awayPlayers": [
        "goalie_ephram_labonville_177914",
        "p3",
        "w_p_ben_siegl",
        "p_joshua_sylvain",
        "w_p_thomas_burton",
        "w_p_evan_getty",
        "w_p_thomas_desveaux",
        "w_p_jacob_lacombe",
        "w_p_giustino_porco",
        "p_nicholas_giacalone_178004",
        "p4"
      ]
    },
    "absentPlayers": {
      "homePlayers": [
        "p3",
        "p4",
        "p_1767082302464",
        "p2",
        "p_1775582149892"
      ],
      "awayPlayers": [
        "w_p_arjun_srivastava"
      ]
    },
    "shots": {
      "home": 34,
      "away": 32
    },
    "referees": [
      "Félix Belleau",
      "Nathan Auclair",
      "Mathis Maurice"
    ],
    "playerNumbers": {
      "goalie_1775582169664": "0",
      "p_1767082310061": "55",
      "p_1775579857302": "76",
      "p_1775580097968": "3",
      "p_1767082317648": "88",
      "p1": "94",
      "p_ethan_black_sub": "40",
      "p_ben_carr_sub": "11",
      "p_nicolas_primiani_sub": "13",
      "goalie_ephram_labonville_177914": "30",
      "p3": "43",
      "w_p_ben_siegl": "18",
      "p_joshua_sylvain": "4",
      "w_p_thomas_burton": "2",
      "w_p_evan_getty": "8",
      "w_p_thomas_desveaux": "17",
      "w_p_jacob_lacombe": "19",
      "w_p_giustino_porco": "0",
      "p_nicholas_giacalone_178004": "77",
      "p4": "23",
      "p_1767082302464": "3",
      "p2": "73",
      "w_p_arjun_srivastava": "29"
    }
  },
  "g_w_13": {
    "gameId": "g_w_13",
    "events": [
      {
        "id": "e_g_w_13_g1",
        "type": "goal",
        "period": 1,
        "time": "08:15",
        "teamId": "w_timbits",
        "player": "w_p_etienne_routhier",
        "assist": "p_1767082323831",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_13_g2",
        "type": "goal",
        "period": 1,
        "time": "09:10",
        "teamId": "w_timbits",
        "player": "p_1778475181683",
        "assist": "w_p_etienne_routhier",
        "assist2": "p_1767082323831",
        "details": ""
      },
      {
        "id": "e_g_w_13_g3",
        "type": "goal",
        "period": 1,
        "time": "10:45",
        "teamId": "w_kraken",
        "player": "w_p_arjun_srivastava",
        "assist": "w_p_ben_siegl",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_13_g4",
        "type": "goal",
        "period": 1,
        "time": "12:35",
        "teamId": "w_timbits",
        "player": "p_1778475181683",
        "assist": "p_1767082323831",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_13_g5",
        "type": "goal",
        "period": 2,
        "time": "03:05",
        "teamId": "w_timbits",
        "player": "p_1767082323831",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_13_p1",
        "type": "penalty",
        "period": 2,
        "time": "05:35",
        "teamId": "w_timbits",
        "player": "w_p_benjamin_sasseville",
        "details": "rudess",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_13_p2",
        "type": "penalty",
        "period": 2,
        "time": "09:55",
        "teamId": "w_kraken",
        "player": "p_kenshin_fontaine_sub",
        "details": "cross-check",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_13_g6",
        "type": "goal",
        "period": 2,
        "time": "14:45",
        "teamId": "w_kraken",
        "player": "w_p_thomas_burton",
        "assist": "w_p_ben_siegl",
        "assist2": "w_p_evan_getty",
        "details": ""
      },
      {
        "id": "e_g_w_13_p3",
        "type": "penalty",
        "period": 3,
        "time": "03:00",
        "teamId": "w_timbits",
        "player": "w_p_antoine_perreault",
        "details": "checking",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_13_p4",
        "type": "penalty",
        "period": 3,
        "time": "03:00",
        "teamId": "w_kraken",
        "player": "w_p_giustino_porco",
        "details": "checking",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_13_g7",
        "type": "goal",
        "period": 3,
        "time": "05:30",
        "teamId": "w_timbits",
        "player": "p_1767082323831",
        "assist": "p1",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_13_g8",
        "type": "goal",
        "period": 3,
        "time": "07:45",
        "teamId": "w_kraken",
        "player": "w_p_ben_siegl",
        "assist": "w_p_thomas_burton",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_13_g9",
        "type": "goal",
        "period": 3,
        "time": "08:45",
        "teamId": "w_timbits",
        "player": "p_1778475181683",
        "assist": "p_1767082323831",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_13_g10",
        "type": "goal",
        "period": 3,
        "time": "09:10",
        "teamId": "w_timbits",
        "player": "p_1767082323831",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_13_g11",
        "type": "goal",
        "period": 3,
        "time": "11:45",
        "teamId": "w_timbits",
        "player": "p_1778475181683",
        "assist": "w_p_benjamin_sasseville",
        "assist2": "p_1767082323831",
        "details": ""
      },
      {
        "id": "e_g_w_13_g12",
        "type": "goal",
        "period": 3,
        "time": "12:25",
        "teamId": "w_timbits",
        "player": "w_p_vincent_robert",
        "assist": "w_p_antoine_perreault",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_maxime_dupre_sub",
        "shotsFaced": 23,
        "goalsAgainst": 9,
        "saves": 14
      },
      "awayGoalie": {
        "playerId": "g1",
        "shotsFaced": 32,
        "goalsAgainst": 3,
        "saves": 29
      }
    },
    "roster": {
      "homePlayers": [
        "goalie_maxime_dupre_sub",
        "p3",
        "w_p_ben_siegl",
        "w_p_thomas_burton",
        "w_p_evan_getty",
        "w_p_thomas_desveaux",
        "w_p_jacob_lacombe",
        "w_p_arjun_srivastava",
        "w_p_giustino_porco",
        "p4",
        "p_kenshin_fontaine_sub"
      ],
      "awayPlayers": [
        "g1",
        "w_p_etienne_routhier",
        "w_p_antoine_perreault",
        "w_p_benjamin_sasseville",
        "p_1767082323831",
        "p_1778475181683",
        "w_p_vincent_robert",
        "p1"
      ]
    },
    "absentPlayers": {
      "homePlayers": [
        "goalie_ephram_labonville_177914",
        "p_joshua_sylvain",
        "p_nicholas_giacalone_178004"
      ],
      "awayPlayers": [
        "goalie_1767082104234",
        "w_p_jacob_fournier",
        "w_p_jean_christophe_malo_pepin",
        "w_p_francois_fontaine",
        "w_p_antoine_bertrand",
        "w_p_raphael_rivet"
      ]
    },
    "shots": {
      "home": 32,
      "away": 23
    },
    "referees": [
      "Nathan Auclair",
      "Shawn Gourde"
    ],
    "playerNumbers": {
      "goalie_maxime_dupre_sub": "67",
      "p3": "43",
      "w_p_ben_siegl": "11",
      "w_p_thomas_burton": "2",
      "w_p_evan_getty": "8",
      "w_p_thomas_desveaux": "17",
      "w_p_jacob_lacombe": "19",
      "w_p_arjun_srivastava": "29",
      "w_p_giustino_porco": "0",
      "p4": "23",
      "p_kenshin_fontaine_sub": "46",
      "goalie_ephram_labonville_177914": "30",
      "p_joshua_sylvain": "4",
      "p_nicholas_giacalone_178004": "77",
      "g1": "30",
      "w_p_etienne_routhier": "0",
      "w_p_antoine_perreault": "44",
      "w_p_benjamin_sasseville": "3",
      "p_1767082323831": "4",
      "p_1778475181683": "13",
      "w_p_vincent_robert": "37",
      "p1": "88",
      "goalie_1767082104234": "30",
      "w_p_jacob_fournier": "66",
      "w_p_jean_christophe_malo_pepin": "7",
      "w_p_francois_fontaine": "6",
      "w_p_antoine_bertrand": "2",
      "w_p_raphael_rivet": "55"
    }
  },
  "g_w_14": {
    "gameId": "g_w_14",
    "events": [
      {
        "id": "e_g_w_14_g1",
        "type": "goal",
        "period": 1,
        "time": "07:36",
        "teamId": "w_seamen",
        "player": "w_p_brendan_walsh",
        "assist": "w_p_devin_menary",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_14_g2",
        "type": "goal",
        "period": 1,
        "time": "14:48",
        "teamId": "w_bots",
        "player": "p_1775579857302",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_14_g3",
        "type": "goal",
        "period": 1,
        "time": "14:48",
        "teamId": "w_bots",
        "player": "p_ben_carr_sub",
        "assist": "p_1775582149892",
        "assist2": "p4",
        "details": ""
      },
      {
        "id": "e_g_w_14_g4",
        "type": "goal",
        "period": 2,
        "time": "03:32",
        "teamId": "w_seamen",
        "player": "w_p_noah_bonspille",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_14_p1",
        "type": "penalty",
        "period": 2,
        "time": "05:12",
        "teamId": "w_bots",
        "player": "p_1775579857302",
        "details": "Tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_14_g5",
        "type": "goal",
        "period": 2,
        "time": "07:36",
        "teamId": "w_seamen",
        "player": "w_p_olivier_sylvain",
        "assist": "w_p_noah_bonspille",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_14_g6",
        "type": "goal",
        "period": 3,
        "time": "05:12",
        "teamId": "w_bots",
        "player": "p_1775579857302",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_14_g7",
        "type": "goal",
        "period": 3,
        "time": "05:12",
        "teamId": "w_seamen",
        "player": "p_ethan_black_sub",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_14_g8",
        "type": "goal",
        "period": 3,
        "time": "08:48",
        "teamId": "w_seamen",
        "player": "p_ethan_black_sub",
        "assist": "w_p_olivier_sylvain",
        "assist2": "w_p_noah_bonspille",
        "details": ""
      },
      {
        "id": "e_g_w_14_g9",
        "type": "goal",
        "period": 3,
        "time": "10:00",
        "teamId": "w_seamen",
        "player": "p_dylan_molinaro_sub",
        "assist": "w_p_brendan_walsh",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_14_g10",
        "type": "goal",
        "period": 3,
        "time": "12:24",
        "teamId": "w_bots",
        "player": "p2",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_14_g11",
        "type": "goal",
        "period": 3,
        "time": "16:00",
        "teamId": "w_seamen",
        "player": "w_p_brendan_walsh",
        "assist": "p_dylan_molinaro_sub",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_adam_rizk",
        "shotsFaced": 38,
        "goalsAgainst": 4,
        "saves": 34
      },
      "awayGoalie": {
        "playerId": "goalie_1775582169664",
        "shotsFaced": 38,
        "goalsAgainst": 7,
        "saves": 31
      }
    },
    "roster": {
      "homePlayers": [
        "goalie_adam_rizk",
        "p_dylan_molinaro_sub",
        "p_ethan_black_sub",
        "w_p_brendan_walsh",
        "w_p_noah_goyens",
        "w_p_william_goyens",
        "w_p_noah_bonspille",
        "w_p_olivier_sylvain",
        "w_p_alexandre_derome",
        "w_p_devin_menary",
        "w_p_owen_dunn"
      ],
      "awayPlayers": [
        "goalie_1775582169664",
        "p_1767082310061",
        "p_1775579857302",
        "p3",
        "p4",
        "p_1767082302464",
        "p2",
        "p_1775580097968",
        "p_1767082317648",
        "p_1775582149892",
        "p1",
        "p_ben_carr_sub"
      ]
    },
    "absentPlayers": {
      "homePlayers": [],
      "awayPlayers": [
        "goalie_1767082104234",
        "p_1767082323831",
        "p_1778475181683",
        "w_p_joshua_laekas",
        "p_1778425131558"
      ]
    },
    "shots": {
      "home": 38,
      "away": 38
    },
    "referees": [
      "Nathan Auclair",
      "Thomas Auclair"
    ],
    "playerNumbers": {
      "goalie_adam_rizk": "30",
      "p_dylan_molinaro_sub": "7",
      "p_ethan_black_sub": "19",
      "w_p_brendan_walsh": "18",
      "w_p_noah_goyens": "20",
      "w_p_william_goyens": "14",
      "w_p_noah_bonspille": "5",
      "w_p_olivier_sylvain": "8",
      "w_p_alexandre_derome": "12",
      "w_p_devin_menary": "13",
      "w_p_owen_dunn": "11",
      "goalie_1775582169664": "0",
      "p_1767082310061": "55",
      "p_1775579857302": "76",
      "p3": "43",
      "p4": "13",
      "p_1767082302464": "3",
      "p2": "73",
      "p_1775580097968": "3",
      "p_1767082317648": "88",
      "p_1775582149892": "40",
      "p1": "94",
      "p_ben_carr_sub": "19"
    }
  },
  "g_w_15": {
    "gameId": "g_w_15",
    "events": [
      {
        "id": "e_g_w_15_p1",
        "type": "penalty",
        "period": 1,
        "time": "01:50",
        "teamId": "w_bots",
        "player": "p_1775580097968",
        "details": "tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_15_g1",
        "type": "goal",
        "period": 1,
        "time": "09:20",
        "teamId": "w_bots",
        "player": "p_1775579857302",
        "assist": "p1",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_15_p2",
        "type": "penalty",
        "period": 2,
        "time": "06:15",
        "teamId": "w_bots",
        "player": "p_1775580097968",
        "details": "holding",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_15_g2",
        "type": "goal",
        "period": 2,
        "time": "11:45",
        "teamId": "w_timbits",
        "player": "p_1778475181683",
        "assist": "w_p_antoine_perreault",
        "assist2": "w_p_jacob_fournier",
        "details": ""
      },
      {
        "id": "e_g_w_15_g3",
        "type": "goal",
        "period": 2,
        "time": "15:15",
        "teamId": "w_timbits",
        "player": "p_1767082323831",
        "assist": "p_1778475181683",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_15_g4",
        "type": "goal",
        "period": 3,
        "time": "01:05",
        "teamId": "w_bots",
        "player": "p_1775579857302",
        "assist": "p_1767082317648",
        "assist2": "p_1767082302464",
        "details": ""
      },
      {
        "id": "e_g_w_15_g5",
        "type": "goal",
        "period": 3,
        "time": "04:15",
        "teamId": "w_timbits",
        "player": "p_1778475181683",
        "assist": "w_p_antoine_bertrand",
        "assist2": "p_1767082323831",
        "details": ""
      },
      {
        "id": "e_g_w_15_g6",
        "type": "goal",
        "period": 3,
        "time": "08:15",
        "teamId": "w_bots",
        "player": "p2",
        "assist": "p1",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_15_g7",
        "type": "goal",
        "period": 4,
        "time": "04:01",
        "teamId": "w_bots",
        "player": "p_1775579857302",
        "assist": "p_1767082317648",
        "assist2": "",
        "details": "OT Winner"
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1767082104234",
        "shotsFaced": 33,
        "goalsAgainst": 4,
        "saves": 29
      },
      "awayGoalie": {
        "playerId": "goalie_1775582169664",
        "shotsFaced": 30,
        "goalsAgainst": 3,
        "saves": 27
      }
    },
    "roster": {
      "homePlayers": [
        "goalie_1767082104234",
        "w_p_antoine_perreault",
        "w_p_jacob_fournier",
        "w_p_benjamin_sasseville",
        "w_p_francois_fontaine",
        "w_p_antoine_bertrand",
        "w_p_raphael_rivet",
        "p_1767082323831",
        "p_1778475181683",
        "w_p_vincent_robert",
        "p_1771962941457"
      ],
      "awayPlayers": [
        "goalie_1775582169664",
        "p_1767082310061",
        "p_1775579857302",
        "p3",
        "p_1767082302464",
        "p2",
        "p_1775580097968",
        "p_1767082317648",
        "p1"
      ]
    },
    "absentPlayers": {
      "homePlayers": [
        "w_p_etienne_routhier",
        "w_p_jean_christophe_malo_pepin"
      ],
      "awayPlayers": [
        "p4",
        "p_1775582149892",
        "p_ben_carr_sub",
        "w_p_joshua_laekas",
        "p_1778425131558"
      ]
    },
    "shots": {
      "home": 30,
      "away": 33
    },
    "referees": [
      "Nathan Auclair",
      "Shawn Gourde"
    ],
    "playerNumbers": {
      "goalie_1767082104234": "30",
      "w_p_etienne_routhier": "0",
      "w_p_antoine_perreault": "44",
      "w_p_jacob_fournier": "66",
      "w_p_benjamin_sasseville": "3",
      "w_p_jean_christophe_malo_pepin": "7",
      "w_p_francois_fontaine": "6",
      "w_p_antoine_bertrand": "2",
      "w_p_raphael_rivet": "55",
      "p_1767082323831": "4",
      "p_1778475181683": "13",
      "w_p_vincent_robert": "37",
      "p_1771962941457": "20",
      "goalie_1775582169664": "0",
      "p_1767082310061": "55",
      "p_1775579857302": "76",
      "p3": "43",
      "p4": "13",
      "p_1767082302464": "3",
      "p2": "73",
      "p_1775580097968": "40",
      "p_1767082317648": "88",
      "p_1775582149892": "40",
      "p1": "94",
      "p_ben_carr_sub": "19"
    }
  },
  "g_w_16": {
    "gameId": "g_w_16",
    "events": [
      {
        "id": "e_g_w_16_g1",
        "type": "goal",
        "period": 1,
        "time": "04:20",
        "teamId": "w_kraken",
        "player": "p4",
        "assist": "p2",
        "assist2": "p_joshua_sylvain",
        "details": ""
      },
      {
        "id": "e_g_w_16_g2",
        "type": "goal",
        "period": 1,
        "time": "10:05",
        "teamId": "w_seamen",
        "player": "w_p_alexandre_derome",
        "assist": "w_p_olivier_sylvain",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_16_g3",
        "type": "goal",
        "period": 2,
        "time": "02:10",
        "teamId": "w_seamen",
        "player": "w_p_brendan_walsh",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_16_g4",
        "type": "goal",
        "period": 2,
        "time": "07:15",
        "teamId": "w_seamen",
        "player": "w_p_brendan_walsh",
        "assist": "p_dylan_molinaro_sub",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_16_g5",
        "type": "goal",
        "period": 2,
        "time": "08:50",
        "teamId": "w_seamen",
        "player": "w_p_brendan_walsh",
        "assist": "w_p_william_goyens",
        "assist2": "",
        "details": "Hat Trick"
      },
      {
        "id": "e_g_w_16_g6",
        "type": "goal",
        "period": 2,
        "time": "13:50",
        "teamId": "w_seamen",
        "player": "p_dylan_molinaro_sub",
        "assist": "w_p_brendan_walsh",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_16_g7",
        "type": "goal",
        "period": 3,
        "time": "11:10",
        "teamId": "w_kraken",
        "player": "p_felix_jutras_sub",
        "assist": "p_jordan_tanguay_sub",
        "assist2": "w_p_jacob_lacombe",
        "details": ""
      },
      {
        "id": "e_g_w_16_g8",
        "type": "goal",
        "period": 3,
        "time": "13:10",
        "teamId": "w_seamen",
        "player": "w_p_olivier_sylvain",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_16_g9",
        "type": "goal",
        "period": 3,
        "time": "14:00",
        "teamId": "w_seamen",
        "player": "w_p_noah_bonspille",
        "assist": "w_p_olivier_sylvain",
        "assist2": "",
        "details": "Empty Net"
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_adam_rizk",
        "shotsFaced": 29,
        "goalsAgainst": 2,
        "saves": 27
      },
      "awayGoalie": {
        "playerId": "goalie_ephram_labonville_177914",
        "shotsFaced": 29,
        "goalsAgainst": 7,
        "saves": 22
      }
    },
    "roster": {
      "homePlayers": [
        "goalie_adam_rizk",
        "p_dylan_molinaro_sub",
        "p_ethan_black_sub",
        "w_p_brendan_walsh",
        "w_p_noah_goyens",
        "w_p_william_goyens",
        "w_p_noah_bonspille",
        "w_p_olivier_sylvain",
        "w_p_alexandre_derome",
        "w_p_devin_menary",
        "w_p_owen_dunn"
      ],
      "awayPlayers": [
        "goalie_ephram_labonville_177914",
        "p3",
        "w_p_ben_siegl",
        "p_joshua_sylvain",
        "w_p_jacob_lacombe",
        "w_p_arjun_srivastava",
        "p4",
        "p_felix_jutras_sub",
        "p_ben_carr_sub",
        "p_stephe_goedike_sub",
        "p2",
        "p_jordan_tanguay_sub"
      ]
    },
    "absentPlayers": {
      "homePlayers": [],
      "awayPlayers": [
        "w_p_thomas_burton",
        "w_p_evan_getty",
        "w_p_thomas_desveaux",
        "w_p_giustino_porco",
        "p_nicholas_giacalone_178004"
      ]
    },
    "shots": {
      "home": 29,
      "away": 29
    },
    "referees": [
      "Nathan Auclair",
      "Mathis Maurice"
    ],
    "playerNumbers": {
      "goalie_adam_rizk": "30",
      "p_dylan_molinaro_sub": "7",
      "p_ethan_black_sub": "19",
      "w_p_brendan_walsh": "18",
      "w_p_noah_goyens": "20",
      "w_p_william_goyens": "14",
      "w_p_noah_bonspille": "5",
      "w_p_olivier_sylvain": "8",
      "w_p_alexandre_derome": "12",
      "w_p_devin_menary": "13",
      "w_p_owen_dunn": "11",
      "goalie_ephram_labonville_177914": "30",
      "p3": "43",
      "w_p_ben_siegl": "11",
      "p_joshua_sylvain": "4",
      "w_p_thomas_burton": "2",
      "w_p_evan_getty": "8",
      "w_p_thomas_desveaux": "17",
      "w_p_jacob_lacombe": "19",
      "w_p_arjun_srivastava": "29",
      "w_p_giustino_porco": "0",
      "p4": "23",
      "p_felix_jutras_sub": "99",
      "p_ben_carr_sub": "11",
      "p_stephe_goedike_sub": "18",
      "p2": "66",
      "p_jordan_tanguay_sub": "9"
    }
  },
  "g_w_17": {
    "gameId": "g_w_17",
    "events": [
      {
        "id": "e_g_w_17_g1",
        "type": "goal",
        "period": 1,
        "time": "02:00",
        "teamId": "w_bots",
        "player": "p1",
        "assist": "p_1767082323831",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_17_p1",
        "type": "penalty",
        "period": 1,
        "time": "13:30",
        "teamId": "w_bots",
        "player": "p2",
        "details": "high stick",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_17_g2",
        "type": "goal",
        "period": 1,
        "time": "14:45",
        "teamId": "w_bots",
        "player": "p_1778475181683",
        "assist": "p_1767082323831",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_17_p2",
        "type": "penalty",
        "period": 1,
        "time": "15:45",
        "teamId": "w_kraken",
        "player": "w_p_arjun_srivastava",
        "details": "tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_17_g3",
        "type": "goal",
        "period": 2,
        "time": "11:45",
        "teamId": "w_bots",
        "player": "p_1778475181683",
        "assist": "p_1767082323831",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_17_p3",
        "type": "penalty",
        "period": 2,
        "time": "12:12",
        "teamId": "w_bots",
        "player": "p_1778475181683",
        "details": "tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_17_g4",
        "type": "goal",
        "period": 2,
        "time": "15:18",
        "teamId": "w_bots",
        "player": "p_1767082323831",
        "assist": "p_1775582149892",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_17_g5",
        "type": "goal",
        "period": 2,
        "time": "15:31",
        "teamId": "w_bots",
        "player": "p_1767082323831",
        "assist": "p_1775582149892",
        "assist2": "p_nicolas_primiani_sub",
        "details": ""
      },
      {
        "id": "e_g_w_17_g6",
        "type": "goal",
        "period": 3,
        "time": "10:30",
        "teamId": "w_kraken",
        "player": "p3",
        "assist": "p_joshua_sylvain",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_17_g7",
        "type": "goal",
        "period": 3,
        "time": "15:15",
        "teamId": "w_kraken",
        "player": "p3",
        "assist": "",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1775582169664",
        "shotsFaced": 34,
        "goalsAgainst": 2,
        "saves": 32
      },
      "awayGoalie": {
        "playerId": "goalie_ephram_labonville_177914",
        "shotsFaced": 33,
        "goalsAgainst": 5,
        "saves": 28
      }
    },
    "roster": {
      "homePlayers": [
        "goalie_1775582169664",
        "p_1767082310061",
        "p_1767082302464",
        "p2",
        "p_1775580097968",
        "p_1767082317648",
        "p_1775582149892",
        "p1",
        "p_1767082323831",
        "p_1778475181683",
        "p_nicolas_primiani_sub"
      ],
      "awayPlayers": [
        "goalie_ephram_labonville_177914",
        "p3",
        "p_joshua_sylvain",
        "w_p_thomas_burton",
        "w_p_thomas_desveaux",
        "w_p_arjun_srivastava",
        "p4",
        "p_nicholas_giacalone_178004",
        "p_ben_carr_sub",
        "p_ian_gagnon_sub",
        "p_jared_desveaux_sub"
      ]
    },
    "absentPlayers": {
      "homePlayers": [
        "p_1775579857302",
        "p3",
        "p4"
      ],
      "awayPlayers": [
        "w_p_ben_siegl",
        "w_p_evan_getty",
        "w_p_jacob_lacombe",
        "w_p_giustino_porco"
      ]
    },
    "shots": {
      "home": 33,
      "away": 34
    },
    "referees": [
      "Nathan Auclair"
    ],
    "playerNumbers": {
      "goalie_1775582169664": "0",
      "p_1767082310061": "55",
      "p_1775579857302": "76",
      "p_1767082302464": "3",
      "p2": "73",
      "p_1775580097968": "40",
      "p_1767082317648": "88",
      "p_1775582149892": "19",
      "p1": "94",
      "p_1767082323831": "76",
      "p_1778475181683": "12",
      "p_nicolas_primiani_sub": "13",
      "goalie_ephram_labonville_177914": "30",
      "p3": "43",
      "w_p_ben_siegl": "11",
      "p_joshua_sylvain": "4",
      "w_p_thomas_burton": "2",
      "w_p_evan_getty": "8",
      "w_p_thomas_desveaux": "17",
      "w_p_jacob_lacombe": "19",
      "w_p_arjun_srivastava": "29",
      "w_p_giustino_porco": "0",
      "p4": "23",
      "p_nicholas_giacalone_178004": "8",
      "p_ben_carr_sub": "7",
      "p_ian_gagnon_sub": "18",
      "p_jared_desveaux_sub": "9"
    }
  },
  "g_w_18": {
    "gameId": "g_w_18",
    "events": [
      {
        "id": "e_g_w_18_g1",
        "type": "goal",
        "period": 1,
        "time": "00:40",
        "teamId": "w_seamen",
        "player": "w_p_brendan_walsh",
        "assist": "p_dylan_molinaro_sub",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_18_g2",
        "type": "goal",
        "period": 1,
        "time": "01:15",
        "teamId": "w_seamen",
        "player": "w_p_devin_menary",
        "assist": "p_dylan_molinaro_sub",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_18_p1",
        "type": "penalty",
        "period": 1,
        "time": "08:10",
        "teamId": "w_timbits",
        "player": "w_p_antoine_perreault",
        "details": "hit to the head",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_18_g3",
        "type": "goal",
        "period": 1,
        "time": "11:45",
        "teamId": "w_seamen",
        "player": "w_p_alexandre_derome",
        "assist": "w_p_noah_goyens",
        "assist2": "w_p_olivier_sylvain",
        "details": ""
      },
      {
        "id": "e_g_w_18_g4",
        "type": "goal",
        "period": 1,
        "time": "15:59",
        "teamId": "w_seamen",
        "player": "w_p_olivier_sylvain",
        "assist": "w_p_alexandre_derome",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_18_g5",
        "type": "goal",
        "period": 2,
        "time": "01:45",
        "teamId": "w_seamen",
        "player": "w_p_alexandre_derome",
        "assist": "w_p_noah_bonspille",
        "assist2": "w_p_noah_goyens",
        "details": ""
      },
      {
        "id": "e_g_w_18_g6",
        "type": "goal",
        "period": 2,
        "time": "08:05",
        "teamId": "w_timbits",
        "player": "w_p_vincent_robert",
        "assist": "p_1767082323831",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_18_g7",
        "type": "goal",
        "period": 3,
        "time": "00:40",
        "teamId": "w_seamen",
        "player": "w_p_alexandre_derome",
        "assist": "",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_18_g8",
        "type": "goal",
        "period": 3,
        "time": "03:10",
        "teamId": "w_timbits",
        "player": "p_1767082323831",
        "assist": "p_1778475181683",
        "assist2": "w_p_antoine_bertrand",
        "details": ""
      },
      {
        "id": "e_g_w_18_p2",
        "type": "penalty",
        "period": 3,
        "time": "10:05",
        "teamId": "w_seamen",
        "player": "p_dylan_molinaro_sub",
        "details": "tripping",
        "penaltyMinutes": 2
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_adam_rizk",
        "shotsFaced": 28,
        "goalsAgainst": 2,
        "saves": 26
      },
      "awayGoalie": {
        "playerId": "goalie_1767082104234",
        "shotsFaced": 35,
        "goalsAgainst": 6,
        "saves": 29
      }
    },
    "roster": {
      "homePlayers": [
        "goalie_adam_rizk",
        "p_dylan_molinaro_sub",
        "p_ethan_black_sub",
        "w_p_brendan_walsh",
        "w_p_noah_goyens",
        "w_p_william_goyens",
        "w_p_noah_bonspille",
        "w_p_olivier_sylvain",
        "w_p_alexandre_derome",
        "w_p_devin_menary",
        "w_p_owen_dunn"
      ],
      "awayPlayers": [
        "goalie_1767082104234",
        "w_p_etienne_routhier",
        "w_p_antoine_perreault",
        "w_p_jacob_fournier",
        "w_p_benjamin_sasseville",
        "w_p_jean_christophe_malo_pepin",
        "w_p_francois_fontaine",
        "w_p_antoine_bertrand",
        "w_p_raphael_rivet",
        "p_1767082323831",
        "p_1778475181683",
        "w_p_vincent_robert"
      ]
    },
    "absentPlayers": {
      "homePlayers": [],
      "awayPlayers": [
        "p_1771962941457"
      ]
    },
    "shots": {
      "home": 35,
      "away": 28
    },
    "referees": [
      "Nathan Auclair",
      "Mathis Maurice"
    ],
    "playerNumbers": {
      "goalie_adam_rizk": "30",
      "p_dylan_molinaro_sub": "7",
      "p_ethan_black_sub": "19",
      "w_p_brendan_walsh": "18",
      "w_p_noah_goyens": "20",
      "w_p_william_goyens": "14",
      "w_p_noah_bonspille": "5",
      "w_p_olivier_sylvain": "8",
      "w_p_alexandre_derome": "WHITE",
      "w_p_devin_menary": "13",
      "w_p_owen_dunn": "11",
      "goalie_1767082104234": "30",
      "w_p_etienne_routhier": "44",
      "w_p_antoine_perreault": "44",
      "w_p_jacob_fournier": "66",
      "w_p_benjamin_sasseville": "3",
      "w_p_jean_christophe_malo_pepin": "67",
      "w_p_francois_fontaine": "6",
      "w_p_antoine_bertrand": "2",
      "w_p_raphael_rivet": "55",
      "p_1767082323831": "4",
      "p_1778475181683": "12",
      "w_p_vincent_robert": "37",
      "p_1771962941457": "20"
    }
  },
  "g_w_19": {
    "gameId": "g_w_19",
    "events": [
      {
        "id": "e_g_w_19_g1",
        "type": "goal",
        "period": 1,
        "time": "09:00",
        "teamId": "w_kraken",
        "player": "p3",
        "assist": "w_p_jacob_lacombe",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_19_g2",
        "type": "goal",
        "period": 2,
        "time": "00:15",
        "teamId": "w_timbits",
        "player": "p_1778475181683",
        "assist": "w_p_etienne_routhier",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_19_g3",
        "type": "goal",
        "period": 2,
        "time": "00:55",
        "teamId": "w_timbits",
        "player": "w_p_etienne_routhier",
        "assist": "w_p_vincent_robert",
        "assist2": "p_1778475181683",
        "details": ""
      },
      {
        "id": "e_g_w_19_g4",
        "type": "goal",
        "period": 2,
        "time": "05:25",
        "teamId": "w_timbits",
        "player": "p_1778475181683",
        "assist": "w_p_vincent_robert",
        "assist2": "w_p_jacob_fournier",
        "details": ""
      },
      {
        "id": "e_g_w_19_g5",
        "type": "goal",
        "period": 2,
        "time": "08:55",
        "teamId": "w_timbits",
        "player": "w_p_jacob_fournier",
        "assist": "w_p_vincent_robert",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_19_g6",
        "type": "goal",
        "period": 2,
        "time": "10:50",
        "teamId": "w_timbits",
        "player": "p_1778475181683",
        "assist": "",
        "assist2": "",
        "details": "Unassisted"
      },
      {
        "id": "e_g_w_19_g7",
        "type": "goal",
        "period": 3,
        "time": "02:25",
        "teamId": "w_kraken",
        "player": "p_joshua_sylvain",
        "assist": "w_p_thomas_desveaux",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_19_g8",
        "type": "goal",
        "period": 3,
        "time": "05:28",
        "teamId": "w_timbits",
        "player": "w_p_jacob_fournier",
        "assist": "w_p_raphael_rivet",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_19_p1",
        "type": "penalty",
        "period": 3,
        "time": "07:15",
        "teamId": "w_timbits",
        "player": "w_p_antoine_perreault",
        "details": "roughing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_19_g9",
        "type": "goal",
        "period": 3,
        "time": "10:40",
        "teamId": "w_kraken",
        "player": "w_p_ben_siegl",
        "assist": "w_p_jacob_lacombe",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_19_g10",
        "type": "goal",
        "period": 3,
        "time": "12:15",
        "teamId": "w_kraken",
        "player": "w_p_arjun_srivastava",
        "assist": "p_1778425131558",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_19_g11",
        "type": "goal",
        "period": 3,
        "time": "13:00",
        "teamId": "w_kraken",
        "player": "p3",
        "assist": "",
        "assist2": "",
        "details": "Unassisted"
      },
      {
        "id": "e_g_w_19_p2",
        "type": "penalty",
        "period": 3,
        "time": "13:35",
        "teamId": "w_timbits",
        "player": "w_p_raphael_rivet",
        "details": "tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_19_g12",
        "type": "goal",
        "period": 3,
        "time": "14:20",
        "teamId": "w_kraken",
        "player": "w_p_thomas_desveaux",
        "assist": "w_p_jacob_lacombe",
        "assist2": "w_p_ben_siegl",
        "details": "Power Play"
      },
      {
        "id": "e_g_w_19_g13",
        "type": "goal",
        "period": 3,
        "time": "15:26",
        "teamId": "w_timbits",
        "player": "w_p_raphael_rivet",
        "assist": "p_1767082323831",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_19_g14",
        "type": "goal",
        "period": 3,
        "time": "15:56",
        "teamId": "w_timbits",
        "player": "p_1778475181683",
        "assist": "",
        "assist2": "",
        "details": "Unassisted"
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_ephram_labonville_177914",
        "shotsFaced": 34,
        "goalsAgainst": 8,
        "saves": 26
      },
      "awayGoalie": {
        "playerId": "",
        "shotsFaced": 29,
        "goalsAgainst": 6,
        "saves": 23
      }
    },
    "roster": {
      "homePlayers": [
        "goalie_ephram_labonville_177914",
        "p3",
        "w_p_ben_siegl",
        "p_joshua_sylvain",
        "w_p_thomas_burton",
        "w_p_thomas_desveaux",
        "w_p_jacob_lacombe",
        "w_p_arjun_srivastava",
        "p_1778425131558"
      ],
      "awayPlayers": [
        "w_p_etienne_routhier",
        "w_p_antoine_perreault",
        "w_p_jacob_fournier",
        "w_p_benjamin_sasseville",
        "w_p_jean_christophe_malo_pepin",
        "w_p_francois_fontaine",
        "w_p_antoine_bertrand",
        "w_p_raphael_rivet",
        "p_1767082323831",
        "p_1778475181683",
        "w_p_vincent_robert"
      ]
    },
    "absentPlayers": {
      "homePlayers": [
        "w_p_evan_getty",
        "w_p_giustino_porco",
        "p4",
        "p_nicholas_giacalone_178004"
      ],
      "awayPlayers": [
        "goalie_1767082104234"
      ]
    },
    "shots": {
      "home": 29,
      "away": 34
    },
    "referees": [
      "Nathan Auclair",
      "Mathis Maurice"
    ],
    "playerNumbers": {
      "goalie_ephram_labonville_177914": "0",
      "p3": "43",
      "w_p_ben_siegl": "18",
      "p_joshua_sylvain": "4",
      "w_p_thomas_burton": "2",
      "w_p_thomas_desveaux": "17",
      "w_p_jacob_lacombe": "19",
      "w_p_arjun_srivastava": "29",
      "p_1778425131558": "88",
      "w_p_etienne_routhier": "44",
      "w_p_antoine_perreault": "43",
      "w_p_jacob_fournier": "66",
      "w_p_benjamin_sasseville": "13",
      "w_p_jean_christophe_malo_pepin": "67",
      "w_p_francois_fontaine": "6",
      "w_p_antoine_bertrand": "2",
      "w_p_raphael_rivet": "55",
      "p_1767082323831": "4",
      "p_1778475181683": "3",
      "w_p_vincent_robert": "37"
    }
  },
  "g_w_20": {
    "gameId": "g_w_20",
    "events": [
      {
        "id": "e_g_w_20_g1",
        "type": "goal",
        "period": 1,
        "time": "02:30",
        "teamId": "w_seamen",
        "player": "p_ethan_black_sub",
        "assist": "",
        "assist2": "",
        "details": "Unassisted"
      },
      {
        "id": "e_g_w_20_p1",
        "type": "penalty",
        "period": 1,
        "time": "05:00",
        "teamId": "w_seamen",
        "player": "w_p_devin_menary",
        "details": "tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_20_g2",
        "type": "goal",
        "period": 1,
        "time": "07:45",
        "teamId": "w_seamen",
        "player": "w_p_noah_bonspille",
        "assist": "p_ethan_black_sub",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_20_g3",
        "type": "goal",
        "period": 1,
        "time": "08:25",
        "teamId": "w_seamen",
        "player": "w_p_noah_bonspille",
        "assist": "w_p_william_goyens",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_20_g4",
        "type": "goal",
        "period": 1,
        "time": "13:20",
        "teamId": "w_bots",
        "player": "p_1767082317648",
        "assist": "p2",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_20_g5",
        "type": "goal",
        "period": 1,
        "time": "14:18",
        "teamId": "w_bots",
        "player": "p_1767082317648",
        "assist": "p2",
        "assist2": "p_1775582149892",
        "details": ""
      },
      {
        "id": "e_g_w_20_g6",
        "type": "goal",
        "period": 2,
        "time": "06:25",
        "teamId": "w_seamen",
        "player": "w_p_noah_bonspille",
        "assist": "p_leighton_geraghty_sub_178009",
        "assist2": "",
        "details": "Hat Trick"
      },
      {
        "id": "e_g_w_20_g7",
        "type": "goal",
        "period": 2,
        "time": "10:05",
        "teamId": "w_bots",
        "player": "p4",
        "assist": "p2",
        "assist2": "p_1767082317648",
        "details": ""
      },
      {
        "id": "e_g_w_20_g8",
        "type": "goal",
        "period": 2,
        "time": "15:59",
        "teamId": "w_bots",
        "player": "p_1778425131558",
        "assist": "p1",
        "assist2": "p_1767082302464",
        "details": ""
      },
      {
        "id": "e_g_w_20_g9",
        "type": "goal",
        "period": 3,
        "time": "03:08",
        "teamId": "w_bots",
        "player": "p_1767082317648",
        "assist": "p2",
        "assist2": "p4",
        "details": "Hat Trick"
      },
      {
        "id": "e_g_w_20_g10",
        "type": "goal",
        "period": 3,
        "time": "07:05",
        "teamId": "w_bots",
        "player": "p1",
        "assist": "p_1778425131558",
        "assist2": "p3",
        "details": ""
      },
      {
        "id": "e_g_w_20_g11",
        "type": "goal",
        "period": 3,
        "time": "11:35",
        "teamId": "w_bots",
        "player": "p4",
        "assist": "p1",
        "assist2": "p2",
        "details": ""
      },
      {
        "id": "e_g_w_20_g12",
        "type": "goal",
        "period": 3,
        "time": "12:45",
        "teamId": "w_seamen",
        "player": "w_p_olivier_sylvain",
        "assist": "p_ethan_black_sub",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_20_g13",
        "type": "goal",
        "period": 3,
        "time": "15:43",
        "teamId": "w_seamen",
        "player": "p_dylan_molinaro_sub",
        "assist": "w_p_noah_bonspille",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_alexandre_derome",
        "shotsFaced": 29,
        "goalsAgainst": 7,
        "saves": 22
      },
      "awayGoalie": {
        "playerId": "goalie_1775582169664",
        "shotsFaced": 36,
        "goalsAgainst": 6,
        "saves": 30
      }
    },
    "roster": {
      "homePlayers": [
        "goalie_alexandre_derome",
        "p_dylan_molinaro_sub",
        "p_ethan_black_sub",
        "w_p_brendan_walsh",
        "w_p_noah_goyens",
        "w_p_william_goyens",
        "w_p_noah_bonspille",
        "w_p_olivier_sylvain",
        "w_p_devin_menary",
        "w_p_owen_dunn",
        "p_leighton_geraghty_sub_178009"
      ],
      "awayPlayers": [
        "goalie_1775582169664",
        "p_1767082310061",
        "p3",
        "p4",
        "p_1767082302464",
        "p2",
        "p_1775580097968",
        "p_1767082317648",
        "p_1775582149892",
        "p1",
        "p_1778425131558"
      ]
    },
    "absentPlayers": {
      "homePlayers": [
        "goalie_adam_rizk"
      ],
      "awayPlayers": [
        "p_1775579857302"
      ]
    },
    "shots": {
      "home": 36,
      "away": 29
    },
    "referees": [
      "Nathan Auclair"
    ],
    "playerNumbers": {
      "goalie_alexandre_derome": "12",
      "goalie_adam_rizk": "30",
      "p_dylan_molinaro_sub": "7",
      "p_ethan_black_sub": "19",
      "w_p_brendan_walsh": "18",
      "w_p_noah_goyens": "20",
      "w_p_william_goyens": "14",
      "w_p_noah_bonspille": "5",
      "w_p_olivier_sylvain": "8",
      "w_p_devin_menary": "13",
      "w_p_owen_dunn": "11",
      "p_leighton_geraghty_sub_178009": "29",
      "goalie_1775582169664": "0",
      "p_1767082310061": "55",
      "p3": "43",
      "p4": "13",
      "p_1767082302464": "3",
      "p2": "73",
      "p_1775580097968": "40",
      "p_1767082317648": "88",
      "p_1775582149892": "19",
      "p1": "94",
      "p_1778425131558": "76"
    }
  },
  "g_w_21": {
    "gameId": "g_w_21",
    "events": [
      {
        "id": "e_g_w_21_g1",
        "type": "goal",
        "period": 1,
        "time": "03:18",
        "teamId": "w_timbits",
        "player": "w_p_benjamin_sasseville",
        "assist": "w_p_raphael_rivet",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_21_g2",
        "type": "goal",
        "period": 2,
        "time": "03:15",
        "teamId": "w_timbits",
        "player": "w_p_benjamin_sasseville",
        "assist": "w_p_vincent_robert",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_21_g3",
        "type": "goal",
        "period": 2,
        "time": "08:45",
        "teamId": "w_timbits",
        "player": "w_p_benjamin_sasseville",
        "assist": "w_p_antoine_bertrand",
        "assist2": "",
        "details": "Hat Trick"
      },
      {
        "id": "e_g_w_21_g4",
        "type": "goal",
        "period": 2,
        "time": "09:22",
        "teamId": "w_bots",
        "player": "p2",
        "assist": "p_1775579857302",
        "assist2": "p_1767082317648",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1767082104234",
        "shotsFaced": 36,
        "goalsAgainst": 1,
        "saves": 35
      },
      "awayGoalie": {
        "playerId": "goalie_1775582169664",
        "shotsFaced": 21,
        "goalsAgainst": 3,
        "saves": 18
      }
    },
    "roster": {
      "homePlayers": [
        "goalie_1767082104234",
        "w_p_etienne_routhier",
        "w_p_antoine_perreault",
        "w_p_jacob_fournier",
        "w_p_benjamin_sasseville",
        "w_p_jean_christophe_malo_pepin",
        "w_p_francois_fontaine",
        "w_p_antoine_bertrand",
        "w_p_raphael_rivet",
        "p_1767082323831",
        "p_1778475181683",
        "w_p_vincent_robert"
      ],
      "awayPlayers": [
        "goalie_1775582169664",
        "p_1767082310061",
        "p_1775579857302",
        "p3",
        "p4",
        "p_1767082302464",
        "p2",
        "p_1775580097968",
        "p_1767082317648",
        "p1",
        "p_nicolas_primiani_sub"
      ]
    },
    "absentPlayers": {
      "homePlayers": [
        "p_1771962941457"
      ],
      "awayPlayers": [
        "p_1775582149892"
      ]
    },
    "shots": {
      "home": 21,
      "away": 36
    },
    "referees": [
      "Thomas Burton"
    ],
    "playerNumbers": {
      "goalie_1775582169664": "29",
      "p_1767082310061": "55",
      "p_1775579857302": "76",
      "p3": "43",
      "p4": "13",
      "p_1767082302464": "3",
      "p2": "73",
      "p_1775580097968": "40",
      "p_1767082317648": "88",
      "p1": "94",
      "p_nicolas_primiani_sub": "19",
      "goalie_1767082104234": "30",
      "w_p_etienne_routhier": "44",
      "w_p_antoine_perreault": "44",
      "w_p_jacob_fournier": "66",
      "w_p_benjamin_sasseville": "13",
      "w_p_jean_christophe_malo_pepin": "67",
      "w_p_francois_fontaine": "6",
      "w_p_antoine_bertrand": "2",
      "w_p_raphael_rivet": "55",
      "p_1767082323831": "4",
      "p_1778475181683": "3",
      "w_p_vincent_robert": "37"
    }
  },
  "g_w_23": {
    "gameId": "g_w_23",
    "events": [
      {
        "id": "e_g_w_23_g1",
        "type": "goal",
        "period": 1,
        "time": "05:05",
        "teamId": "w_bots",
        "player": "p_1767082317648",
        "assist": "p1",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_23_g2",
        "type": "goal",
        "period": 1,
        "time": "11:02",
        "teamId": "w_bots",
        "player": "p1",
        "assist": "",
        "assist2": "",
        "details": "Unassisted"
      },
      {
        "id": "e_g_w_23_g3",
        "type": "goal",
        "period": 1,
        "time": "13:35",
        "teamId": "w_bots",
        "player": "p1",
        "assist": "",
        "assist2": "",
        "details": "Unassisted"
      },
      {
        "id": "e_g_w_23_g4",
        "type": "goal",
        "period": 1,
        "time": "14:14",
        "teamId": "w_kraken",
        "player": "w_p_ben_siegl",
        "assist": "p_jeremie_robert_sub",
        "assist2": "p4",
        "details": ""
      },
      {
        "id": "e_g_w_23_g5",
        "type": "goal",
        "period": 2,
        "time": "15:09",
        "teamId": "w_kraken",
        "player": "p_vincent_morneau_sub",
        "assist": "w_p_thomas_desveaux",
        "assist2": "w_p_jacob_lacombe",
        "details": ""
      },
      {
        "id": "e_g_w_23_g6",
        "type": "goal",
        "period": 3,
        "time": "05:45",
        "teamId": "w_bots",
        "player": "p_1767082317648",
        "assist": "p_1773774609841",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_23_g7",
        "type": "goal",
        "period": 3,
        "time": "06:55",
        "teamId": "w_bots",
        "player": "p_1773774485424",
        "assist": "p_1767082317648",
        "assist2": "p1",
        "details": ""
      },
      {
        "id": "e_g_w_23_g8",
        "type": "goal",
        "period": 3,
        "time": "14:05",
        "teamId": "w_bots",
        "player": "p_1767082317648",
        "assist": "p_1773774609841",
        "assist2": "p1",
        "details": "Hat Trick"
      },
      {
        "id": "e_g_w_23_g9",
        "type": "goal",
        "period": 3,
        "time": "14:42",
        "teamId": "w_bots",
        "player": "p1",
        "assist": "p_1767082317648",
        "assist2": "",
        "details": "Hat Trick"
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1775582169664",
        "shotsFaced": 30,
        "goalsAgainst": 2,
        "saves": 28
      },
      "awayGoalie": {
        "playerId": "goalie_ephram_labonville_177914",
        "shotsFaced": 32,
        "goalsAgainst": 7,
        "saves": 25
      }
    },
    "roster": {
      "homePlayers": [
        "goalie_1775582169664",
        "p_1767082310061",
        "p_1775580097968",
        "p_1767082317648",
        "p_1775582149892",
        "p1",
        "p_dylan_barberie_sub",
        "p_1773774609841",
        "p_1773774485424",
        "p_1778425131558"
      ],
      "awayPlayers": [
        "goalie_ephram_labonville_177914",
        "p3",
        "w_p_ben_siegl",
        "w_p_thomas_burton",
        "w_p_thomas_desveaux",
        "w_p_jacob_lacombe",
        "p4",
        "p_nicholas_giacalone_178004",
        "p_marco_cote_sub",
        "p_jeremie_robert_sub",
        "p_vincent_morneau_sub"
      ]
    },
    "absentPlayers": {
      "homePlayers": [
        "p_1775579857302",
        "p3",
        "p4",
        "p_1767082302464",
        "p2"
      ],
      "awayPlayers": [
        "p_joshua_sylvain",
        "w_p_evan_getty",
        "w_p_arjun_srivastava",
        "w_p_giustino_porco"
      ]
    },
    "shots": {
      "home": 32,
      "away": 30
    },
    "referees": [
      "Nathan Auclair"
    ],
    "playerNumbers": {
      "goalie_1775582169664": "29",
      "p_1767082310061": "55",
      "p_1775580097968": "40",
      "p_1767082317648": "88",
      "p_1775582149892": "19",
      "p1": "94",
      "p_1773774609841": "11",
      "p_1773774485424": "1",
      "p_1778425131558": "76",
      "goalie_ephram_labonville_177914": "0",
      "p3": "43",
      "w_p_ben_siegl": "11",
      "w_p_thomas_burton": "2",
      "w_p_thomas_desveaux": "17",
      "w_p_jacob_lacombe": "19",
      "p4": "23",
      "p_nicholas_giacalone_178004": "8",
      "p_marco_cote_sub": "392",
      "p_jeremie_robert_sub": "362",
      "p_vincent_morneau_sub": "0"
    }
  },
  "g_w_24": {
    "gameId": "g_w_24",
    "events": [
      {
        "id": "e_g_w_24_g1",
        "type": "goal",
        "period": 1,
        "time": "01:30",
        "teamId": "w_timbits",
        "player": "p_1778475181683",
        "assist": "w_p_francois_fontaine",
        "assist2": "p_1767082323831",
        "details": ""
      },
      {
        "id": "e_g_w_24_g2",
        "type": "goal",
        "period": 1,
        "time": "04:10",
        "teamId": "w_seamen",
        "player": "p_dylan_molinaro_sub",
        "assist": "p_ethan_black_sub",
        "assist2": "w_p_noah_bonspille",
        "details": ""
      },
      {
        "id": "e_g_w_24_g3",
        "type": "goal",
        "period": 1,
        "time": "09:00",
        "teamId": "w_seamen",
        "player": "p_mathis_odriscoll_sub",
        "assist": "w_p_brendan_walsh",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_24_g4",
        "type": "goal",
        "period": 1,
        "time": "13:40",
        "teamId": "w_timbits",
        "player": "p_1767082323831",
        "assist": "p_1778475181683",
        "assist2": "w_p_vincent_robert",
        "details": ""
      },
      {
        "id": "e_g_w_24_g5",
        "type": "goal",
        "period": 2,
        "time": "10:30",
        "teamId": "w_seamen",
        "player": "p_mathis_odriscoll_sub",
        "assist": "w_p_brendan_walsh",
        "assist2": "w_p_william_goyens",
        "details": ""
      },
      {
        "id": "e_g_w_24_p1",
        "type": "penalty",
        "period": 2,
        "time": "11:30",
        "teamId": "w_timbits",
        "player": "w_p_vincent_robert",
        "details": "tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_24_g6",
        "type": "goal",
        "period": 2,
        "time": "14:30",
        "teamId": "w_seamen",
        "player": "p3",
        "assist": "w_p_noah_goyens",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_24_g7",
        "type": "goal",
        "period": 3,
        "time": "00:30",
        "teamId": "w_seamen",
        "player": "p_mathis_odriscoll_sub",
        "assist": "w_p_brendan_walsh",
        "assist2": "",
        "details": "Hat Trick"
      },
      {
        "id": "e_g_w_24_g8",
        "type": "goal",
        "period": 3,
        "time": "02:00",
        "teamId": "w_seamen",
        "player": "p_mathis_odriscoll_sub",
        "assist": "w_p_noah_goyens",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_24_g9",
        "type": "goal",
        "period": 3,
        "time": "06:00",
        "teamId": "w_seamen",
        "player": "p_dylan_molinaro_sub",
        "assist": "",
        "assist2": "",
        "details": "Unassisted"
      },
      {
        "id": "e_g_w_24_g10",
        "type": "goal",
        "period": 3,
        "time": "09:30",
        "teamId": "w_seamen",
        "player": "w_p_noah_bonspille",
        "assist": "w_p_olivier_sylvain",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_24_g11",
        "type": "goal",
        "period": 3,
        "time": "15:15",
        "teamId": "w_timbits",
        "player": "p_1767082323831",
        "assist": "",
        "assist2": "",
        "details": "Unassisted"
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_adam_rizk",
        "shotsFaced": 23,
        "goalsAgainst": 3,
        "saves": 20
      },
      "awayGoalie": {
        "playerId": "goalie_1767082104234",
        "shotsFaced": 38,
        "goalsAgainst": 8,
        "saves": 30
      }
    },
    "roster": {
      "homePlayers": [
        "goalie_adam_rizk",
        "p_dylan_molinaro_sub",
        "p_ethan_black_sub",
        "w_p_brendan_walsh",
        "w_p_noah_goyens",
        "w_p_william_goyens",
        "w_p_noah_bonspille",
        "w_p_olivier_sylvain",
        "w_p_devin_menary",
        "w_p_owen_dunn",
        "p_mathis_odriscoll_sub",
        "p3"
      ],
      "awayPlayers": [
        "goalie_1767082104234",
        "w_p_etienne_routhier",
        "w_p_jacob_fournier",
        "w_p_francois_fontaine",
        "w_p_antoine_bertrand",
        "p_1767082323831",
        "p_1778475181683",
        "w_p_vincent_robert",
        "p_ben_carr_sub",
        "p_nicolas_primiani_sub",
        "p1"
      ]
    },
    "absentPlayers": {
      "homePlayers": [
        "w_p_alexandre_derome"
      ],
      "awayPlayers": [
        "w_p_antoine_perreault",
        "w_p_benjamin_sasseville",
        "w_p_jean_christophe_malo_pepin",
        "w_p_raphael_rivet",
        "p_1771962941457"
      ]
    },
    "shots": {
      "home": 38,
      "away": 23
    },
    "referees": [
      "Nathan Auclair",
      "Felix Perreault"
    ],
    "playerNumbers": {
      "goalie_adam_rizk": "30",
      "p_dylan_molinaro_sub": "7",
      "p_ethan_black_sub": "19",
      "w_p_brendan_walsh": "18",
      "w_p_noah_goyens": "20",
      "w_p_william_goyens": "14",
      "w_p_noah_bonspille": "5",
      "w_p_olivier_sylvain": "8",
      "w_p_devin_menary": "13",
      "w_p_owen_dunn": "11",
      "p_mathis_odriscoll_sub": "17",
      "p3": "0",
      "w_p_etienne_routhier": "44",
      "w_p_jacob_fournier": "66",
      "w_p_francois_fontaine": "6",
      "w_p_antoine_bertrand": "2",
      "p_1767082323831": "4",
      "p_1778475181683": "3",
      "w_p_vincent_robert": "37"
    }
  },
  "g_w_22": {
    "gameId": "g_w_22",
    "events": [
      {
        "id": "e_g_w_22_g1",
        "type": "goal",
        "period": 1,
        "time": "04:45",
        "teamId": "w_seamen",
        "player": "p_dylan_molinaro_sub",
        "assist": "w_p_owen_dunn",
        "assist2": "p_alexandre_routhier_sub",
        "details": ""
      },
      {
        "id": "e_g_w_22_g2",
        "type": "goal",
        "period": 1,
        "time": "11:05",
        "teamId": "w_kraken",
        "player": "p_stephe_goedike_sub",
        "assist": "p3",
        "assist2": "w_p_thomas_burton",
        "details": ""
      },
      {
        "id": "e_g_w_22_g3",
        "type": "goal",
        "period": 1,
        "time": "13:36",
        "teamId": "w_seamen",
        "player": "w_p_noah_bonspille",
        "assist": "w_p_noah_goyens",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_22_g4",
        "type": "goal",
        "period": 2,
        "time": "01:33",
        "teamId": "w_kraken",
        "player": "w_p_ben_siegl",
        "assist": "w_p_thomas_burton",
        "assist2": "p_jeremie_robert_sub",
        "details": ""
      },
      {
        "id": "e_g_w_22_g5",
        "type": "goal",
        "period": 2,
        "time": "09:02",
        "teamId": "w_seamen",
        "player": "p_dylan_molinaro_sub",
        "assist": "",
        "assist2": "",
        "details": "Unassisted"
      },
      {
        "id": "e_g_w_22_g6",
        "type": "goal",
        "period": 2,
        "time": "13:15",
        "teamId": "w_kraken",
        "player": "p_joshua_sylvain",
        "assist": "w_p_thomas_desveaux",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_22_g7",
        "type": "goal",
        "period": 3,
        "time": "10:03",
        "teamId": "w_seamen",
        "player": "w_p_brendan_walsh",
        "assist": "w_p_noah_goyens",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_adam_rizk",
        "shotsFaced": 25,
        "goalsAgainst": 3,
        "saves": 22
      },
      "awayGoalie": {
        "playerId": "goalie_1773774693729",
        "shotsFaced": 27,
        "goalsAgainst": 4,
        "saves": 23
      }
    },
    "roster": {
      "homePlayers": [
        "goalie_adam_rizk",
        "p_dylan_molinaro_sub",
        "p_ethan_black_sub",
        "w_p_brendan_walsh",
        "w_p_noah_goyens",
        "w_p_william_goyens",
        "w_p_noah_bonspille",
        "w_p_olivier_sylvain",
        "w_p_owen_dunn",
        "p_liborio_ciccarello_sub",
        "p_alexandre_routhier_sub"
      ],
      "awayPlayers": [
        "goalie_1773774693729",
        "p3",
        "w_p_ben_siegl",
        "p_joshua_sylvain",
        "w_p_thomas_burton",
        "w_p_thomas_desveaux",
        "p4",
        "p_jeremie_robert_sub",
        "p_vincent_morneau_sub",
        "p_stephe_goedike_sub"
      ]
    },
    "absentPlayers": {
      "homePlayers": [
        "w_p_alexandre_derome",
        "w_p_devin_menary"
      ],
      "awayPlayers": [
        "goalie_ephram_labonville_177914",
        "w_p_evan_getty",
        "w_p_jacob_lacombe",
        "w_p_arjun_srivastava",
        "w_p_giustino_porco",
        "p_nicholas_giacalone_178004",
        "p_marco_cote_sub"
      ]
    },
    "shots": {
      "home": 27,
      "away": 25
    },
    "referees": [
      "Nathan Auclair"
    ],
    "playerNumbers": {
      "goalie_adam_rizk": "30",
      "p_dylan_molinaro_sub": "7",
      "p_ethan_black_sub": "19",
      "w_p_brendan_walsh": "18",
      "w_p_noah_goyens": "20",
      "w_p_william_goyens": "14",
      "w_p_noah_bonspille": "5",
      "w_p_olivier_sylvain": "8",
      "w_p_owen_dunn": "11",
      "p_liborio_ciccarello_sub": "29",
      "p_alexandre_routhier_sub": "9",
      "goalie_1773774693729": "31",
      "p3": "43",
      "w_p_ben_siegl": "11",
      "p_joshua_sylvain": "4",
      "w_p_thomas_burton": "2",
      "w_p_thomas_desveaux": "17",
      "p4": "23",
      "p_jeremie_robert_sub": "362",
      "p_vincent_morneau_sub": "0",
      "p_stephe_goedike_sub": "3"
    }
  },
  "g_w_25": {
    "gameId": "g_w_25",
    "events": [
      {
        "id": "e_g_w_25_p1",
        "type": "penalty",
        "period": 1,
        "time": "01:30",
        "teamId": "w_kraken",
        "player": "p_nicholas_giacalone_178004",
        "details": "tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_25_g1",
        "type": "goal",
        "period": 1,
        "time": "03:00",
        "teamId": "w_timbits",
        "player": "w_p_raphael_rivet",
        "assist": "w_p_etienne_routhier",
        "assist2": "w_p_jacob_fournier",
        "details": ""
      },
      {
        "id": "e_g_w_25_p2",
        "type": "penalty",
        "period": 1,
        "time": "04:00",
        "teamId": "w_timbits",
        "player": "w_p_vincent_robert",
        "details": "interference",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_25_g2",
        "type": "goal",
        "period": 1,
        "time": "06:00",
        "teamId": "w_timbits",
        "player": "p_1778475181683",
        "assist": "p_1767082323831",
        "assist2": "w_p_jacob_fournier",
        "details": ""
      },
      {
        "id": "e_g_w_25_g3",
        "type": "goal",
        "period": 2,
        "time": "03:00",
        "teamId": "w_timbits",
        "player": "w_p_francois_fontaine",
        "assist": "w_p_jacob_fournier",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_25_g4",
        "type": "goal",
        "period": 2,
        "time": "06:50",
        "teamId": "w_kraken",
        "player": "p_vincent_morneau_sub",
        "assist": "w_p_thomas_burton",
        "assist2": "w_p_arjun_srivastava",
        "details": ""
      },
      {
        "id": "e_g_w_25_g5",
        "type": "goal",
        "period": 2,
        "time": "12:20",
        "teamId": "w_timbits",
        "player": "w_p_etienne_routhier",
        "assist": "p_1767082323831",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_25_g6",
        "type": "goal",
        "period": 2,
        "time": "15:00",
        "teamId": "w_kraken",
        "player": "w_p_giustino_porco",
        "assist": "w_p_jacob_lacombe",
        "assist2": "p_vincent_morneau_sub",
        "details": ""
      },
      {
        "id": "e_g_w_25_g7",
        "type": "goal",
        "period": 3,
        "time": "02:20",
        "teamId": "w_timbits",
        "player": "p_1778475181683",
        "assist": "p_1767082323831",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_25_g8",
        "type": "goal",
        "period": 3,
        "time": "06:30",
        "teamId": "w_timbits",
        "player": "p_1778475181683",
        "assist": "p_1767082323831",
        "assist2": "",
        "details": "Hat Trick"
      },
      {
        "id": "e_g_w_25_p3",
        "type": "penalty",
        "period": 3,
        "time": "08:30",
        "teamId": "w_timbits",
        "player": "p_1767082323831",
        "details": "tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_25_g9",
        "type": "goal",
        "period": 3,
        "time": "11:00",
        "teamId": "w_timbits",
        "player": "p_1767082323831",
        "assist": "",
        "assist2": "",
        "details": "Unassisted"
      },
      {
        "id": "e_g_w_25_g10",
        "type": "goal",
        "period": 3,
        "time": "12:00",
        "teamId": "w_timbits",
        "player": "w_p_raphael_rivet",
        "assist": "p_1767082323831",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_25_g11",
        "type": "goal",
        "period": 3,
        "time": "15:45",
        "teamId": "w_kraken",
        "player": "p_vincent_morneau_sub",
        "assist": "w_p_thomas_desveaux",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_ephram_labonville_177914",
        "shotsFaced": 24,
        "goalsAgainst": 8,
        "saves": 16
      },
      "awayGoalie": {
        "playerId": "goalie_1767082104234",
        "shotsFaced": 40,
        "goalsAgainst": 3,
        "saves": 37
      }
    },
    "roster": {
      "homePlayers": [
        "goalie_ephram_labonville_177914",
        "p3",
        "w_p_ben_siegl",
        "w_p_thomas_burton",
        "w_p_evan_getty",
        "w_p_thomas_desveaux",
        "w_p_jacob_lacombe",
        "w_p_arjun_srivastava",
        "w_p_giustino_porco",
        "p_nicholas_giacalone_178004",
        "p_vincent_morneau_sub"
      ],
      "awayPlayers": [
        "goalie_1767082104234",
        "w_p_etienne_routhier",
        "w_p_jacob_fournier",
        "w_p_francois_fontaine",
        "w_p_antoine_bertrand",
        "w_p_raphael_rivet",
        "p_1767082323831",
        "p_1778475181683",
        "w_p_vincent_robert",
        "p_nicolas_primiani_sub"
      ]
    },
    "absentPlayers": {
      "homePlayers": [
        "p_joshua_sylvain",
        "p4"
      ],
      "awayPlayers": [
        "w_p_antoine_perreault",
        "w_p_benjamin_sasseville",
        "w_p_jean_christophe_malo_pepin",
        "p_1771962941457"
      ]
    },
    "shots": {
      "home": 40,
      "away": 24
    },
    "referees": [
      "Nathan Auclair"
    ],
    "playerNumbers": {
      "p3": "43",
      "w_p_ben_siegl": "11",
      "w_p_thomas_burton": "98",
      "w_p_evan_getty": "8",
      "w_p_thomas_desveaux": "17",
      "w_p_jacob_lacombe": "19",
      "w_p_arjun_srivastava": "29",
      "w_p_giustino_porco": "0",
      "p_nicholas_giacalone_178004": "18",
      "p_vincent_morneau_sub": "10",
      "w_p_etienne_routhier": "44",
      "w_p_jacob_fournier": "66",
      "w_p_francois_fontaine": "6",
      "w_p_antoine_bertrand": "2",
      "w_p_raphael_rivet": "55",
      "p_1767082323831": "4",
      "p_1778475181683": "3",
      "w_p_vincent_robert": "37",
      "p_nicolas_primiani_sub": "0"
    }
  },
  "g_w_26": {
    "gameId": "g_w_26",
    "events": [
      {
        "id": "e_g_w_26_g1",
        "type": "goal",
        "period": 1,
        "time": "00:35",
        "teamId": "w_seamen",
        "player": "w_p_alexandre_derome",
        "assist": "w_p_william_goyens",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_26_p1",
        "type": "penalty",
        "period": 1,
        "time": "04:15",
        "teamId": "w_bots",
        "player": "p_1767082317648",
        "details": "hooking",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_26_g2",
        "type": "goal",
        "period": 1,
        "time": "09:05",
        "teamId": "w_bots",
        "player": "p_1767082317648",
        "assist": "p_1775579857302",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_26_g3",
        "type": "goal",
        "period": 1,
        "time": "15:28",
        "teamId": "w_bots",
        "player": "p_1767082317648",
        "assist": "p_1775579857302",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_26_p2",
        "type": "penalty",
        "period": 2,
        "time": "01:52",
        "teamId": "w_seamen",
        "player": "w_p_noah_goyens",
        "details": "hooking",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_26_g4",
        "type": "goal",
        "period": 2,
        "time": "07:34",
        "teamId": "w_seamen",
        "player": "w_p_brendan_walsh",
        "assist": "w_p_william_goyens",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_26_g5",
        "type": "goal",
        "period": 2,
        "time": "14:37",
        "teamId": "w_bots",
        "player": "p_1775579857302",
        "assist": "p_1767082317648",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_26_g6",
        "type": "goal",
        "period": 2,
        "time": "15:30",
        "teamId": "w_seamen",
        "player": "w_p_olivier_sylvain",
        "assist": "w_p_noah_bonspille",
        "assist2": "w_p_alexandre_derome",
        "details": ""
      },
      {
        "id": "e_g_w_26_g7",
        "type": "goal",
        "period": 3,
        "time": "04:05",
        "teamId": "w_bots",
        "player": "p_1775579857302",
        "assist": "",
        "assist2": "",
        "details": "Unassisted"
      },
      {
        "id": "e_g_w_26_g8",
        "type": "goal",
        "period": 3,
        "time": "10:35",
        "teamId": "w_seamen",
        "player": "w_p_alexandre_derome",
        "assist": "w_p_noah_bonspille",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_26_g9",
        "type": "goal",
        "period": 4,
        "time": "02:35",
        "teamId": "w_seamen",
        "player": "w_p_brendan_walsh",
        "assist": "w_p_noah_bonspille",
        "assist2": "",
        "details": "OT Winner"
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_adam_rizk",
        "shotsFaced": 34,
        "goalsAgainst": 4,
        "saves": 30
      },
      "awayGoalie": {
        "playerId": "goalie_1775582169664",
        "shotsFaced": 30,
        "goalsAgainst": 5,
        "saves": 25
      }
    },
    "roster": {
      "homePlayers": [
        "goalie_adam_rizk",
        "p_dylan_molinaro_sub",
        "p_ethan_black_sub",
        "w_p_brendan_walsh",
        "w_p_noah_goyens",
        "w_p_william_goyens",
        "w_p_noah_bonspille",
        "w_p_olivier_sylvain",
        "w_p_alexandre_derome",
        "w_p_devin_menary",
        "w_p_owen_dunn"
      ],
      "awayPlayers": [
        "goalie_1775582169664",
        "p_1767082310061",
        "p_1775579857302",
        "p3",
        "p_1767082302464",
        "p_1775580097968",
        "p_1767082317648",
        "p_1775582149892",
        "p1",
        "p_nicolas_primiani_sub",
        "p_1778425131558"
      ]
    },
    "absentPlayers": {
      "homePlayers": [],
      "awayPlayers": [
        "p4",
        "p2"
      ]
    },
    "shots": {
      "home": 30,
      "away": 34
    },
    "referees": [
      "Mathis Maurice"
    ],
    "playerNumbers": {
      "goalie_adam_rizk": "30",
      "p_dylan_molinaro_sub": "7",
      "p_ethan_black_sub": "19",
      "w_p_brendan_walsh": "18",
      "w_p_noah_goyens": "20",
      "w_p_william_goyens": "14",
      "w_p_noah_bonspille": "5",
      "w_p_olivier_sylvain": "8",
      "w_p_alexandre_derome": "12",
      "w_p_devin_menary": "13",
      "w_p_owen_dunn": "11",
      "goalie_1775582169664": "29",
      "p_1767082310061": "55",
      "p_1775579857302": "76",
      "p3": "43",
      "p_1767082302464": "3",
      "p_1775580097968": "40",
      "p_1767082317648": "88",
      "p_1775582149892": "19",
      "p1": "94",
      "p_nicolas_primiani_sub": "13",
      "p_1778425131558": "1"
    }
  },
  "g_w_27": {
    "gameId": "g_w_27",
    "events": [
      {
        "id": "e_g_w_27_g1",
        "type": "goal",
        "period": 1,
        "time": "02:00",
        "teamId": "w_timbits",
        "player": "p_1767082323831",
        "assist": "",
        "assist2": "",
        "details": "Unassisted"
      },
      {
        "id": "e_g_w_27_g2",
        "type": "goal",
        "period": 1,
        "time": "04:45",
        "teamId": "w_timbits",
        "player": "p_1767082323831",
        "assist": "p_1778475181683",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_27_g3",
        "type": "goal",
        "period": 1,
        "time": "09:30",
        "teamId": "w_bots",
        "player": "p1",
        "assist": "p3",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_27_g4",
        "type": "goal",
        "period": 1,
        "time": "14:00",
        "teamId": "w_timbits",
        "player": "p_1767082323831",
        "assist": "",
        "assist2": "",
        "details": "Hat Trick"
      },
      {
        "id": "e_g_w_27_g5",
        "type": "goal",
        "period": 2,
        "time": "02:20",
        "teamId": "w_timbits",
        "player": "w_p_jacob_fournier",
        "assist": "p_1773774485424",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_27_g6",
        "type": "goal",
        "period": 2,
        "time": "12:30",
        "teamId": "w_bots",
        "player": "p_1773774483853",
        "assist": "",
        "assist2": "",
        "details": "Unassisted"
      },
      {
        "id": "e_g_w_27_g7",
        "type": "goal",
        "period": 2,
        "time": "13:30",
        "teamId": "w_bots",
        "player": "p_1775579857302",
        "assist": "p1",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_27_g8",
        "type": "goal",
        "period": 2,
        "time": "15:30",
        "teamId": "w_bots",
        "player": "p_1775582149892",
        "assist": "p_1767082310061",
        "assist2": "p_1775579857302",
        "details": ""
      },
      {
        "id": "e_g_w_27_g9",
        "type": "goal",
        "period": 3,
        "time": "03:10",
        "teamId": "w_bots",
        "player": "p_1775582149892",
        "assist": "p_1767082310061",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_27_g10",
        "type": "goal",
        "period": 3,
        "time": "06:05",
        "teamId": "w_bots",
        "player": "p1",
        "assist": "p3",
        "assist2": "p4",
        "details": ""
      },
      {
        "id": "e_g_w_27_g11",
        "type": "goal",
        "period": 3,
        "time": "07:45",
        "teamId": "w_bots",
        "player": "p_1773774483853",
        "assist": "",
        "assist2": "",
        "details": "Unassisted"
      },
      {
        "id": "e_g_w_27_g12",
        "type": "goal",
        "period": 3,
        "time": "09:50",
        "teamId": "w_timbits",
        "player": "w_p_jacob_fournier",
        "assist": "p_1767082323831",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_27_g13",
        "type": "goal",
        "period": 3,
        "time": "13:15",
        "teamId": "w_bots",
        "player": "p_1775579857302",
        "assist": "p_1767082310061",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_27_g14",
        "type": "goal",
        "period": 3,
        "time": "14:40",
        "teamId": "w_bots",
        "player": "p4",
        "assist": "p_1773774483853",
        "assist2": "",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1767082104234",
        "shotsFaced": 49,
        "goalsAgainst": 9,
        "saves": 40
      },
      "awayGoalie": {
        "playerId": "goalie_1775582169664",
        "shotsFaced": 32,
        "goalsAgainst": 5,
        "saves": 27
      }
    },
    "roster": {
      "homePlayers": [
        "goalie_1767082104234",
        "w_p_antoine_perreault",
        "w_p_jacob_fournier",
        "w_p_francois_fontaine",
        "w_p_antoine_bertrand",
        "w_p_raphael_rivet",
        "p_1767082323831",
        "p_1778475181683",
        "p_ben_carr_sub",
        "p_1773774486160",
        "p_1773774485424"
      ],
      "awayPlayers": [
        "goalie_1775582169664",
        "p_1767082310061",
        "p_1775579857302",
        "p3",
        "p4",
        "p_1775580097968",
        "p_1775582149892",
        "p1",
        "p_nicolas_primiani_sub",
        "p_jules_bergeron_sub",
        "p_1773774483853"
      ]
    },
    "absentPlayers": {
      "homePlayers": [
        "w_p_etienne_routhier",
        "w_p_benjamin_sasseville",
        "w_p_jean_christophe_malo_pepin",
        "w_p_vincent_robert",
        "p_1771962941457"
      ],
      "awayPlayers": [
        "p_1767082302464",
        "p2",
        "p_1767082317648"
      ]
    },
    "shots": {
      "home": 32,
      "away": 49
    },
    "referees": [
      "Thomas Burton"
    ],
    "playerNumbers": {
      "w_p_antoine_perreault": "44",
      "w_p_jacob_fournier": "66",
      "w_p_francois_fontaine": "6",
      "w_p_antoine_bertrand": "2",
      "w_p_raphael_rivet": "55",
      "p_1767082323831": "4",
      "p_1778475181683": "3",
      "p_ben_carr_sub": "7",
      "p_1773774486160": "9",
      "p_1773774485424": "67",
      "goalie_1775582169664": "29",
      "p_1767082310061": "55",
      "p_1775579857302": "76",
      "p3": "43",
      "p4": "13",
      "p_1775580097968": "40",
      "p_1775582149892": "19",
      "p1": "94",
      "p_nicolas_primiani_sub": "15",
      "p_jules_bergeron_sub": "1",
      "p_1773774483853": "11"
    }
  },
  "g_w_28": {
    "gameId": "g_w_28",
    "events": [
      {
        "id": "e_g_w_28_g1",
        "type": "goal",
        "period": 1,
        "time": "01:10",
        "teamId": "w_kraken",
        "player": "p_vincent_morneau_sub",
        "assist": "p_vincent_lavigne_sub",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_28_g2",
        "type": "goal",
        "period": 1,
        "time": "08:00",
        "teamId": "w_kraken",
        "player": "w_p_ben_siegl",
        "assist": "w_p_arjun_srivastava",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_28_g3",
        "type": "goal",
        "period": 1,
        "time": "10:55",
        "teamId": "w_seamen",
        "player": "w_p_owen_dunn",
        "assist": "p_christopher_vanderzon_sub",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_28_g4",
        "type": "goal",
        "period": 1,
        "time": "14:30",
        "teamId": "w_kraken",
        "player": "p_vincent_morneau_sub",
        "assist": "p_vincent_lavigne_sub",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_28_g5",
        "type": "goal",
        "period": 3,
        "time": "02:35",
        "teamId": "w_seamen",
        "player": "w_p_owen_dunn",
        "assist": "p_ethan_black_sub",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_28_p1",
        "type": "penalty",
        "period": 3,
        "time": "04:30",
        "teamId": "w_seamen",
        "player": "p_christopher_vanderzon_sub",
        "details": "roughing",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_28_g6",
        "type": "goal",
        "period": 3,
        "time": "15:45",
        "teamId": "w_seamen",
        "player": "w_p_noah_bonspille",
        "assist": "w_p_brendan_walsh",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_28_g7",
        "type": "goal",
        "period": 4,
        "time": "00:45",
        "teamId": "w_seamen",
        "player": "w_p_noah_bonspille",
        "assist": "w_p_brendan_walsh",
        "assist2": "",
        "details": "OT Winner"
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_adam_rizk",
        "shotsFaced": 23,
        "goalsAgainst": 3,
        "saves": 20
      },
      "awayGoalie": {
        "playerId": "goalie_elliot_lavoie_sub",
        "shotsFaced": 38,
        "goalsAgainst": 4,
        "saves": 34
      }
    },
    "roster": {
      "homePlayers": [
        "goalie_adam_rizk",
        "p_dylan_molinaro_sub",
        "p_ethan_black_sub",
        "w_p_brendan_walsh",
        "w_p_noah_goyens",
        "w_p_william_goyens",
        "w_p_noah_bonspille",
        "w_p_alexandre_derome",
        "w_p_devin_menary",
        "w_p_owen_dunn",
        "p_christopher_vanderzon_sub"
      ],
      "awayPlayers": [
        "goalie_elliot_lavoie_sub",
        "p3",
        "w_p_ben_siegl",
        "p_joshua_sylvain",
        "w_p_jacob_lacombe",
        "w_p_arjun_srivastava",
        "w_p_giustino_porco",
        "p4",
        "p_nicholas_giacalone_178004",
        "p_marco_cote_sub",
        "p_vincent_morneau_sub",
        "p_vincent_lavigne_sub"
      ]
    },
    "absentPlayers": {
      "homePlayers": [
        "w_p_olivier_sylvain"
      ],
      "awayPlayers": [
        "goalie_ephram_labonville_177914",
        "w_p_thomas_burton",
        "w_p_evan_getty",
        "w_p_thomas_desveaux"
      ]
    },
    "shots": {
      "home": 38,
      "away": 23
    },
    "referees": [
      "Nathan Auclair",
      "Félix Perreault"
    ],
    "playerNumbers": {
      "goalie_adam_rizk": "30",
      "p_dylan_molinaro_sub": "7",
      "p_ethan_black_sub": "19",
      "w_p_brendan_walsh": "18",
      "w_p_noah_goyens": "20",
      "w_p_william_goyens": "14",
      "w_p_noah_bonspille": "5",
      "w_p_alexandre_derome": "17",
      "w_p_devin_menary": "13",
      "w_p_owen_dunn": "11",
      "p_christopher_vanderzon_sub": "9",
      "p3": "43",
      "w_p_ben_siegl": "11",
      "p_joshua_sylvain": "4",
      "w_p_jacob_lacombe": "19",
      "w_p_arjun_srivastava": "29",
      "w_p_giustino_porco": "0",
      "p4": "23",
      "p_nicholas_giacalone_178004": "8",
      "p_marco_cote_sub": "392",
      "p_vincent_morneau_sub": "1",
      "p_vincent_lavigne_sub": "18"
    }
  },
  "g_w_29": {
    "gameId": "g_w_29",
    "events": [
      {
        "id": "e_g_w_29_g1",
        "type": "goal",
        "period": 1,
        "time": "00:50",
        "teamId": "w_bots",
        "player": "p_1775579857302",
        "assist": "p_1767082317648",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_29_g2",
        "type": "goal",
        "period": 1,
        "time": "07:45",
        "teamId": "w_bots",
        "player": "p1",
        "assist": "",
        "assist2": "",
        "details": "Unassisted"
      },
      {
        "id": "e_g_w_29_g3",
        "type": "goal",
        "period": 2,
        "time": "00:50",
        "teamId": "w_kraken",
        "player": "p3",
        "assist": "p_joshua_sylvain",
        "assist2": "p_nicholas_giacalone_178004",
        "details": ""
      },
      {
        "id": "e_g_w_29_p1",
        "type": "penalty",
        "period": 2,
        "time": "05:00",
        "teamId": "w_bots",
        "player": "p_1767082317648",
        "details": "tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_29_p2",
        "type": "penalty",
        "period": 2,
        "time": "05:30",
        "teamId": "w_bots",
        "player": "p_1775580097968",
        "details": "tripping",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_29_g4",
        "type": "goal",
        "period": 2,
        "time": "07:35",
        "teamId": "w_kraken",
        "player": "p_joshua_sylvain",
        "assist": "w_p_ben_siegl",
        "assist2": "w_p_evan_getty",
        "details": ""
      },
      {
        "id": "e_g_w_29_g5",
        "type": "goal",
        "period": 3,
        "time": "02:00",
        "teamId": "w_kraken",
        "player": "w_p_giustino_porco",
        "assist": "w_p_arjun_srivastava",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_29_g6",
        "type": "goal",
        "period": 3,
        "time": "09:45",
        "teamId": "w_bots",
        "player": "p_1778425131558",
        "assist": "p_nicolas_primiani_sub",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_29_g7",
        "type": "goal",
        "period": 3,
        "time": "12:45",
        "teamId": "w_bots",
        "player": "p_guillaume_cote_sub",
        "assist": "p_1767082317648",
        "assist2": "p_1775579857302",
        "details": ""
      },
      {
        "id": "e_g_w_29_g8",
        "type": "goal",
        "period": 3,
        "time": "15:04",
        "teamId": "w_bots",
        "player": "p1",
        "assist": "",
        "assist2": "",
        "details": "Unassisted"
      },
      {
        "id": "e_g_w_29_g9",
        "type": "goal",
        "period": 3,
        "time": "15:20",
        "teamId": "w_bots",
        "player": "p4",
        "assist": "p_nicolas_primiani_sub",
        "assist2": "p_1767082302464",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_1775582169664",
        "shotsFaced": 39,
        "goalsAgainst": 3,
        "saves": 36
      },
      "awayGoalie": {
        "playerId": "goalie_hayden_thompson_sub",
        "shotsFaced": 44,
        "goalsAgainst": 6,
        "saves": 38
      }
    },
    "roster": {
      "homePlayers": [
        "goalie_1775582169664",
        "p_1775579857302",
        "p4",
        "p_1767082302464",
        "p_1775580097968",
        "p_1767082317648",
        "p1",
        "p_nicolas_primiani_sub",
        "p_guillaume_cote_sub",
        "p_1778425131558",
        "p_xavier_lussier"
      ],
      "awayPlayers": [
        "goalie_hayden_thompson_sub",
        "p3",
        "w_p_ben_siegl",
        "p_joshua_sylvain",
        "w_p_thomas_burton",
        "w_p_evan_getty",
        "w_p_thomas_desveaux",
        "w_p_jacob_lacombe",
        "w_p_arjun_srivastava",
        "w_p_giustino_porco",
        "p_nicholas_giacalone_178004"
      ]
    },
    "absentPlayers": {
      "homePlayers": [
        "p_1767082310061",
        "p3",
        "p2",
        "p_1775582149892"
      ],
      "awayPlayers": [
        "goalie_ephram_labonville_177914",
        "p4"
      ]
    },
    "shots": {
      "home": 44,
      "away": 39
    },
    "referees": [],
    "playerNumbers": {
      "goalie_1775582169664": "29",
      "p_1775579857302": "76",
      "p4": "4",
      "p_1767082302464": "3",
      "p_1775580097968": "40",
      "p_1767082317648": "88",
      "p1": "94",
      "p_nicolas_primiani_sub": "15",
      "p_guillaume_cote_sub": "12",
      "p_1778425131558": "1",
      "p_xavier_lussier": "0",
      "p3": "43",
      "w_p_ben_siegl": "11",
      "p_joshua_sylvain": "4",
      "w_p_thomas_burton": "23",
      "w_p_evan_getty": "8",
      "w_p_thomas_desveaux": "17",
      "w_p_jacob_lacombe": "19",
      "w_p_arjun_srivastava": "29",
      "w_p_giustino_porco": "0",
      "p_nicholas_giacalone_178004": "8"
    }
  },
  "g_w_30": {
    "gameId": "g_w_30",
    "events": [
      {
        "id": "e_g_w_30_g1",
        "type": "goal",
        "period": 1,
        "time": "11:00",
        "teamId": "w_seamen",
        "player": "w_p_noah_bonspille",
        "assist": "w_p_brendan_walsh",
        "assist2": "p_dylan_molinaro_sub",
        "details": ""
      },
      {
        "id": "e_g_w_30_g2",
        "type": "goal",
        "period": 1,
        "time": "14:00",
        "teamId": "w_timbits",
        "player": "w_p_etienne_routhier",
        "assist": "w_p_jacob_fournier",
        "assist2": "p1",
        "details": ""
      },
      {
        "id": "e_g_w_30_g3",
        "type": "goal",
        "period": 2,
        "time": "05:30",
        "teamId": "w_seamen",
        "player": "w_p_alexandre_derome",
        "assist": "w_p_noah_bonspille",
        "assist2": "w_p_william_goyens",
        "details": ""
      },
      {
        "id": "e_g_w_30_g4",
        "type": "goal",
        "period": 2,
        "time": "07:45",
        "teamId": "w_timbits",
        "player": "w_p_jacob_fournier",
        "assist": "w_p_vincent_robert",
        "assist2": "p_1778475181683",
        "details": ""
      },
      {
        "id": "e_g_w_30_g5",
        "type": "goal",
        "period": 2,
        "time": "08:10",
        "teamId": "w_seamen",
        "player": "w_p_brendan_walsh",
        "assist": "p_dylan_molinaro_sub",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_30_g6",
        "type": "goal",
        "period": 2,
        "time": "12:15",
        "teamId": "w_seamen",
        "player": "w_p_alexandre_derome",
        "assist": "w_p_william_goyens",
        "assist2": "w_p_noah_bonspille",
        "details": ""
      },
      {
        "id": "e_g_w_30_g7",
        "type": "goal",
        "period": 2,
        "time": "13:45",
        "teamId": "w_seamen",
        "player": "w_p_william_goyens",
        "assist": "w_p_brendan_walsh",
        "assist2": "p_liam_john_mckelvey_sub",
        "details": ""
      },
      {
        "id": "e_g_w_30_g8",
        "type": "goal",
        "period": 2,
        "time": "14:53",
        "teamId": "w_seamen",
        "player": "p_dylan_molinaro_sub",
        "assist": "w_p_noah_bonspille",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_30_g9",
        "type": "goal",
        "period": 3,
        "time": "06:50",
        "teamId": "w_timbits",
        "player": "p_1778475181683",
        "assist": "p_1767082323831",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_30_g10",
        "type": "goal",
        "period": 3,
        "time": "08:30",
        "teamId": "w_seamen",
        "player": "w_p_brendan_walsh",
        "assist": "p_liam_john_mckelvey_sub",
        "assist2": "p_ethan_black_sub",
        "details": ""
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_adam_rizk",
        "shotsFaced": 28,
        "goalsAgainst": 3,
        "saves": 25
      },
      "awayGoalie": {
        "playerId": "goalie_1767082104234",
        "shotsFaced": 45,
        "goalsAgainst": 7,
        "saves": 38
      }
    },
    "roster": {
      "homePlayers": [
        "goalie_adam_rizk",
        "p_dylan_molinaro_sub",
        "p_ethan_black_sub",
        "w_p_brendan_walsh",
        "w_p_noah_goyens",
        "w_p_william_goyens",
        "w_p_noah_bonspille",
        "w_p_olivier_sylvain",
        "w_p_alexandre_derome",
        "w_p_owen_dunn",
        "p_liam_john_mckelvey_sub"
      ],
      "awayPlayers": [
        "goalie_1767082104234",
        "w_p_etienne_routhier",
        "w_p_antoine_perreault",
        "w_p_jacob_fournier",
        "w_p_francois_fontaine",
        "w_p_antoine_bertrand",
        "w_p_raphael_rivet",
        "p_1767082323831",
        "p_1778475181683",
        "w_p_vincent_robert",
        "p_1773774485424",
        "p1"
      ]
    },
    "absentPlayers": {
      "homePlayers": [
        "w_p_devin_menary"
      ],
      "awayPlayers": [
        "w_p_benjamin_sasseville",
        "w_p_jean_christophe_malo_pepin",
        "p_1771962941457"
      ]
    },
    "shots": {
      "home": 45,
      "away": 28
    },
    "referees": [
      "Nathan Auclair",
      "Félix Belleau"
    ],
    "playerNumbers": {
      "goalie_adam_rizk": "30",
      "p_dylan_molinaro_sub": "7",
      "p_ethan_black_sub": "19",
      "w_p_brendan_walsh": "18",
      "w_p_noah_goyens": "20",
      "w_p_william_goyens": "14",
      "w_p_noah_bonspille": "5",
      "w_p_olivier_sylvain": "8",
      "w_p_alexandre_derome": "17",
      "w_p_owen_dunn": "11",
      "p_liam_john_mckelvey_sub": "29",
      "w_p_etienne_routhier": "44",
      "w_p_antoine_perreault": "44",
      "w_p_jacob_fournier": "66",
      "w_p_francois_fontaine": "6",
      "w_p_antoine_bertrand": "2",
      "w_p_raphael_rivet": "55",
      "p_1767082323831": "4",
      "p_1778475181683": "3",
      "w_p_vincent_robert": "37",
      "p_1773774485424": "67",
      "p1": "88"
    }
  },
  "g_w_31": {
    "gameId": "g_w_31",
    "events": [
      {
        "id": "e_g_w_31_g1",
        "type": "goal",
        "period": 1,
        "time": "04:02",
        "teamId": "w_kraken",
        "player": "w_p_giustino_porco",
        "assist": "",
        "assist2": "",
        "details": "Unassisted"
      },
      {
        "id": "e_g_w_31_g2",
        "type": "goal",
        "period": 1,
        "time": "04:35",
        "teamId": "w_timbits",
        "player": "p_1778475181683",
        "assist": "w_p_jean_christophe_malo_pepin",
        "assist2": "w_p_etienne_routhier",
        "details": ""
      },
      {
        "id": "e_g_w_31_g3",
        "type": "goal",
        "period": 1,
        "time": "10:15",
        "teamId": "w_kraken",
        "player": "p4",
        "assist": "w_p_ben_siegl",
        "assist2": "w_p_thomas_desveaux",
        "details": ""
      },
      {
        "id": "e_g_w_31_g4",
        "type": "goal",
        "period": 1,
        "time": "10:55",
        "teamId": "w_timbits",
        "player": "w_p_vincent_robert",
        "assist": "p_1778475181683",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_31_p1",
        "type": "penalty",
        "period": 2,
        "time": "06:05",
        "teamId": "w_timbits",
        "player": "w_p_vincent_robert",
        "details": "boarding",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_31_g5",
        "type": "goal",
        "period": 2,
        "time": "10:39",
        "teamId": "w_kraken",
        "player": "w_p_jacob_lacombe",
        "assist": "w_p_giustino_porco",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_31_g6",
        "type": "goal",
        "period": 2,
        "time": "11:08",
        "teamId": "w_timbits",
        "player": "p_1778475181683",
        "assist": "w_p_jacob_fournier",
        "assist2": "w_p_vincent_robert",
        "details": ""
      },
      {
        "id": "e_g_w_31_p2",
        "type": "penalty",
        "period": 2,
        "time": "13:55",
        "teamId": "w_kraken",
        "player": "w_p_evan_getty",
        "details": "illegal check",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_31_g7",
        "type": "goal",
        "period": 3,
        "time": "05:05",
        "teamId": "w_kraken",
        "player": "p_joshua_sylvain",
        "assist": "",
        "assist2": "",
        "details": "Unassisted"
      },
      {
        "id": "e_g_w_31_g8",
        "type": "goal",
        "period": 3,
        "time": "14:27",
        "teamId": "w_kraken",
        "player": "p_joshua_sylvain",
        "assist": "w_p_ben_siegl",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_31_p3",
        "type": "penalty",
        "period": 3,
        "time": "15:27",
        "teamId": "w_timbits",
        "player": "w_p_antoine_perreault",
        "details": "hooking",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_31_p4",
        "type": "penalty",
        "period": 3,
        "time": "15:27",
        "teamId": "w_kraken",
        "player": "w_p_giustino_porco",
        "details": "unsportsmanlike conduct",
        "penaltyMinutes": 2
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_hayden_thompson_sub",
        "shotsFaced": 11,
        "goalsAgainst": 3,
        "saves": 8
      },
      "awayGoalie": {
        "playerId": "goalie_1767082104234",
        "shotsFaced": 46,
        "goalsAgainst": 5,
        "saves": 41
      }
    },
    "roster": {
      "homePlayers": [
        "goalie_hayden_thompson_sub",
        "p3",
        "w_p_ben_siegl",
        "p_joshua_sylvain",
        "w_p_evan_getty",
        "w_p_thomas_desveaux",
        "w_p_jacob_lacombe",
        "w_p_arjun_srivastava",
        "w_p_giustino_porco",
        "p4",
        "p_nicholas_giacalone_178004"
      ],
      "awayPlayers": [
        "goalie_1767082104234",
        "w_p_etienne_routhier",
        "w_p_antoine_perreault",
        "w_p_jacob_fournier",
        "w_p_jean_christophe_malo_pepin",
        "w_p_francois_fontaine",
        "w_p_antoine_bertrand",
        "p_1778475181683",
        "w_p_vincent_robert",
        "p_nicolas_primiani_sub",
        "p1"
      ]
    },
    "absentPlayers": {
      "homePlayers": [
        "goalie_ephram_labonville_177914",
        "w_p_thomas_burton"
      ],
      "awayPlayers": [
        "w_p_benjamin_sasseville",
        "w_p_raphael_rivet",
        "p_1767082323831",
        "p_1771962941457"
      ]
    },
    "shots": {
      "home": 46,
      "away": 11
    },
    "referees": [
      "Nathan Auclair",
      "Felix Belleau"
    ],
    "playerNumbers": {
      "p3": "43",
      "w_p_ben_siegl": "11",
      "p_joshua_sylvain": "4",
      "w_p_evan_getty": "8",
      "w_p_thomas_desveaux": "17",
      "w_p_jacob_lacombe": "19",
      "w_p_arjun_srivastava": "29",
      "w_p_giustino_porco": "0",
      "p4": "23",
      "p_nicholas_giacalone_178004": "8",
      "w_p_etienne_routhier": "44",
      "w_p_antoine_perreault": "30",
      "w_p_jacob_fournier": "66",
      "w_p_jean_christophe_malo_pepin": "7",
      "w_p_francois_fontaine": "6",
      "w_p_antoine_bertrand": "2",
      "p_1778475181683": "3",
      "w_p_vincent_robert": "37",
      "p_nicolas_primiani_sub": "98",
      "p1": "88"
    }
  },
  "g_w_32": {
    "gameId": "g_w_32",
    "events": [
      {
        "id": "e_g_w_32_g1",
        "type": "goal",
        "period": 1,
        "time": "00:35",
        "teamId": "w_bots",
        "player": "p_1775579857302",
        "assist": "p1",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_32_g2",
        "type": "goal",
        "period": 1,
        "time": "04:05",
        "teamId": "w_seamen",
        "player": "w_p_brendan_walsh",
        "assist": "p_dylan_molinaro_sub",
        "assist2": "w_p_alexandre_derome",
        "details": ""
      },
      {
        "id": "e_g_w_32_g3",
        "type": "goal",
        "period": 1,
        "time": "05:15",
        "teamId": "w_bots",
        "player": "p1",
        "assist": "p_1775579857302",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_32_g4",
        "type": "goal",
        "period": 1,
        "time": "10:35",
        "teamId": "w_seamen",
        "player": "p_dylan_molinaro_sub",
        "assist": "w_p_brendan_walsh",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_32_g5",
        "type": "goal",
        "period": 2,
        "time": "02:05",
        "teamId": "w_bots",
        "player": "p2",
        "assist": "",
        "assist2": "",
        "details": "Unassisted"
      },
      {
        "id": "e_g_w_32_p1",
        "type": "penalty",
        "period": 2,
        "time": "03:05",
        "teamId": "w_bots",
        "player": "p_1775580097968",
        "details": "obstruction",
        "penaltyMinutes": 2
      },
      {
        "id": "e_g_w_32_g6",
        "type": "goal",
        "period": 2,
        "time": "14:27",
        "teamId": "w_bots",
        "player": "p1",
        "assist": "p_1775579857302",
        "assist2": "p_nicolas_primiani_sub",
        "details": ""
      },
      {
        "id": "e_g_w_32_g7",
        "type": "goal",
        "period": 3,
        "time": "02:30",
        "teamId": "w_bots",
        "player": "p1",
        "assist": "p_1775579857302",
        "assist2": "p_nicolas_primiani_sub",
        "details": ""
      },
      {
        "id": "e_g_w_32_g8",
        "type": "goal",
        "period": 3,
        "time": "06:55",
        "teamId": "w_seamen",
        "player": "w_p_noah_bonspille",
        "assist": "",
        "assist2": "",
        "details": "Unassisted"
      },
      {
        "id": "e_g_w_32_g9",
        "type": "goal",
        "period": 3,
        "time": "09:55",
        "teamId": "w_seamen",
        "player": "w_p_brendan_walsh",
        "assist": "w_p_devin_menary",
        "assist2": "",
        "details": ""
      },
      {
        "id": "e_g_w_32_g10",
        "type": "goal",
        "period": 3,
        "time": "14:15",
        "teamId": "w_bots",
        "player": "p_xavier_lussier",
        "assist": "p_1767082317648",
        "assist2": "p_1775579857302",
        "details": ""
      },
      {
        "id": "e_g_w_32_g11",
        "type": "goal",
        "period": 3,
        "time": "14:55",
        "teamId": "w_bots",
        "player": "p_1775582149892",
        "assist": "",
        "assist2": "",
        "details": "Unassisted"
      }
    ],
    "goalieStats": {
      "homeGoalie": {
        "playerId": "goalie_adam_rizk",
        "shotsFaced": 28,
        "goalsAgainst": 7,
        "saves": 21
      },
      "awayGoalie": {
        "playerId": "goalie_1775582169664",
        "shotsFaced": 30,
        "goalsAgainst": 4,
        "saves": 26
      }
    },
    "roster": {
      "homePlayers": [
        "goalie_adam_rizk",
        "p_dylan_molinaro_sub",
        "p_ethan_black_sub",
        "w_p_brendan_walsh",
        "w_p_noah_goyens",
        "w_p_william_goyens",
        "w_p_noah_bonspille",
        "w_p_alexandre_derome",
        "w_p_devin_menary",
        "w_p_owen_dunn",
        "p_leighton_geraghty_sub_178009"
      ],
      "awayPlayers": [
        "goalie_1775582169664",
        "p_1767082310061",
        "p_1775579857302",
        "p3",
        "p2",
        "p_1775580097968",
        "p_1767082317648",
        "p_1775582149892",
        "p1",
        "p_nicolas_primiani_sub",
        "p_xavier_lussier"
      ]
    },
    "absentPlayers": {
      "homePlayers": [
        "w_p_olivier_sylvain"
      ],
      "awayPlayers": [
        "p4",
        "p_1767082302464"
      ]
    },
    "shots": {
      "home": 30,
      "away": 28
    },
    "referees": [
      "Shawn Gourde",
      "Nathan Auclair"
    ],
    "playerNumbers": {
      "goalie_adam_rizk": "30",
      "p_dylan_molinaro_sub": "7",
      "p_ethan_black_sub": "19",
      "w_p_brendan_walsh": "18",
      "w_p_noah_goyens": "20",
      "w_p_william_goyens": "14",
      "w_p_noah_bonspille": "5",
      "w_p_alexandre_derome": "12",
      "w_p_devin_menary": "13",
      "w_p_owen_dunn": "11",
      "p_leighton_geraghty_sub_178009": "9",
      "goalie_1775582169664": "29",
      "p_1767082310061": "55",
      "p_1775579857302": "76",
      "p3": "43",
      "p2": "73",
      "p_1775580097968": "40",
      "p_1767082317648": "88",
      "p_1775582149892": "19",
      "p1": "94",
      "p_nicolas_primiani_sub": "13",
      "p_xavier_lussier": "1"
    }
  }
};

export const SYSTEM_INSTRUCTION = `You are the "League Assistant" for Next Gen Hockey. You provide information about the league, teams, players, schedule, and standings. You can also help with registration and rules.

Current League Data:
- Teams: Bots, Jets, Milf Hunters, Redlight, Wise Guys, Frozen Furries
- Location: Centre Sportif de Delson
- Season: Winter (Starts September 5th)

When asked about specific stats or games, refer to the provided constants. Always be professional, encouraging, and helpful. If you don't know something, suggest contacting the league organizers.`;
