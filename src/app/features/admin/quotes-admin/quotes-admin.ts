import { Component, inject, signal } from '@angular/core';
import { SupabaseService } from '../../../core/supabase/supabase.service';

interface AdminQuote { reference_code: string; customer_name: string; city: string; status: string; created_at: string; }
const quoteStatuses = ['pending', 'in_review', 'quoted', 'accepted', 'rejected', 'in_progress', 'ready', 'completed', 'cancelled'] as const;

@Component({ selector: 'app-admin-quotes', templateUrl: './quotes-admin.html', styleUrl: './quotes-admin.scss' })
export class QuotesAdmin {
  private readonly supabase = inject(SupabaseService);
  readonly quotes = signal<readonly AdminQuote[]>([]);
  loading = true;
  errorMessage = '';
  readonly quoteStatuses = quoteStatuses;

  constructor() { void this.load(); }

  private async load(): Promise<void> {
    const client = this.supabase.client;
    if (!client) { this.loading = false; this.errorMessage = 'Configura Supabase para consultar cotizaciones.'; return; }
    const result = await client.from('quotes').select('reference_code,customer_name,city,status,created_at').order('created_at', { ascending: false });
    if (result.error) this.errorMessage = result.error.message;
    this.quotes.set(result.data ?? []);
    this.loading = false;
  }

  async updateStatus(quote: AdminQuote, event: Event): Promise<void> {
    const client = this.supabase.client;
    const status = (event.target as HTMLSelectElement).value;
    if (!client || !quoteStatuses.includes(status as typeof quoteStatuses[number])) return;
    const result = await client.from('quotes').update({ status }).eq('reference_code', quote.reference_code);
    if (result.error) this.errorMessage = result.error.message;
    else await this.load();
  }
}
