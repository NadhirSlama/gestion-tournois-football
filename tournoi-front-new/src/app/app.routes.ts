import { Routes } from '@angular/router';
import { TournamentsComponent } from './tournaments.component';
import { TournamentDetailComponent } from './tournament-detail.component';

export const routes: Routes = [
  { path: '', component: TournamentsComponent },
  { path: 'tournaments/:id', component: TournamentDetailComponent },
  { path: '**', redirectTo: '' },
];
