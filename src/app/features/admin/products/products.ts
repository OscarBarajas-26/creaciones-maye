import { Component, inject, signal } from '@angular/core';
import { SupabaseService } from '../../../core/supabase/supabase.service';

interface AdminProduct { slug: string; name: string; status: string; availability: string; }

@Component({ selector: 'app-admin-products', templateUrl: './products.html', styleUrl: './products.scss' })
export class Products {
  private readonly supabase = inject(SupabaseService);
  readonly products = signal<readonly AdminProduct[]>([]);
  loading = true;
  errorMessage = '';

  constructor() { void this.load(); }

  private async load(): Promise<void> {
    const client = this.supabase.client;
    if (!client) { this.loading = false; this.errorMessage = 'Configura Supabase para consultar productos.'; return; }
    const result = await client.from('products').select('slug,name,status,availability').order('updated_at', { ascending: false });
    if (result.error) this.errorMessage = result.error.message;
    this.products.set(result.data ?? []);
    this.loading = false;
  }
}
