import { createReducer, on } from '@ngrx/store';
import { loadProfiles, loadProfilesSuccess, loadProfilesFailure } from './profiles.actions';
import { Profile } from '../../data/interfaces/profile.interface';

export interface ProfilesState {
  profiles: Profile[];
  loading: boolean;
  error: string | null;
}

export const initialState: ProfilesState = {
  profiles: [],
  loading: false,
  error: null
};

export const profilesReducer = createReducer(
  initialState,
  on(loadProfiles, (state) => ({ ...state, loading: true, error: null })),
  on(loadProfilesSuccess, (state, { profiles }) => ({ ...state, profiles, loading: false })),
  on(loadProfilesFailure, (state, { error }) => ({ ...state, error, loading: false }))
);
