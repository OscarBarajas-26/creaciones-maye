import { isPlatformBrowser } from '@angular/common';
import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { getRuntimeConfig } from '../config/runtime-config';

@Injectable({ providedIn: 'root' })
export class SupabaseService {
  private readonly config = getRuntimeConfig();
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  private clientInstance: SupabaseClient | null = null;

  get isConfigured(): boolean {
    return Boolean(this.config.supabaseUrl && this.config.supabasePublishableKey);
  }

  get client(): SupabaseClient | null {
    if (!this.isConfigured) return null;
    const { supabaseUrl, supabasePublishableKey } = this.config;
    return this.clientInstance ??= createClient(supabaseUrl, supabasePublishableKey, {
      auth: {
        persistSession: this.browser,
        autoRefreshToken: this.browser,
        detectSessionInUrl: this.browser && location.pathname === '/admin/activar',
      },
    });
  }
}
