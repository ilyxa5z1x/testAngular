import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { ProfilesEffects } from './store/profile-store/profiles.effects';
import { profilesReducer } from './store/profile-store/profiles.reducer';
import { loginReducer } from './store/login-store/login.reducer';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(),
    provideStore({ 
      profiles: profilesReducer,
      login: loginReducer,
    }),
    provideEffects([ProfilesEffects]),
  ],
};
