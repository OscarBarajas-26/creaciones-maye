import { Component, inject, signal } from '@angular/core';
import { SupabaseService } from '../../../core/supabase/supabase.service';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

interface AdminProduct { slug: string; name: string; description?: string; status: string; availability: string; indicative_price?: number | null; estimated_days?: number | null; }

@Component({ selector: 'app-admin-products', imports: [ReactiveFormsModule], templateUrl: './products.html', styleUrl: './products.scss' })
export class Products {
  private readonly supabase = inject(SupabaseService);
  private readonly formBuilder = inject(NonNullableFormBuilder);
  readonly form = this.formBuilder.group({ name: ['', [Validators.required, Validators.minLength(2)]], slug: ['', [Validators.required]], description: [''], status: ['draft', [Validators.required]], availability: ['on_request', [Validators.required]], indicative_price: [null as number | null], estimated_days: [null as number | null] });
  readonly products = signal<readonly AdminProduct[]>([]);
  loading = true;
  errorMessage = '';
  successMessage = '';
  saving = false;
  editingSlug: string | null = null;

  constructor() { void this.load(); }

  private async load(): Promise<void> {
    const client = this.supabase.client;
    if (!client) { this.loading = false; this.errorMessage = 'Configura Supabase para consultar productos.'; return; }
    const result = await client.from('products').select('slug,name,description,status,availability,indicative_price,estimated_days').order('updated_at', { ascending: false });
    if (result.error) this.errorMessage = result.error.message;
    this.products.set(result.data ?? []);
    this.loading = false;
  }

  async saveProduct(): Promise<void> {
    this.errorMessage = ''; this.successMessage = '';
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const client = this.supabase.client;
    if (!client) { this.errorMessage = 'Configura Supabase para crear productos.'; return; }
    this.saving = true;
    const values = this.form.getRawValue();
    const result = this.editingSlug
      ? await client.from('products').update(values).eq('slug', this.editingSlug)
      : await client.from('products').insert(values);
    if (result.error) this.errorMessage = result.error.message;
    else { this.successMessage = this.editingSlug ? 'Producto actualizado.' : 'Producto creado.'; this.cancelEdit(); await this.load(); }
    this.saving = false;
  }

  editProduct(product: AdminProduct): void {
    this.editingSlug = product.slug;
    this.form.reset({ name: product.name, slug: product.slug, description: product.description ?? '', status: product.status, availability: product.availability, indicative_price: product.indicative_price ?? null, estimated_days: product.estimated_days ?? null });
    this.successMessage = '';
    this.errorMessage = '';
  }

  cancelEdit(): void {
    this.editingSlug = null;
    this.form.reset({ name: '', slug: '', description: '', status: 'draft', availability: 'on_request', indicative_price: null, estimated_days: null });
  }

  async archiveProduct(product: AdminProduct): Promise<void> {
    const client = this.supabase.client;
    if (!client) return;
    const result = await client.from('products').update({ status: 'archived' }).eq('slug', product.slug);
    if (result.error) this.errorMessage = result.error.message;
    else await this.load();
  }
}
