<script lang="ts">
	import { getTheme } from '#lib/context/theme/theme-context.ts';
	import { LoaderIcon, MoonIcon, SunIcon } from '@lucide/svelte';
	import { Button } from '../ui/button';

	const theme = getTheme();
	let Icon = $derived(
		{
			light: SunIcon,
			dark: MoonIcon
		}[theme.current] || LoaderIcon
	);
</script>

<Button variant="ghost" class="cursor-pointer" type="button" onclick={theme.toggle}>
	<Icon
		class="size-4 text-muted-foreground {['dark', 'light'].includes(theme.current)
			? ''
			: 'animate-spin'}"
	/>
</Button>
