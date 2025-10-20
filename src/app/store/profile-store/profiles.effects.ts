import { Injectable, inject } from '@angular/core';
import { Actions, ofType, createEffect } from '@ngrx/effects';
import { ProfileService } from '../../data/services/profile.service';
import { loadProfiles, loadProfilesSuccess, loadProfilesFailure } from './profiles.actions';
import { switchMap, map, catchError } from 'rxjs/operators';
import { of } from 'rxjs';

@Injectable() // нужен, чтобы Angular мог создать этот класс автоматически, позволяет использовать inject()
export class ProfilesEffects {
  private actions$ = inject(Actions);
  private profileService = inject(ProfileService);

  loadProfiles$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadProfiles),
      switchMap(() =>
        this.profileService.getTestAccounts().pipe(
          map(profiles => loadProfilesSuccess({ profiles })),
          catchError(error => of(loadProfilesFailure({ error: error.message })))
        )
      )
    )
  );
}
