import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-lesson-page',
  standalone: true,
  template: `
    <article>
      <h2>Lesson: {{ lessonId }}</h2>
      <p>This page will render rich-text lesson content and a YouTube embed.</p>
      <p>Next milestone: wire this view to backend content + AI chatbot endpoint.</p>
    </article>
  `
})
export class LessonPageComponent {
  private route = inject(ActivatedRoute);
  lessonId = this.route.snapshot.params['lessonId'];
}
