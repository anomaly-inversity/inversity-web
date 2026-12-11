<script lang="ts">
	import { app } from '#lib/constant/app.ts';
	import { BrainIcon } from '@lucide/svelte';
	import { Button } from '../ui/button';
</script>

<div class="w-full border-b">
	<div class="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
		<div class="flex items-center gap-2">
			<BrainIcon class="size-8 text-primary" />
			<div class="text-xl font-semibold">{app.name}</div>
		</div>
		<div class="flex items-center gap-2">
			<Button type="button" variant="ghost" size="lg" role="link" href="/login">Login</Button>
			<Button type="button" size="lg" role="link" href="/register">Sign Up</Button>
		</div>
	</div>
</div>
