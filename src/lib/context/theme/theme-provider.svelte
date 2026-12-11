<script lang="ts">
	import { type Snippet } from 'svelte';
	import { setTheme, type Theme, type ThemeState } from './theme-context';

	let { children }: { children: Snippet } = $props();
	const themeKey = 'theme';

	function getSavedTheme() {
		const savedTheme = localStorage.getItem(themeKey) || 'light';
		return ['light', 'dark'].includes(savedTheme) ? (savedTheme as Theme) : 'light';
	}

	function applyTheme() {
		document.documentElement.classList.toggle('dark', theme.current == 'dark');
	}

	let theme = $state<ThemeState>({
		current: typeof window != 'undefined' ? getSavedTheme() : ('' as Theme),
		toggle: () => {
			theme.current = theme.current == 'light' ? 'dark' : 'light';
		}
	});

	setTheme(theme);

	$effect(() => {
		if (localStorage.getItem(themeKey) != theme.current) {
			localStorage.setItem(themeKey, theme.current);
			applyTheme();
		}
	});
</script>

{@render children()}
