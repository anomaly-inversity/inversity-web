<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import ThemeProvider from '#lib/context/theme/theme-provider.svelte';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="flex min-h-screen flex-col antialiased">
	<ThemeProvider>
		{@render children()}
	</ThemeProvider>
</div>
