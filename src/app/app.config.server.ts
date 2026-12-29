import {
  ApplicationConfig, inject, mergeApplicationConfig, provideAppInitializer, REQUEST_CONTEXT, TransferState
} from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';
import { runtimeConfigKey } from './core/config/runtime-config';
import { serverRuntimeConfig } from './core/config/runtime-config.server';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(withRoutes(serverRoutes)),
    provideAppInitializer(() => {
      inject(TransferState).set(runtimeConfigKey, serverRuntimeConfig(inject(REQUEST_CONTEXT, { optional: true })));
    })
  ]
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
