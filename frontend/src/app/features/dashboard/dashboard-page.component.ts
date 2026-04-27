import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section>
      <h1>Welcome to LMS MVP</h1>
      <p>Scope: Student/Trainer/Admin, text lessons, YouTube embeds, quizzes, and lesson chatbot.</p>
      <a routerLink="/lessons/intro">Go to sample lesson</a>
    </section>
  `
})
export class DashboardPageComponent {}
