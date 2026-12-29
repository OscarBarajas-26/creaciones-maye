import { serverRuntimeConfig } from './runtime-config.server';

describe('Configuración SSR por entorno', () => {
  it('lee las variables del contexto de una petición Cloudflare', () => {
    const config = serverRuntimeConfig({
      env: {
        SUPABASE_URL: 'https://abcdefghijklmnopqrst.supabase.co',
        SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_worker_test',
      },
    });

    expect(config).toEqual({
      supabaseUrl: 'https://abcdefghijklmnopqrst.supabase.co',
      supabasePublishableKey: 'sb_publishable_worker_test',
    });
  });

  it('no requiere Node ni configuración al recibir una petición sin variables', () => {
    expect(serverRuntimeConfig({ env: {} })).toEqual({
      supabaseUrl: '',
      supabasePublishableKey: '',
    });
  });
});
