import { Routes } from '@angular/router';
import { DashboardPageComponent } from './features/dashboard/dashboard-page.component';
import { LessonPageComponent } from './features/lessons/lesson-page.component';

export const routes: Routes = [
  { path: '', component: DashboardPageComponent },
  { path: 'lessons/:lessonId', component: LessonPageComponent }
];
