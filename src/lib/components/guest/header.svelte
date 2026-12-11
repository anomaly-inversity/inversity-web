<script lang="ts">
	import { app } from '#lib/constant/app.ts';
	import { Button } from '../ui/button';
	import Icon from '../app/icon.svelte';
	import ThemeSwitcher from '../app/theme-switcher.svelte';
</script>

<div class="sticky top-0 right-0 left-0 z-30 w-full border-b bg-background/20 backdrop-blur-lg">
	<div class="mx-auto flex h-16 w-6xl max-w-full items-center justify-between px-4">
		<a href="/" class="flex items-center gap-2">
			<Icon />
			<div class="text-xl font-semibold">{app.name}</div>
		</a>
		<div class="flex items-center gap-2">
			<ThemeSwitcher />
			<Button type="button" variant="ghost" size="lg" role="link" href="/login">Login</Button>
			<Button type="button" size="lg" role="link" href="/register">Sign Up</Button>
		</div>
	</div>
</div>
