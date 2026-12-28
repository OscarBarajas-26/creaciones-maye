import { Injectable, inject, signal } from '@angular/core';
import { User } from '@supabase/supabase-js';
import { SupabaseService } from '../supabase/supabase.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly supabase = inject(SupabaseService);
  readonly user = signal<User | null>(null);
  readonly authorized = signal(false);
  readonly loading = signal(true);

  constructor() {
    const client = this.supabase.client;
    if (!client) { this.loading.set(false); return; }
    void client.auth.getSession().then(({ data }) => {
      this.user.set(data.session?.user ?? null);
      void this.loadAuthorization(data.session?.user?.id);
      this.loading.set(false);
    });
    client.auth.onAuthStateChange((_event, session) => {
      this.user.set(session?.user ?? null);
      void this.loadAuthorization(session?.user?.id);
    });
  }

  async signIn(email: string, password: string): Promise<void> {
    const client = this.supabase.client;
    if (!client) throw new Error('Supabase no está configurado para este entorno.');
    const { error } = await client.auth.signInWithPassword({ email, password });
    if (error) throw new Error(error.message);
    await this.loadAuthorization(this.user()?.id);
  }

  async signOut(): Promise<void> {
    const client = this.supabase.client;
    if (client) await client.auth.signOut();
    this.user.set(null);
    this.authorized.set(false);
  }

  async hasSession(): Promise<boolean> {
    if (this.user()) return true;
    const client = this.supabase.client;
    if (!client) return false;
    const { data } = await client.auth.getSession();
    this.user.set(data.session?.user ?? null);
    await this.loadAuthorization(data.session?.user?.id);
    return Boolean(data.session) && this.authorized();
  }

  private async loadAuthorization(userId: string | undefined): Promise<void> {
    if (!userId || !this.supabase.client) { this.authorized.set(false); return; }
    const { data } = await this.supabase.client.from('profiles').select('role').eq('id', userId).maybeSingle();
    this.authorized.set(data?.role === 'owner' || data?.role === 'admin');
  }
}
