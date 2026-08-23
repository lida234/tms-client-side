import {
  ApplicationConfig,
  provideZonelessChangeDetection,
} from "@angular/core";
import { provideHttpClient,  withInterceptors, withXsrfConfiguration} from "@angular/common/http";
import {
  provideRouter,
  withComponentInputBinding,
} from "@angular/router";

import { routes } from "./app.routes";
import { credentialsInterceptor } from "./interceptors/credentials.interceptor";

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(),
    provideHttpClient(
      withInterceptors([credentialsInterceptor]),
      withXsrfConfiguration({
        cookieName: 'XSRF-TOKEN',
        headerName: 'X-XSRF-TOKEN'
      })
    )
  ],
  
};



