import { inject, makeStateKey, TransferState } from '@angular/core';

export interface RuntimeConfig {
  readonly supabaseUrl: string;
  readonly supabasePublishableKey: string;
}

export const runtimeConfigKey = makeStateKey<RuntimeConfig>('maye.public-config');
const emptyConfig: RuntimeConfig = { supabaseUrl: '', supabasePublishableKey: '' };

export function publicConfig(url = '', key = ''): RuntimeConfig {
  if (!url && !key) return emptyConfig;
  const local = /^http:\/\/(?:127\.0\.0\.1|localhost):\d{1,5}\/?$/;
  const cloud = /^https:\/\/[a-z0-9]{20}\.supabase\.co\/?$/;
  if ((!cloud.test(url) && !local.test(url)) || !/^sb_publishable_[a-zA-Z0-9_-]+$/.test(key)) {
    throw new Error('Comprueba la URL y la clave publicable de Supabase.');
  }
  return { supabaseUrl: new URL(url).origin, supabasePublishableKey: key };
}

export function getRuntimeConfig(): RuntimeConfig {
  const state = inject(TransferState);
  if (state.hasKey(runtimeConfigKey)) return state.get(runtimeConfigKey, emptyConfig);
  const fallback = (globalThis as typeof globalThis & {
    __CREACIONES_MAYE_CONFIG__?: RuntimeConfig;
  }).__CREACIONES_MAYE_CONFIG__;
  return publicConfig(fallback?.supabaseUrl, fallback?.supabasePublishableKey);
}
