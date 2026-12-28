export interface RuntimeConfig {
  readonly supabaseUrl: string;
  readonly supabasePublishableKey: string;
}

interface RuntimeWindow extends Window { __CREACIONES_MAYE_CONFIG__?: RuntimeConfig; }

const defaultConfig: RuntimeConfig = { supabaseUrl: '', supabasePublishableKey: '' };

export function getRuntimeConfig(): RuntimeConfig {
  if (typeof window === 'undefined') return defaultConfig;
  return { ...defaultConfig, ...(window as RuntimeWindow).__CREACIONES_MAYE_CONFIG__ };
}
