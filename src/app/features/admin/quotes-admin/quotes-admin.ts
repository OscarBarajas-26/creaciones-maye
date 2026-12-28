import { Component, inject, signal } from '@angular/core';
import { SupabaseService } from '../../../core/supabase/supabase.service';

interface AdminQuote { reference_code: string; customer_name: string; city: string; status: string; created_at: string; }

@Component({ selector: 'app-admin-quotes', templateUrl: './quotes-admin.html', styleUrl: './quotes-admin.scss' })
export class QuotesAdmin {
  private readonly supabase = inject(SupabaseService);
  readonly quotes = signal<readonly AdminQuote[]>([]);
  loading = true;
  errorMessage = '';

  constructor() { void this.load(); }

  private async load(): Promise<void> {
    const client = this.supabase.client;
    if (!client) { this.loading = false; this.errorMessage = 'Configura Supabase para consultar cotizaciones.'; return; }
    const result = await client.from('quotes').select('reference_code,customer_name,city,status,created_at').order('created_at', { ascending: false });
    if (result.error) this.errorMessage = result.error.message;
    this.quotes.set(result.data ?? []);
    this.loading = false;
  }
}
