import { createAction, props } from '@ngrx/store';

export const togglePasswordVisibility = createAction('[Login] Toggle Password Visibility');
export const setPasswordVisibility = createAction('[Login] Set Password Visibility', props<{ visible: boolean }>());
