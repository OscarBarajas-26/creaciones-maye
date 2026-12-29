import { AngularAppEngine } from '@angular/ssr';

interface CloudflareEnvironment {
  readonly SUPABASE_URL?: string;
  readonly SUPABASE_PUBLISHABLE_KEY?: string;
  readonly ASSETS: {
    fetch(request: Request): Promise<Response>;
  };
}

const angularApp = new AngularAppEngine();

export async function handleCloudflareRequest(
  request: Request,
  environment: CloudflareEnvironment,
): Promise<Response> {
  const response = await angularApp.handle(request, { env: environment });
  if (response) return response;
  return environment.ASSETS.fetch(request);
}
