import { Component, inject, signal } from '@angular/core';
import { SupabaseService } from '../../../core/supabase/supabase.service';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

interface AdminProduct { slug: string; name: string; status: string; availability: string; }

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

  constructor() { void this.load(); }

  private async load(): Promise<void> {
    const client = this.supabase.client;
    if (!client) { this.loading = false; this.errorMessage = 'Configura Supabase para consultar productos.'; return; }
    const result = await client.from('products').select('slug,name,status,availability').order('updated_at', { ascending: false });
    if (result.error) this.errorMessage = result.error.message;
    this.products.set(result.data ?? []);
    this.loading = false;
  }

  async createProduct(): Promise<void> {
    this.errorMessage = ''; this.successMessage = '';
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const client = this.supabase.client;
    if (!client) { this.errorMessage = 'Configura Supabase para crear productos.'; return; }
    this.saving = true;
    const result = await client.from('products').insert(this.form.getRawValue());
    if (result.error) this.errorMessage = result.error.message;
    else { this.successMessage = 'Producto creado.'; this.form.reset({ name: '', slug: '', description: '', status: 'draft', availability: 'on_request', indicative_price: null, estimated_days: null }); await this.load(); }
    this.saving = false;
  }

  async archiveProduct(product: AdminProduct): Promise<void> {
    const client = this.supabase.client;
    if (!client) return;
    const result = await client.from('products').update({ status: 'archived' }).eq('slug', product.slug);
    if (result.error) this.errorMessage = result.error.message;
    else await this.load();
  }
}
