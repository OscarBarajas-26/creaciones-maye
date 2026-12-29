import { existsSync, readFileSync } from 'node:fs';
import { parseEnv } from 'node:util';
import { publicConfig } from './runtime-config';

// Never serialize process.env or an entire dotenv file into the rendered page.
const { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } = process.env;
const useFile = SUPABASE_URL === undefined && SUPABASE_PUBLISHABLE_KEY === undefined;
const local = useFile && existsSync('.env.local') ? parseEnv(readFileSync('.env.local', 'utf8')) : {};

export const serverRuntimeConfig = publicConfig(
  SUPABASE_URL ?? local['SUPABASE_URL'],
  SUPABASE_PUBLISHABLE_KEY ?? local['SUPABASE_PUBLISHABLE_KEY'],
);
