export type TournamentStatus = 'PLANNED' | 'ONGOING' | 'FINISHED';

export interface Tournament {
  id?: number;
  name: string;
  season: string;
  status: TournamentStatus;
}

export interface Team {
  id?: number;
  name: string;
  city: string;
  stadium?: string | null;
  logoUrl?: string | null;
  tournament?: { id: number };
}

export interface Match {
  id?: number;
  matchDate: string;
  homeGoals: number | null;
  awayGoals: number | null;
  played: boolean;
  tournament?: { id: number };
  homeTeam: { id: number; name?: string };
  awayTeam: { id: number; name?: string };
}

export interface Standing {
  teamId: number;
  team: string;
  logoUrl: string | null;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
}
