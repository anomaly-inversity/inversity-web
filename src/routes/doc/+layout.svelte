<script lang="ts">
	import Header from '#lib/components/guest/header.svelte';
	import type { LayoutProps } from '../$types';

	let { children }: LayoutProps = $props();
</script>

<Header />
{@render children()}
