import { Injectable, inject, signal } from '@angular/core';
import { User } from '@supabase/supabase-js';
import { SupabaseService } from '../supabase/supabase.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly supabase = inject(SupabaseService);
  readonly user = signal<User | null>(null);
  readonly loading = signal(true);

  constructor() {
    const client = this.supabase.client;
    if (!client) { this.loading.set(false); return; }
    void client.auth.getSession().then(({ data }) => {
      this.user.set(data.session?.user ?? null);
      this.loading.set(false);
    });
    client.auth.onAuthStateChange((_event, session) => this.user.set(session?.user ?? null));
  }

  async signIn(email: string, password: string): Promise<void> {
    const client = this.supabase.client;
    if (!client) throw new Error('Supabase no está configurado para este entorno.');
    const { error } = await client.auth.signInWithPassword({ email, password });
    if (error) throw new Error(error.message);
  }

  async signOut(): Promise<void> {
    const client = this.supabase.client;
    if (client) await client.auth.signOut();
    this.user.set(null);
  }

  async hasSession(): Promise<boolean> {
    if (this.user()) return true;
    const client = this.supabase.client;
    if (!client) return false;
    const { data } = await client.auth.getSession();
    this.user.set(data.session?.user ?? null);
    return Boolean(data.session);
  }
}
