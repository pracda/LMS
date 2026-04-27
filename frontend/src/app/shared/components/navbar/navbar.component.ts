import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  template: `
    <header class="nav">
      <a routerLink="/" class="brand">LMS MVP</a>
      <a routerLink="/lessons/intro">Open Lesson</a>
    </header>
  `,
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {}
