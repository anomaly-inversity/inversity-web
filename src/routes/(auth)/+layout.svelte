<script lang="ts">
	import type { LayoutProps } from '../$types';
	import { app } from '#lib/constant/app.ts';
	import Icon from '#lib/components/app/icon.svelte';
	import ThemeSwitcher from '#lib/components/app/theme-switcher.svelte';

	let { children }: LayoutProps = $props();
</script>

<div class="grid min-h-svh lg:grid-cols-2">
	<div class="flex flex-col gap-4 p-6 md:p-10">
		<div class="flex justify-between gap-2">
			<a href="/" class="flex items-center gap-2 font-medium">
				<Icon />
				{app.name}
			</a>
			<ThemeSwitcher />
		</div>
		<div class="flex flex-1 items-center justify-center">
			<div class="w-full max-w-xs">
				{@render children()}
			</div>
		</div>
	</div>
	<div
		class="relative hidden items-center justify-center bg-linear-to-tl from-primary via-sky-400 to-primary/50 lg:flex"
	></div>
</div>
