import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SupabaseService } from '../../../core/supabase/supabase.service';

interface AdminCategory { slug: string; name: string; description: string | null; status: string; }

@Component({ selector: 'app-admin-categories', imports: [ReactiveFormsModule], templateUrl: './categories.html', styleUrl: './categories.scss' })
export class Categories {
  private readonly supabase = inject(SupabaseService);
  private readonly formBuilder = inject(NonNullableFormBuilder);
  readonly form = this.formBuilder.group({ name: ['', [Validators.required, Validators.minLength(2)]], slug: ['', [Validators.required]], description: [''], status: ['draft', [Validators.required]] });
  readonly categories = signal<readonly AdminCategory[]>([]);
  loading = true; saving = false; errorMessage = ''; successMessage = '';

  constructor() { void this.load(); }
  private async load(): Promise<void> { const client = this.supabase.client; if (!client) { this.loading = false; this.errorMessage = 'Configura Supabase para consultar categorías.'; return; } const result = await client.from('categories').select('slug,name,description,status').order('name'); if (result.error) this.errorMessage = result.error.message; this.categories.set(result.data ?? []); this.loading = false; }
  async createCategory(): Promise<void> { this.errorMessage = ''; this.successMessage = ''; if (this.form.invalid) { this.form.markAllAsTouched(); return; } const client = this.supabase.client; if (!client) { this.errorMessage = 'Configura Supabase para crear categorías.'; return; } this.saving = true; const result = await client.from('categories').insert(this.form.getRawValue()); if (result.error) this.errorMessage = result.error.message; else { this.successMessage = 'Categoría creada.'; this.form.reset({ name: '', slug: '', description: '', status: 'draft' }); await this.load(); } this.saving = false; }
}
