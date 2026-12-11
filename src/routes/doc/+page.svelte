<script>
	import { Button } from '#lib/components/ui/button';
	import { ButtonGroup } from '#lib/components/ui/button-group/index.ts';
	import * as DropdownMenu from '#lib/components/ui/dropdown-menu';
	import * as Table from '#lib/components/ui/table/index.ts';
	import {
		CheckIcon,
		ChevronDown,
		EllipsisVerticalIcon,
		LayoutGridIcon,
		LayoutListIcon,
		PlusIcon
	} from '@lucide/svelte';
</script>

<div class="mx-auto flex w-5xl max-w-full flex-1 flex-col p-4 px-4! md:p-10">
	<div class="flex items-center justify-between">
		<div class="text-2xl font-semibold">My Documents</div>
		<ButtonGroup>
			<Button variant="outline">
				<LayoutListIcon />
			</Button>
			<Button variant="outline" class="text-primary!">
				<CheckIcon />
				<LayoutGridIcon />
			</Button>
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
		<Table.Root>
			<Table.Header>
				<Table.Row>
					<Table.Head>Name</Table.Head>
					<Table.Head>Modified At</Table.Head>
					<Table.Head>Size</Table.Head>
					<Table.Head></Table.Head>
				</Table.Row>
			</Table.Header>
			<Table.Body>
				{#each Array.from({ length: 2 }) as _, i (i)}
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
						<Table.Cell>{new Date().toISOString()}</Table.Cell>
						<Table.Cell>1MB</Table.Cell>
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
	</div>
</div>
