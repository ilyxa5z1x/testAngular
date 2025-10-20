// import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
// import { ProfileService } from '../../data/services/profile.service';
// import { Profile } from '../../data/interfaces/profile.interface';
// import { ProfileCard } from '../../common-ui/profile-card/profile-card';
// import { Observable } from 'rxjs';
// import { AsyncPipe } from '@angular/common';

// @Component({
//   selector: 'app-search-page',
//   imports: [ProfileCard, AsyncPipe],
//   templateUrl: './search-page.html',
//   styleUrl: './search-page.scss',
//   changeDetection: ChangeDetectionStrategy.OnPush,
// })
// export class SearchPage {
//   profileService = inject(ProfileService);

//   profiles$: Observable<Profile[]> = this.profileService.getTestAccounts();

// }



// import { Component, inject, ChangeDetectionStrategy, OnInit, Injectable } from '@angular/core';
// import { ProfileService } from '../../data/services/profile.service';
// import { Profile } from '../../data/interfaces/profile.interface';
// import { ProfileCard } from '../../common-ui/profile-card/profile-card';
// import { Observable } from 'rxjs';
// import { AsyncPipe } from '@angular/common';
// import { Store, createAction, createReducer, on, createFeatureSelector, createSelector, props } from '@ngrx/store';
// import { createEffect, ofType, Actions } from '@ngrx/effects';
// import { catchError, map, switchMap } from 'rxjs/operators';
// import { of } from 'rxjs';

// // --- NgRx Actions ---
// export const loadProfiles = createAction('[Profiles] Load Profiles');
// export const loadProfilesSuccess = createAction(
//   '[Profiles] Load Profiles Success', 
//   props<{ profiles: Profile[] }>()
// );
// export const loadProfilesFailure = createAction(
//   '[Profiles] Load Profiles Failure', 
//   props<{ error: string }>()
// );

// // --- NgRx State ---
// export interface ProfilesState {
//   profiles: Profile[];
//   loading: boolean;
//   error: string | null;
// }

// export const initialState: ProfilesState = {
//   profiles: [],
//   loading: false,
//   error: null
// };

// // --- NgRx Reducer ---
// export const profilesReducer = createReducer(
//   initialState,
//   on(loadProfiles, (state) => ({ ...state, loading: true, error: null })),
//   on(loadProfilesSuccess, (state, { profiles }) => ({ 
//     ...state, 
//     profiles, 
//     loading: false 
//   })),
//   on(loadProfilesFailure, (state, { error }) => ({ 
//     ...state, 
//     error, 
//     loading: false 
//   }))
// );

// // --- NgRx Selectors ---
// export const selectProfilesState = createFeatureSelector<ProfilesState>('profiles');
// export const selectProfiles = createSelector(
//   selectProfilesState,
//   (state) => state.profiles
// );

// // --- NgRx Effects ---
// @Injectable() // нужен, чтобы Angular мог создать этот класс автоматически, позволяет использовать inject()
// export class ProfilesEffects {
//   private actions$ = inject(Actions);
//   private profileService = inject(ProfileService);

//   loadProfiles$ = createEffect(() => 
//     this.actions$.pipe(
//       ofType(loadProfiles),
//       switchMap(() =>
//         this.profileService.getTestAccounts().pipe(
//           map(profiles => loadProfilesSuccess({ profiles })),
//           catchError(error => of(loadProfilesFailure({ error: error.message })))
//         )
//       )
//     )
//   );
// }

// // --- Компонент ---
// @Component({
//   selector: 'app-search-page',
//   imports: [ProfileCard, AsyncPipe],
//   templateUrl: './search-page.html',
//   styleUrl: './search-page.scss',
//   changeDetection: ChangeDetectionStrategy.OnPush,
// })
// export class SearchPage implements OnInit {
//   private store = inject(Store);

//   profiles$: Observable<Profile[]> = this.store.select(selectProfiles);

//   ngOnInit(): void {
//     this.store.dispatch(loadProfiles());
//   }
// }

import { Component, ChangeDetectionStrategy, OnInit, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { ProfileCard } from '../../common-ui/profile-card/profile-card';
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';
import { Profile } from '../../data/interfaces/profile.interface';
import { loadProfiles } from '../../store/profile-store/profiles.actions';
import { selectProfiles } from '../../store/profile-store/profiles.selectors';

@Component({
  selector: 'app-search-page',
  imports: [ProfileCard, AsyncPipe],
  templateUrl: './search-page.html',
  styleUrl: './search-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchPage implements OnInit {
  private store = inject(Store);
  profiles$: Observable<Profile[]> = this.store.select(selectProfiles);

  ngOnInit(): void {
    this.store.dispatch(loadProfiles());
  }
}


