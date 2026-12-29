import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

const canonicalOrigin = 'https://creacionesmaye.baramado.com.co';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly document = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);

  update(title: string, description: string, path: string, noIndex = false): void {
    this.title.setTitle(`${title} · Creaciones Maye`);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ name: 'robots', content: noIndex ? 'noindex,nofollow' : 'index,follow' });
    const canonicalUrl = new URL(path || '/', canonicalOrigin).href;
    this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
    let canonical = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) { canonical = this.document.createElement('link'); canonical.rel = 'canonical'; this.document.head.appendChild(canonical); }
    canonical.href = canonicalUrl;
  }
}
