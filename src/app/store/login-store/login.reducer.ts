import { createReducer, on } from '@ngrx/store';
import { togglePasswordVisibility, setPasswordVisibility } from './login.actions';

export interface LoginState {
  isPasswordVisible: boolean;
}

export const initialState: LoginState = {
  isPasswordVisible: false,
};

export const loginReducer = createReducer(
  initialState,
  on(togglePasswordVisibility, (state) => ({ ...state, isPasswordVisible: !state.isPasswordVisible })),
  on(setPasswordVisibility, (state, { visible }) => ({ ...state, isPasswordVisible: visible }))
);
