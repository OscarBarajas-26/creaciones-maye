import { Injectable, inject } from '@angular/core';
import { QuoteRequest } from '../../shared/models/quote.model';
import { SupabaseService } from '../supabase/supabase.service';

@Injectable({ providedIn: 'root' })
export class QuoteService {
  private readonly supabase = inject(SupabaseService);

  async create(request: QuoteRequest): Promise<{ referenceCode: string }> {
    const client = this.supabase.client;
    if (!client) throw new Error('Supabase no está configurado para este entorno.');
    const { data, error } = await client.rpc('create_quote_request', { payload: {
      customer_name: request.customerName, customer_phone: request.customerPhone, customer_email: request.customerEmail,
      city: request.city, desired_delivery_date: request.desiredDeliveryDate, notes: request.notes, consent: request.consent,
      items: request.items.map((item) => ({ product_name: item.product.name, quantity: item.quantity, personalization: item.personalization, size: item.size, color: item.color }))
    } });
    if (error) throw new Error(error.message);
    return { referenceCode: data.reference_code as string };
  }
}
