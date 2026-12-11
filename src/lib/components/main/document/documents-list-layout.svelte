<script>
	import { formatDate } from '#lib/utils/format-date.ts';
	import * as Table from '../../ui/table';
	import DocumentActions from './document-actions.svelte';
</script>

<Table.Root>
	<Table.Header>
		<Table.Row>
			<Table.Head>Name</Table.Head>
			<Table.Head>Status</Table.Head>
			<Table.Head>Modified At</Table.Head>
			<Table.Head>Size</Table.Head>
			<Table.Head></Table.Head>
		</Table.Row>
	</Table.Header>
	<Table.Body>
		{#each Array.from({ length: 3 }) as _, i (i)}
			<Table.Row>
				<Table.Cell>
					<a href="/doc/{i + 1}" class="flex items-center gap-2">
						<img
							src={i == 0 ? '/image/icon/doc.png' : '/image/icon/pdf.png'}
							alt="File {i + 1}.pdf"
							class="size-4"
						/>
						File {i + 1}.pdf
					</a>
				</Table.Cell>
				<Table.Cell class="text-sm text-muted-foreground">
					<div class="flex items-center gap-1">
						<div class="inline-block size-1.5 rounded-full bg-green-500"></div>
						Success
					</div>
				</Table.Cell>
				<Table.Cell class="text-muted-foreground">{formatDate(new Date())}</Table.Cell>
				<Table.Cell class="text-muted-foreground">-</Table.Cell>
				<Table.Cell class="text-right">
					<DocumentActions />
				</Table.Cell>
			</Table.Row>
		{/each}
		<Table.Row></Table.Row>
	</Table.Body>
</Table.Root>
