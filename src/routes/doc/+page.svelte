<script lang="ts">
	import DocumentsActions from '#lib/components/main/document/documents-actions.svelte';
	import DocumentsGridLayout from '#lib/components/main/document/documents-grid-layout.svelte';
	import DocumentsListLayout from '#lib/components/main/document/documents-list-layout.svelte';
	import { Button } from '#lib/components/ui/button';
	import { ButtonGroup } from '#lib/components/ui/button-group/index.ts';
	import { CheckIcon, LayoutGridIcon, LayoutListIcon, type LucideIcon } from '@lucide/svelte';

	type Layout = 'list' | 'grid';
	const layouts: [Layout, LucideIcon][] = [
		['grid', LayoutGridIcon],
		['list', LayoutListIcon]
	];

	let layout = $state<Layout>('grid');

	function onAdd() {
		const input = document.createElement('input');
		input.type = 'file';
		input.accept = '.pdf';
		input.click();
	}

	let orderBy = $state<string>('name-asc');
	let dateRange = $state<[string, string]>();

	$effect.pre(() => {
		const savedLayout = localStorage.getItem('layout');
		if (['grid', 'list'].includes(savedLayout || '')) {
			layout = savedLayout as Layout;
		}
	});

	$effect(() => {
		localStorage.setItem('layout', layout);
	});
</script>

<div class="mx-auto flex w-5xl max-w-full flex-1 flex-col p-4 px-4! md:p-10">
	<div class="flex items-center justify-between">
		<div class="text-2xl font-semibold">My Documents</div>
		<ButtonGroup>
			{#each layouts as [v, Icon] (v)}
				<Button
					variant="outline"
					class={layout == v ? 'text-primary!' : ''}
					onclick={() => (layout = v)}
				>
					{#if layout == v}
						<CheckIcon />
					{/if}
					<Icon />
				</Button>
			{/each}
		</ButtonGroup>
	</div>

	<div class="mt-3">
		<DocumentsActions {onAdd} bind:orderBy bind:dateRange />
	</div>

	<div class="mt-10 flex-1">
		{#if layout == 'list'}
			<DocumentsListLayout />
		{:else if layout == 'grid'}
			<DocumentsGridLayout />
		{/if}
	</div>
</div>
