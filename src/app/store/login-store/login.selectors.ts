import { createFeatureSelector, createSelector } from '@ngrx/store';
import { LoginState } from './login.reducer';

export const selectLoginState = createFeatureSelector<LoginState>('login');
export const selectPasswordVisible = createSelector(selectLoginState, (state) => state.isPasswordVisible);
