import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from './api.service';
import { Match, Standing, Team, Tournament } from './models';

type Tab = 'standings' | 'matches' | 'teams';

@Component({
  selector: 'app-tournament-detail',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <p><a routerLink="/">← Retour aux tournois</a></p>
    <h2>{{ tournament()?.name }} <span class="muted">{{ tournament()?.season }}</span></h2>
    @if (error()) { <div class="error">{{ error() }}</div> }

    <div style="margin-bottom:12px">
      <button class="tab" [class.active]="tab() === 'standings'" (click)="tab.set('standings')">Classement</button>
      <button class="tab" [class.active]="tab() === 'matches'" (click)="tab.set('matches')">Matchs</button>
      <button class="tab" [class.active]="tab() === 'teams'" (click)="tab.set('teams')">Équipes</button>
    </div>

    @if (tab() === 'standings') {
      <div class="card">
        <table>
          <thead>
            <tr><th>#</th><th>Équipe</th><th>J</th><th>G</th><th>N</th><th>P</th><th>BP</th><th>BC</th><th>Diff</th><th>Pts</th></tr>
          </thead>
          <tbody>
            @for (r of standings(); track r.teamId; let i = $index) {
              <tr>
                <td>{{ i + 1 }}</td>
                <td>
                  @if (r.logoUrl) { <img class="logo" [src]="r.logoUrl" alt="" /> }
                  {{ r.team }}
                </td>
                <td>{{ r.played }}</td><td>{{ r.won }}</td><td>{{ r.drawn }}</td><td>{{ r.lost }}</td>
                <td>{{ r.goalsFor }}</td><td>{{ r.goalsAgainst }}</td><td>{{ r.goalDifference }}</td>
                <td class="pts">{{ r.points }}</td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    }

    @if (tab() === 'matches') {
      <div class="card">
        <h3>Programmer un match</h3>
        <select [(ngModel)]="newMatch.homeId">
          <option [ngValue]="null">Domicile</option>
          @for (t of teams(); track t.id) { <option [ngValue]="t.id">{{ t.name }}</option> }
        </select>
        <select [(ngModel)]="newMatch.awayId">
          <option [ngValue]="null">Extérieur</option>
          @for (t of teams(); track t.id) { <option [ngValue]="t.id">{{ t.name }}</option> }
        </select>
        <input type="date" [(ngModel)]="newMatch.date" />
        <button (click)="addMatch()">Ajouter</button>
      </div>

      <div class="card">
        <h3>Matchs</h3>
        @for (m of matches(); track m.id) {
          <div class="row">
            <span class="muted">{{ m.matchDate }}</span>
            <span style="flex:1;text-align:right">{{ m.homeTeam.name }}</span>
            <input class="score" type="number" min="0" [(ngModel)]="m.homeGoals" />
            <span>-</span>
            <input class="score" type="number" min="0" [(ngModel)]="m.awayGoals" />
            <span style="flex:1">{{ m.awayTeam.name }}</span>
            <button (click)="saveResult(m)">{{ m.played ? 'Modifier' : 'Enregistrer' }}</button>
            <button class="danger" (click)="removeMatch(m)">✕</button>
          </div>
        } @empty {
          <p class="muted">Aucun match programmé.</p>
        }
      </div>
    }

    @if (tab() === 'teams') {
      <div class="card">
        <h3>Ajouter une équipe</h3>
        <input placeholder="Nom (ex: Arsenal)" [(ngModel)]="newTeam.name" />
        <input placeholder="Ville" [(ngModel)]="newTeam.city" />
        <button (click)="addTeam()">Ajouter</button>
        <p class="muted">Le logo et le stade sont récupérés automatiquement via TheSportsDB.</p>
      </div>
      <div class="card">
        <h3>Équipes</h3>
        @for (t of teams(); track t.id) {
          <div class="row">
            <span>
              @if (t.logoUrl) { <img class="logo" [src]="t.logoUrl" alt="" /> }
              <strong>{{ t.name }}</strong> <span class="muted">{{ t.city }} {{ t.stadium ? '· ' + t.stadium : '' }}</span>
            </span>
            <button class="danger" (click)="removeTeam(t)">Supprimer</button>
          </div>
        } @empty {
          <p class="muted">Aucune équipe.</p>
        }
      </div>
    }
  `,
})
export class TournamentDetailComponent implements OnInit {
  private api = inject(ApiService);
  private route = inject(ActivatedRoute);

  id = 0;
  tab = signal<Tab>('standings');
  tournament = signal<Tournament | null>(null);
  standings = signal<Standing[]>([]);
  matches = signal<Match[]>([]);
  teams = signal<Team[]>([]);
  error = signal('');

  newTeam = { name: '', city: '' };
  newMatch: { homeId: number | null; awayId: number | null; date: string } = {
    homeId: null,
    awayId: null,
    date: '',
  };

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.getTournament(this.id).subscribe((t) => this.tournament.set(t));
    this.loadAll();
  }

  loadAll(): void {
    this.api.getStandings(this.id).subscribe((s) => this.standings.set(s));
    this.api.getMatches(this.id).subscribe((m) => this.matches.set(m));
    this.api.getTeams(this.id).subscribe((t) => this.teams.set(t));
  }

  addTeam(): void {
    if (!this.newTeam.name.trim()) {
      this.error.set("Le nom de l'équipe est obligatoire.");
      return;
    }
    this.error.set('');
    this.api
      .addTeam({ name: this.newTeam.name, city: this.newTeam.city, tournament: { id: this.id } })
      .subscribe(() => {
        this.newTeam = { name: '', city: '' };
        this.loadAll();
      });
  }

  removeTeam(t: Team): void {
    if (t.id && confirm(`Supprimer ${t.name} et ses matchs ?`)) {
      this.api.deleteTeam(t.id).subscribe(() => this.loadAll());
    }
  }

  addMatch(): void {
    const { homeId, awayId, date } = this.newMatch;
    if (homeId === null || awayId === null || !date) {
      this.error.set('Choisissez deux équipes et une date.');
      return;
    }
    if (homeId === awayId) {
      this.error.set('Les deux équipes doivent être différentes.');
      return;
    }
    this.error.set('');
    this.api
      .addMatch({
        matchDate: date,
        homeGoals: null,
        awayGoals: null,
        played: false,
        tournament: { id: this.id },
        homeTeam: { id: homeId },
        awayTeam: { id: awayId },
      })
      .subscribe(() => {
        this.newMatch = { homeId: null, awayId: null, date: '' };
        this.loadAll();
      });
  }

  saveResult(m: Match): void {
    if (!m.id) return;
    this.api.setResult(m.id, m.homeGoals ?? 0, m.awayGoals ?? 0).subscribe(() => this.loadAll());
  }

  removeMatch(m: Match): void {
    if (m.id && confirm('Supprimer ce match ?')) {
      this.api.deleteMatch(m.id).subscribe(() => this.loadAll());
    }
  }
}
