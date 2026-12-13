<script lang="ts">
	import { app } from '#lib/constant/app.ts';
	import { Button } from '../ui/button';
	import Icon from '../app/icon.svelte';
	import ThemeSwitcher from '../app/theme-switcher.svelte';
	import { auth } from '#lib/utils/auth.ts';

	async function getStarted() {
		const data = await auth.signIn.social({
			provider: 'google',
			callbackURL: `${window.location.origin}/doc`,
			newUserCallbackURL: `${window.location.origin}/register`
		});

		console.log(data);
	}
</script>

<div class="sticky top-0 right-0 left-0 z-30 w-full border-b bg-background/20 backdrop-blur-lg">
	<div class="mx-auto flex h-16 w-6xl max-w-full items-center justify-between px-4">
		<a href="/" class="flex items-center gap-2">
			<Icon />
			<div class="text-xl font-semibold">{app.name}</div>
		</a>
		<div class="flex items-center gap-2">
			<ThemeSwitcher />
			<Button class="cursor-pointer" type="button" size="lg" onclick={getStarted}>
				Get Started
			</Button>
		</div>
	</div>
</div>
