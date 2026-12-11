import { createContext } from 'svelte';

export type Theme = 'light' | 'dark';

export interface ThemeState {
	current: Theme;
	toggle: () => void;
}

export const [getTheme, setTheme] = createContext<ThemeState>();
