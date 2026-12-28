import { Injectable, inject } from '@angular/core';
import { SupabaseService } from '../supabase/supabase.service';

export interface PublicPageContent { eyebrow: string; title: string; paragraphs: readonly string[]; }
interface PublicSection { position: number; is_enabled: boolean; content: { heading?: string; description?: string }; }

@Injectable({ providedIn: 'root' })
export class PageService {
  private readonly supabase = inject(SupabaseService);

  async loadPublishedPage(slug: string, fallback: PublicPageContent): Promise<PublicPageContent> {
    const client = this.supabase.client;
    if (!client) return fallback;
    const result = await client.from('pages').select('title,page_sections(position,is_enabled,content)').eq('slug', slug).eq('status', 'published').limit(1).maybeSingle();
    if (result.error || !result.data) return fallback;
    const sections = (result.data.page_sections as unknown as PublicSection[] | undefined ?? []).filter((section) => section.is_enabled).sort((a, b) => a.position - b.position);
    const paragraphs = sections.flatMap((section) => [section.content.heading, section.content.description]).filter((value): value is string => Boolean(value?.trim()));
    return { eyebrow: fallback.eyebrow, title: result.data.title, paragraphs: paragraphs.length ? paragraphs : fallback.paragraphs };
  }
}
