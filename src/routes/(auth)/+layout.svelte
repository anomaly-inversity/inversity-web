<script lang="ts">
	import type { LayoutProps } from '../$types';

	let { children }: LayoutProps = $props();
</script>

<div class="flex flex-1 items-center justify-center bg-muted p-5">
	{@render children()}
</div>
