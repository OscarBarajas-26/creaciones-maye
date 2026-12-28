import { Component, inject } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';

interface ContentData { eyebrow: string; title: string; paragraphs: readonly string[]; }

@Component({ selector: 'app-content-page', imports: [RouterLink], templateUrl: './content-page.html', styleUrl: './content-page.scss' })
export class ContentPage {
  readonly content = inject(ActivatedRoute).snapshot.data as ContentData;
}
