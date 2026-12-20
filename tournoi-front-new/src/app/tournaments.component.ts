import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApiService } from './api.service';
import { Tournament, TournamentStatus } from './models';

@Component({
  selector: 'app-tournaments',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <div class="card">
      <h3>Nouveau tournoi</h3>
      @if (error()) { <div class="error">{{ error() }}</div> }
      <input placeholder="Nom du tournoi" [(ngModel)]="form.name" />
      <input placeholder="Saison (ex: 2026-2027)" [(ngModel)]="form.season" />
      <select [(ngModel)]="form.status">
        <option value="PLANNED">Planifié</option>
        <option value="ONGOING">En cours</option>
        <option value="FINISHED">Terminé</option>
      </select>
      <button (click)="add()">Ajouter</button>
    </div>

    <div class="card">
      <h3>Tournois</h3>
      @for (t of tournaments(); track t.id) {
        <div class="row">
          <a [routerLink]="['/tournaments', t.id]"><strong>{{ t.name }}</strong></a>
          <span class="muted">{{ t.season }} · {{ label(t.status) }}</span>
          <button class="danger" (click)="remove(t)">Supprimer</button>
        </div>
      } @empty {
        <p class="muted">Aucun tournoi pour le moment.</p>
      }
    </div>
  `,
})
export class TournamentsComponent implements OnInit {
  private api = inject(ApiService);
  tournaments = signal<Tournament[]>([]);
  error = signal('');
  form: Tournament = { name: '', season: '', status: 'PLANNED' };

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.api.getTournaments().subscribe({
      next: (list) => this.tournaments.set(list),
      error: () => this.error.set("Impossible de joindre le serveur (http://localhost:8080)."),
    });
  }

  add(): void {
    if (!this.form.name.trim()) {
      this.error.set('Le nom du tournoi est obligatoire.');
      return;
    }
    this.error.set('');
    this.api.addTournament(this.form).subscribe(() => {
      this.form = { name: '', season: '', status: 'PLANNED' };
      this.load();
    });
  }

  remove(t: Tournament): void {
    if (t.id && confirm(`Supprimer le tournoi "${t.name}" ?`)) {
      this.api.deleteTournament(t.id).subscribe(() => this.load());
    }
  }

  label(s: TournamentStatus): string {
    return { PLANNED: 'Planifié', ONGOING: 'En cours', FINISHED: 'Terminé' }[s];
  }
}
