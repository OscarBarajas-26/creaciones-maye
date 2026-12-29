import { publicConfig } from './runtime-config';

describe('Configuración pública de Supabase', () => {
  it('permite funcionar sin conexión cuando ambos valores están vacíos', () => {
    expect(publicConfig()).toEqual({ supabaseUrl: '', supabasePublishableKey: '' });
  });

  it('normaliza solo la URL del proyecto o del entorno de Docker', () => {
    for (const origin of ['https://abcdefghijklmnopqrst.supabase.co', 'http://127.0.0.1:54321']) {
      expect(publicConfig(origin + '/', 'sb_publishable_test').supabaseUrl).toEqual(origin);
    }
  });

  it('rechaza pares incompletos, direcciones externas y claves no publicables', () => {
    const project = 'https://abcdefghijklmnopqrst.supabase.co';
    expect(() => publicConfig(project, '')).toThrow();
    expect(() => publicConfig('', 'sb_publishable_test')).toThrow();
    expect(() => publicConfig(project, 'not-a-public-key')).toThrow();
    expect(() => publicConfig(project + '.example.org', 'sb_publishable_test')).toThrow();
    expect(() => publicConfig('http://example.org', 'sb_publishable_test')).toThrow();
  });
});
