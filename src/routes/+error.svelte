<script>
	import * as Empty from '#lib/components/ui/empty';
	import { FolderCodeIcon, HouseIcon } from '@lucide/svelte';
	import { page } from '$app/state';
	import { Button } from '#lib/components/ui/button/index.ts';

	let error = $state({
		title: '',
		description: ''
	});

	switch (page.status) {
		case 404:
			error = {
				title: 'Page not Found',
				description: "Its look like you missing. Let's go back to home."
			};
			break;
		default:
			error = {
				title: 'Internal Error',
				description: 'Sorry... There is unknown error happened.'
			};
			break;
	}
</script>

<div class="flex min-h-screen flex-col items-center justify-center bg-muted px-4">
	<Empty.Root>
		<Empty.Header>
			<Empty.Media variant="icon">
				<FolderCodeIcon />
			</Empty.Media>
			<Empty.Title class="text-2xl font-bold">{error.title}</Empty.Title>
			<Empty.Description class="text-base">
				{error.description}
			</Empty.Description>
		</Empty.Header>
		<Empty.Content class="flex-row justify-center gap-2">
			<Button role="link" href="/">
				<HouseIcon class="size-4" />
				Back to Home
			</Button>
		</Empty.Content>
	</Empty.Root>
</div>
