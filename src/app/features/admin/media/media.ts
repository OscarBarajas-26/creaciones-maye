import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SupabaseService } from '../../../core/supabase/supabase.service';

interface MediaAsset { id: string; storage_path: string; file_name: string; alt_text: string; mime_type: string; }

@Component({ selector: 'app-admin-media', imports: [ReactiveFormsModule], templateUrl: './media.html', styleUrl: './media.scss' })
export class Media {
  private readonly supabase = inject(SupabaseService);
  private readonly formBuilder = inject(NonNullableFormBuilder);
  readonly form = this.formBuilder.group({ altText: ['', [Validators.required, Validators.maxLength(200)]] });
  readonly assets = signal<readonly MediaAsset[]>([]);
  loading = true; uploading = false; errorMessage = ''; successMessage = '';

  constructor() { void this.load(); }

  private async load(): Promise<void> {
    const client = this.supabase.client;
    if (!client) { this.loading = false; this.errorMessage = 'Configura Supabase para consultar multimedia.'; return; }
    const result = await client.from('media_assets').select('id,storage_path,file_name,alt_text,mime_type').eq('storage_bucket', 'site-assets').order('created_at', { ascending: false });
    if (result.error) this.errorMessage = result.error.message;
    this.assets.set(result.data ?? []); this.loading = false;
  }

  async upload(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file || this.form.invalid) { this.form.markAllAsTouched(); return; }
    if (!file.type.startsWith('image/') || file.size > 5 * 1024 * 1024) { this.errorMessage = 'Selecciona una imagen de máximo 5 MB.'; return; }
    const client = this.supabase.client;
    if (!client) { this.errorMessage = 'Configura Supabase para subir multimedia.'; return; }
    this.uploading = true; this.errorMessage = ''; this.successMessage = '';
    const path = `${crypto.randomUUID()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '-')}`;
    const upload = await client.storage.from('site-assets').upload(path, file, { contentType: file.type, upsert: false });
    if (upload.error) { this.errorMessage = upload.error.message; this.uploading = false; return; }
    const insert = await client.from('media_assets').insert({ storage_bucket: 'site-assets', storage_path: path, file_name: file.name, mime_type: file.type, file_size: file.size, alt_text: this.form.controls.altText.value });
    if (insert.error) this.errorMessage = insert.error.message;
    else { this.successMessage = 'Imagen subida.'; this.form.reset({ altText: '' }); await this.load(); }
    this.uploading = false;
  }

  publicUrl(path: string): string {
    return this.supabase.client?.storage.from('site-assets').getPublicUrl(path).data.publicUrl ?? '';
  }
}
