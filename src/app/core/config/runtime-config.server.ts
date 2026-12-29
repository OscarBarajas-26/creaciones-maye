import { publicConfig } from './runtime-config';

interface RuntimeEnvironment {
  readonly SUPABASE_URL?: string;
  readonly SUPABASE_PUBLISHABLE_KEY?: string;
}

interface RuntimeRequestContext {
  readonly env?: RuntimeEnvironment;
}

export function serverRuntimeConfig(context?: unknown) {
  const workerEnvironment = (context as RuntimeRequestContext | undefined)?.env;
  const nodeEnvironment = (globalThis as typeof globalThis & {
    process?: { env?: RuntimeEnvironment };
  }).process?.env;
  const environment = workerEnvironment ?? nodeEnvironment;

  return publicConfig(environment?.SUPABASE_URL, environment?.SUPABASE_PUBLISHABLE_KEY);
}
