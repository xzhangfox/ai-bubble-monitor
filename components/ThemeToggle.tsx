
'use client';
import {useStoredTheme} from '../flux-ui/ThemeContext';
export type {Theme} from '../flux-ui/ThemeContext';
export function useAppTheme(){const {theme,setTheme}=useStoredTheme();return {theme,selectTheme:setTheme};}
