import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { getRuntimeConfig } from '../config/runtime-config';

@Injectable({ providedIn: 'root' })
export class SupabaseService {
  private clientInstance: SupabaseClient | null = null;

  get isConfigured(): boolean {
    const config = getRuntimeConfig();
    return Boolean(config.supabaseUrl && config.supabasePublishableKey);
  }

  get client(): SupabaseClient | null {
    if (!this.isConfigured) return null;
    if (!this.clientInstance) {
      const config = getRuntimeConfig();
      this.clientInstance = createClient(config.supabaseUrl, config.supabasePublishableKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
    }
    return this.clientInstance;
  }
}
