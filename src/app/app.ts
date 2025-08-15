// src/app/app.component.ts
import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true, // 👈 necesario para que 'imports' funcione
  imports: [RouterOutlet, RouterLink, RouterLinkActive], // 👈 trae las directivas del router
  templateUrl: './app.html', // 👈 usa el nombre real del html
  styleUrls: ['./app.scss']  // 👈 usa styleUrls (plural) y nombre real del scss
})
export class AppComponent {
  title = signal('dynamic-components');
}
