import { createAction, props } from '@ngrx/store';
import { Profile } from '../../data/interfaces/profile.interface';

export const loadProfiles = createAction('[Profiles] Load Profiles');
export const loadProfilesSuccess = createAction(
  '[Profiles] Load Profiles Success',
  props<{ profiles: Profile[] }>()
);
export const loadProfilesFailure = createAction(
  '[Profiles] Load Profiles Failure',
  props<{ error: string }>()
);
