<script lang="ts">
	import { Button } from '#lib/components/ui/button';
	import { ButtonGroup } from '#lib/components/ui/button-group/index.ts';
	import * as DropdownMenu from '#lib/components/ui/dropdown-menu';
	import * as Table from '#lib/components/ui/table/index.ts';
	import { formatDate } from '#lib/utils/format-date.ts';
	import {
		CheckIcon,
		ChevronDown,
		DotIcon,
		EllipsisVerticalIcon,
		LayoutGridIcon,
		LayoutListIcon,
		PlusIcon,
		type LucideIcon
	} from '@lucide/svelte';

	type Layout = 'list' | 'grid';
	const layouts: [Layout, LucideIcon][] = [
		['list', LayoutListIcon],
		['grid', LayoutGridIcon]
	];

	let layout = $state<Layout>('grid');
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

	<div class="mt-3 flex items-center justify-start gap-2">
		<Button>
			<PlusIcon />
			Add New
		</Button>
		<DropdownMenu.Root>
			<DropdownMenu.Trigger>
				<Button variant="outline">
					Order By
					<ChevronDown class="size-2" />
				</Button>
			</DropdownMenu.Trigger>
			<DropdownMenu.Content>
				<DropdownMenu.Item>Name (ASC)</DropdownMenu.Item>
				<DropdownMenu.Item>Name (DESC)</DropdownMenu.Item>
				<DropdownMenu.Item>Uploaded At (ASC)</DropdownMenu.Item>
				<DropdownMenu.Item>Uploaded At (DESC)</DropdownMenu.Item>
			</DropdownMenu.Content>
		</DropdownMenu.Root>
		<DropdownMenu.Root>
			<DropdownMenu.Trigger>
				<Button variant="outline">
					Modified At
					<ChevronDown class="size-2" />
				</Button>
			</DropdownMenu.Trigger>
			<DropdownMenu.Content>
				<DropdownMenu.Item>Today</DropdownMenu.Item>
				<DropdownMenu.Item>This Week</DropdownMenu.Item>
				<DropdownMenu.Item>This Month</DropdownMenu.Item>
				<DropdownMenu.Item>This Year</DropdownMenu.Item>
				<DropdownMenu.Item>All Time</DropdownMenu.Item>
			</DropdownMenu.Content>
		</DropdownMenu.Root>
	</div>

	<div class="mt-10 flex-1">
		{#if layout == 'list'}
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
								<div class="flex items-center gap-2">
									<img
										src={i == 0 ? '/image/icon/doc.png' : '/image/icon/pdf.png'}
										alt="File {i + 1}.pdf"
										class="size-4"
									/>
									File {i + 1}.pdf
								</div>
							</Table.Cell>
							<Table.Cell class="text-sm text-muted-foreground">
								<div class="flex items-center gap-1">
									<div class="inline-block size-1.5 rounded-full bg-green-500"></div>
									Success
								</div>
							</Table.Cell>
							<Table.Cell class="text-muted-foreground">{formatDate(new Date())}</Table.Cell>
							<Table.Cell class="text-muted-foreground">-</Table.Cell>
							<Table.Cell>
								<DropdownMenu.Root>
									<DropdownMenu.Trigger>
										<Button size="icon-sm" variant="ghost">
											<EllipsisVerticalIcon />
										</Button>
									</DropdownMenu.Trigger>
									<DropdownMenu.Content>
										<DropdownMenu.Item>Download</DropdownMenu.Item>
										<DropdownMenu.Item>Rename</DropdownMenu.Item>
										<DropdownMenu.Separator />
										<DropdownMenu.Item>Delete</DropdownMenu.Item>
									</DropdownMenu.Content>
								</DropdownMenu.Root>
							</Table.Cell>
						</Table.Row>
					{/each}
					<Table.Row></Table.Row>
				</Table.Body>
			</Table.Root>
		{:else if layout == 'grid'}
			<div class="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
				{#each Array.from({ length: 3 }) as _, i (i)}
					<div class="rounded-lg bg-muted/35 p-3">
						<div class="flex items-center gap-2">
							<div class="flex flex-1 items-center gap-2">
								<img
									src={i == 0 ? '/image/icon/doc.png' : '/image/icon/pdf.png'}
									alt="File {i + 1}.pdf"
									class="size-4"
								/>
								<div class="flex-1 truncate">
									File {i + 1}.pdf
								</div>
							</div>
							<DropdownMenu.Root>
								<DropdownMenu.Trigger>
									<Button size="icon-sm" variant="ghost">
										<EllipsisVerticalIcon />
									</Button>
								</DropdownMenu.Trigger>
								<DropdownMenu.Content>
									<DropdownMenu.Item>Download</DropdownMenu.Item>
									<DropdownMenu.Item>Rename</DropdownMenu.Item>
									<DropdownMenu.Separator />
									<DropdownMenu.Item>Delete</DropdownMenu.Item>
								</DropdownMenu.Content>
							</DropdownMenu.Root>
						</div>
						<div class="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
							<div class="flex items-center gap-1">
								<div class="inline-block size-1.5 rounded-full bg-green-500"></div>
								Success
							</div>
							<DotIcon class="size-3" />
							<div>
								{formatDate(new Date())}
							</div>
						</div>
						<img
							src="/image/fallback.jpg"
							alt=""
							class="mt-3 h-44 w-full rounded-lg bg-muted object-cover object-center outline-none"
						/>
					</div>
				{/each}
			</div>
		{/if}
	</div>
</div>
