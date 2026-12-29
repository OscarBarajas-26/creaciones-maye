import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SupabaseService } from '../../../core/supabase/supabase.service';

interface RecentQuote {
  reference_code: string;
  customer_name: string;
  city: string;
  status: string;
  created_at: string;
}

@Component({
  selector: 'app-admin-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  private readonly supabase = inject(SupabaseService);
  readonly productCount = signal<number | null>(null);
  readonly publishedCount = signal<number | null>(null);
  readonly quoteCount = signal<number | null>(null);
  readonly pendingCount = signal<number | null>(null);
  readonly recentQuotes = signal<readonly RecentQuote[]>([]);
  readonly recentQuotesFailed = signal(false);
  readonly loading = signal(true);
  readonly errorMessage = signal('');

  constructor() {
    void this.loadOverview();
  }

  private async loadOverview(): Promise<void> {
    const client = this.supabase.client;
    if (!client) {
      this.errorMessage.set('No se pudo conectar con la base de datos. Revisa la configuración de Supabase.');
      this.loading.set(false);
      return;
    }

    const [products, published, quotes, pending, recent] = await Promise.all([
      client.from('products').select('id', { count: 'exact', head: true }),
      client.from('products').select('id', { count: 'exact', head: true }).eq('status', 'published'),
      client.from('quotes').select('id', { count: 'exact', head: true }),
      client.from('quotes').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
      client.from('quotes')
        .select('reference_code,customer_name,city,status,created_at')
        .order('created_at', { ascending: false })
        .limit(5),
    ]);

    this.productCount.set(products.error ? null : products.count ?? 0);
    this.publishedCount.set(published.error ? null : published.count ?? 0);
    this.quoteCount.set(quotes.error ? null : quotes.count ?? 0);
    this.pendingCount.set(pending.error ? null : pending.count ?? 0);
    this.recentQuotes.set(recent.error ? [] : recent.data ?? []);
    this.recentQuotesFailed.set(Boolean(recent.error));

    if ([products, published, quotes, pending, recent].some((result) => result.error)) {
      this.errorMessage.set('Algunos datos no estuvieron disponibles. Vuelve a cargar el panel para intentarlo de nuevo.');
    }
    this.loading.set(false);
  }

  statusLabel(status: string): string {
    const labels: Record<string, string> = {
      pending: 'Pendiente',
      in_review: 'En revisión',
      quoted: 'Cotizada',
      accepted: 'Aceptada',
      rejected: 'Rechazada',
      in_progress: 'En elaboración',
      ready: 'Lista para entregar',
      completed: 'Finalizada',
      cancelled: 'Cancelada',
    };
    return labels[status] ?? 'Estado actualizado';
  }

  dateLabel(value: string): string {
    return new Intl.DateTimeFormat('es-CO', {
      day: 'numeric', month: 'short', timeZone: 'UTC',
    }).format(new Date(value));
  }
}
