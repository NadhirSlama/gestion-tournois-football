import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Match, Standing, Team, Tournament } from './models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private base = 'http://localhost:8080/api';

  // Tournois
  getTournaments(): Observable<Tournament[]> {
    return this.http.get<Tournament[]>(`${this.base}/tournaments`);
  }
  getTournament(id: number): Observable<Tournament> {
    return this.http.get<Tournament>(`${this.base}/tournaments/${id}`);
  }
  addTournament(t: Tournament): Observable<Tournament> {
    return this.http.post<Tournament>(`${this.base}/tournaments`, t);
  }
  deleteTournament(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/tournaments/${id}`);
  }
  getStandings(id: number): Observable<Standing[]> {
    return this.http.get<Standing[]>(`${this.base}/tournaments/${id}/standings`);
  }

  // Equipes
  getTeams(tournamentId: number): Observable<Team[]> {
    return this.http.get<Team[]>(`${this.base}/teams`, { params: { tournamentId } });
  }
  addTeam(t: Team): Observable<Team> {
    return this.http.post<Team>(`${this.base}/teams`, t);
  }
  deleteTeam(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/teams/${id}`);
  }

  // Matchs
  getMatches(tournamentId: number): Observable<Match[]> {
    return this.http.get<Match[]>(`${this.base}/matches`, { params: { tournamentId } });
  }
  addMatch(m: Match): Observable<Match> {
    return this.http.post<Match>(`${this.base}/matches`, m);
  }
  setResult(id: number, homeGoals: number, awayGoals: number): Observable<Match> {
    return this.http.put<Match>(`${this.base}/matches/${id}/result`, { homeGoals, awayGoals });
  }
  deleteMatch(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/matches/${id}`);
  }
}
