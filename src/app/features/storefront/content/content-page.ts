import { Component, inject, signal } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { PageService, PublicPageContent } from '../../../core/services/page.service';
import { SeoService } from '../../../core/services/seo.service';

@Component({ selector: 'app-content-page', imports: [RouterLink], templateUrl: './content-page.html', styleUrl: './content-page.scss' })
export class ContentPage {
  private readonly route = inject(ActivatedRoute);
  private readonly pages = inject(PageService);
  private readonly seo = inject(SeoService);
  readonly content = signal(this.route.snapshot.data as PublicPageContent & { slug: string });

  constructor() {
    const fallback = this.content();
    this.seo.update(fallback.title, fallback.paragraphs[0] ?? 'Creaciones Maye, creaciones hechas a mano.', `/${fallback.slug}`);
    void this.pages.loadPublishedPage(fallback.slug, fallback).then((page) => this.content.set({ ...page, slug: fallback.slug }));
  }
}
