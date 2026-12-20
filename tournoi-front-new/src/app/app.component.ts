import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <header>
      <a routerLink="/">
        <svg class="hero-logo" viewBox="0 0 100 100" aria-hidden="true">
          <defs>
            <path id="star" d="M0,-6 L1.8,-1.8 L6,-1.5 L2.8,1.2 L3.8,5.5 L0,3 L-3.8,5.5 L-2.8,1.2 L-6,-1.5 L-1.8,-1.8Z" />
            <radialGradient id="ball" cx="40%" cy="35%" r="70%">
              <stop offset="0" stop-color="#ffffff" />
              <stop offset="1" stop-color="#c9d6ff" />
            </radialGradient>
          </defs>

          <!-- anneau d'etoiles : apparait en tournant, puis tourne lentement -->
          <g class="ring-in">
            <g class="ring-spin" fill="#ffffff">
              <use href="#star" transform="translate(50 50) rotate(0) translate(0 -42)" />
              <use href="#star" transform="translate(50 50) rotate(45) translate(0 -42)" />
              <use href="#star" transform="translate(50 50) rotate(90) translate(0 -42)" />
              <use href="#star" transform="translate(50 50) rotate(135) translate(0 -42)" />
              <use href="#star" transform="translate(50 50) rotate(180) translate(0 -42)" />
              <use href="#star" transform="translate(50 50) rotate(225) translate(0 -42)" />
              <use href="#star" transform="translate(50 50) rotate(270) translate(0 -42)" />
              <use href="#star" transform="translate(50 50) rotate(315) translate(0 -42)" />
            </g>
          </g>

          <g transform="translate(50 50)">
            <!-- onde de choc quand le ballon arrive -->
            <circle class="wave" r="25" fill="none" stroke="#4cc3ff" stroke-width="2" />
            <!-- ballon : tombe, rebondit, puis tourne doucement -->
            <g class="ball-drop">
              <g class="ball-spin">
                <circle r="25" fill="url(#ball)" stroke="#4cc3ff" stroke-width="1.5" />
                <polygon points="0,-9 8.6,-2.8 5.3,7.3 -5.3,7.3 -8.6,-2.8" fill="#0a1b63" />
                <g stroke="#0a1b63" stroke-width="1.6" stroke-linecap="round">
                  <line x1="0" y1="-9" x2="0" y2="-25" />
                  <line x1="8.6" y1="-2.8" x2="23.8" y2="-7.7" />
                  <line x1="5.3" y1="7.3" x2="14.7" y2="20.2" />
                  <line x1="-5.3" y1="7.3" x2="-14.7" y2="20.2" />
                  <line x1="-8.6" y1="-2.8" x2="-23.8" y2="-7.7" />
                </g>
              </g>
            </g>
          </g>
        </svg>
        <h1 class="hero-title">Gestion de Tournois de Football</h1>
      </a>
      <p class="hero-sub">Classements, matchs et équipes</p>
    </header>
    <main><router-outlet /></main>
  `,
})
export class AppComponent {}