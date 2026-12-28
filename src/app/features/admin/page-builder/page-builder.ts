import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SupabaseService } from '../../../core/supabase/supabase.service';

type SectionType = 'hero' | 'text' | 'quote_cta';
interface PageRecord { id: string; slug: string; title: string; status: string; }
interface SectionRecord { id: string; section_type: SectionType; position: number; is_enabled: boolean; content: { heading?: string; description?: string; button_label?: string; button_href?: string }; }

@Component({ selector: 'app-page-builder', imports: [ReactiveFormsModule], templateUrl: './page-builder.html', styleUrl: './page-builder.scss' })
export class PageBuilder {
  private readonly supabase = inject(SupabaseService);
  private readonly formBuilder = inject(NonNullableFormBuilder);
  readonly pageForm = this.formBuilder.group({ slug: ['', [Validators.required, Validators.pattern(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)]], title: ['', [Validators.required, Validators.maxLength(120)]], status: ['draft', Validators.required] });
  readonly sectionForm = this.formBuilder.group({ section_type: ['hero' as SectionType, Validators.required], heading: ['', [Validators.required, Validators.maxLength(160)]], description: ['', Validators.maxLength(500)], button_label: [''], button_href: ['/cotizacion'] });
  readonly pages = signal<readonly PageRecord[]>([]);
  readonly sections = signal<readonly SectionRecord[]>([]);
  selectedPageId: string | null = null;
  loading = true; saving = false; errorMessage = ''; successMessage = '';

  constructor() { void this.loadPages(); }

  private async loadPages(): Promise<void> {
    const client = this.supabase.client;
    if (!client) { this.loading = false; this.errorMessage = 'Configura Supabase para administrar páginas.'; return; }
    const result = await client.from('pages').select('id,slug,title,status').order('updated_at', { ascending: false });
    if (result.error) this.errorMessage = result.error.message;
    this.pages.set((result.data ?? []) as PageRecord[]);
    this.loading = false;
  }

  async selectPage(page: PageRecord): Promise<void> {
    const client = this.supabase.client;
    if (!client) return;
    this.selectedPageId = page.id;
    this.pageForm.reset({ slug: page.slug, title: page.title, status: page.status });
    const result = await client.from('page_sections').select('id,section_type,position,is_enabled,content').eq('page_id', page.id).order('position');
    if (result.error) this.errorMessage = result.error.message;
    this.sections.set((result.data ?? []) as SectionRecord[]);
  }

  newPage(): void {
    this.selectedPageId = null;
    this.sections.set([]);
    this.pageForm.reset({ slug: '', title: '', status: 'draft' });
  }

  async savePage(): Promise<void> {
    this.errorMessage = ''; this.successMessage = '';
    if (this.pageForm.invalid) { this.pageForm.markAllAsTouched(); return; }
    const client = this.supabase.client;
    if (!client) { this.errorMessage = 'Configura Supabase para guardar páginas.'; return; }
    this.saving = true;
    const values = this.pageForm.getRawValue();
    const result = this.selectedPageId
      ? await client.from('pages').update(values).eq('id', this.selectedPageId).select('id,slug,title,status').single()
      : await client.from('pages').insert(values).select('id,slug,title,status').single();
    if (result.error || !result.data) this.errorMessage = result.error?.message ?? 'No pudimos guardar la página.';
    else { this.selectedPageId = result.data.id; this.successMessage = 'Página guardada.'; await this.loadPages(); }
    this.saving = false;
  }

  async addSection(): Promise<void> {
    this.errorMessage = ''; this.successMessage = '';
    if (!this.selectedPageId) { this.errorMessage = 'Guarda la página antes de agregar bloques.'; return; }
    if (this.sectionForm.invalid) { this.sectionForm.markAllAsTouched(); return; }
    const client = this.supabase.client;
    if (!client) return;
    const values = this.sectionForm.getRawValue();
    const result = await client.from('page_sections').insert({ page_id: this.selectedPageId, section_type: values.section_type, position: this.sections().length, is_enabled: true, content: { heading: values.heading, description: values.description, button_label: values.button_label, button_href: values.button_href } }).select('id,section_type,position,is_enabled,content').single();
    if (result.error) this.errorMessage = result.error.message;
    else { this.sections.update((items) => [...items, result.data as SectionRecord]); this.sectionForm.reset({ section_type: 'hero', heading: '', description: '', button_label: '', button_href: '/cotizacion' }); this.successMessage = 'Bloque agregado.'; }
  }

  async toggleSection(section: SectionRecord): Promise<void> {
    const client = this.supabase.client;
    if (!client) return;
    const result = await client.from('page_sections').update({ is_enabled: !section.is_enabled }).eq('id', section.id);
    if (result.error) this.errorMessage = result.error.message;
    else this.sections.update((items) => items.map((item) => item.id === section.id ? { ...item, is_enabled: !item.is_enabled } : item));
  }
}
