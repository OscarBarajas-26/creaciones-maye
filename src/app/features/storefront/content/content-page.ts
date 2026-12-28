import { Component, inject, signal } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { PageService, PublicPageContent } from '../../../core/services/page.service';

@Component({ selector: 'app-content-page', imports: [RouterLink], templateUrl: './content-page.html', styleUrl: './content-page.scss' })
export class ContentPage {
  private readonly route = inject(ActivatedRoute);
  private readonly pages = inject(PageService);
  readonly content = signal(this.route.snapshot.data as PublicPageContent & { slug: string });

  constructor() {
    const fallback = this.content();
    void this.pages.loadPublishedPage(fallback.slug, fallback).then((page) => this.content.set({ ...page, slug: fallback.slug }));
  }
}
