import { isPlatformBrowser } from '@angular/common';
import { Injectable, inject, PLATFORM_ID, signal } from '@angular/core';
import { SupabaseService } from '../supabase/supabase.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly client = this.browser ? inject(SupabaseService).client : null;
  private readonly adminId = signal<string | null>(null);
  readonly authorizedUser = this.adminId.asReadonly();

  constructor() {
    this.client?.auth.onAuthStateChange((_event, session) => {
      if (session?.user.id !== this.adminId()) this.adminId.set(null);
    });
  }

  async hasSession(): Promise<boolean> {
    if (!this.client) return false;
    const { data, error } = await this.client.auth.getSession();
    const id = data.session?.user.id;
    if (error || !id) {
      this.adminId.set(null);
      return false;
    }
    // The request is authenticated by Supabase and profiles are protected by RLS.
    const profile = await this.client.from('profiles').select('role').eq('id', id).maybeSingle();
    const allowed = !profile.error && ['owner', 'admin'].includes(profile.data?.role);
    this.adminId.set(allowed ? id : null);
    return allowed;
  }

  async signIn(email: string, password: string): Promise<void> {
    if (!this.client) throw new Error('Supabase no está configurado para este entorno.');
    const { error } = await this.client.auth.signInWithPassword({ email: email.trim(), password });
    if (error) throw new Error('No pudimos iniciar sesión. Revisa el correo y la contraseña.');
    await this.requireAdmin();
  }

  async openPasswordSession(fragment: string): Promise<string> {
    if (!fragment && await this.hasSession()) {
      const id = this.authorizedUser();
      if (id) return id;
    }
    const params = new URLSearchParams(fragment);
    const access = params.get('access_token');
    const refresh = params.get('refresh_token');
    const invalid = 'El enlace no es válido o ya venció. Solicita otro desde el inicio de sesión.';
    if (!this.client || !access || !refresh || !['invite', 'recovery'].includes(params.get('type') ?? '')) {
      throw new Error(invalid);
    }
    const { data, error } = await this.client.auth.setSession({
      access_token: access, refresh_token: refresh,
    });
    if (error || !data.user) throw new Error(invalid);
    await this.requireAdmin();
    return data.user.id;
  }

  async requestPasswordLink(email: string, origin: string): Promise<void> {
    if (!this.client) throw new Error('Supabase no está configurado para este entorno.');
    const { error } = await this.client.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: new URL('/admin/cambiar-contrasena', origin).href,
    });
    if (error) throw new Error('No pudimos solicitar el enlace. Espera unos minutos e inténtalo de nuevo.');
  }

  async setPassword(userId: string, password: string): Promise<void> {
    if (!this.client || !(await this.hasSession()) || this.adminId() !== userId) {
      throw new Error('La sesión de activación venció. Solicita un nuevo enlace.');
    }
    const { error } = await this.client.auth.updateUser({ password });
    if (error) throw new Error('No se pudo guardar la contraseña. Prueba con una contraseña diferente.');
  }

  async signOut(): Promise<void> {
    const result = await this.client?.auth.signOut({ scope: 'local' });
    this.adminId.set(null);
    if (result?.error) throw new Error('No pudimos cerrar la sesión. Intenta nuevamente.');
  }

  private async requireAdmin(): Promise<void> {
    if (!(await this.hasSession())) {
      await this.signOut();
      throw new Error('Esta cuenta no tiene permisos para administrar el sitio.');
    }
  }
}
