import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SupabaseService } from '../../../core/supabase/supabase.service';

@Component({ selector: 'app-admin-settings', imports: [ReactiveFormsModule], templateUrl: './settings.html', styleUrl: './settings.scss' })
export class Settings {
  private readonly supabase = inject(SupabaseService);
  private readonly formBuilder = inject(NonNullableFormBuilder);
  readonly form = this.formBuilder.group({ commercial_name: ['Creaciones Maye', [Validators.required, Validators.maxLength(100)]], tagline: [''], contact_email: ['', [Validators.email]], whatsapp: [''], city: [''] });
  readonly themeForm = this.formBuilder.group({ primary: ['#9c71d1', [Validators.pattern(/^#[0-9a-f]{6}$/i)]], primary_dark: ['#69439a', [Validators.pattern(/^#[0-9a-f]{6}$/i)]], accent: ['#e9ddf7', [Validators.pattern(/^#[0-9a-f]{6}$/i)]], background: ['#faf7f2', [Validators.pattern(/^#[0-9a-f]{6}$/i)]] });
  loading = true; saving = false; errorMessage = ''; successMessage = '';

  constructor() { void this.load(); }

  private async load(): Promise<void> {
    const client = this.supabase.client;
    if (!client) { this.loading = false; return; }
    const settings = await client.from('site_settings').select('commercial_name,tagline,contact_email,whatsapp,city').limit(1).maybeSingle();
    if (settings.data) this.form.patchValue(settings.data);
    const theme = await client.from('theme_settings').select('colors').eq('status', 'published').limit(1).maybeSingle();
    if (theme.data?.colors) this.themeForm.patchValue(theme.data.colors as Partial<{ primary: string; primary_dark: string; accent: string; background: string }>);
    this.loading = false;
  }

  async save(): Promise<void> {
    this.errorMessage = ''; this.successMessage = '';
    if (this.form.invalid || this.themeForm.invalid) { this.form.markAllAsTouched(); this.themeForm.markAllAsTouched(); return; }
    const client = this.supabase.client;
    if (!client) { this.errorMessage = 'Configura Supabase para guardar la identidad.'; return; }
    this.saving = true;
    const current = await client.from('site_settings').select('id').limit(1).maybeSingle();
    const settings = current.data
      ? await client.from('site_settings').update(this.form.getRawValue()).eq('id', current.data.id)
      : await client.from('site_settings').insert(this.form.getRawValue());
    const theme = await client.from('theme_settings').insert({ status: 'draft', colors: this.themeForm.getRawValue() });
    if (settings.error || theme.error) this.errorMessage = settings.error?.message ?? theme.error?.message ?? 'No pudimos guardar la configuración.';
    else this.successMessage = 'Cambios guardados como borrador.';
    this.saving = false;
  }
}
