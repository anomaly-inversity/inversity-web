<script lang="ts">
	import DocumentActions from '#lib/components/main/document/document-actions.svelte';
	import DocumentViewer from '#lib/components/main/document/document-viewer.svelte';
	import Badge from '#lib/components/ui/badge/badge.svelte';
	import Button from '#lib/components/ui/button/button.svelte';
	import * as Card from '#lib/components/ui/card/index.ts';
	import Progress from '#lib/components/ui/progress/progress.svelte';
	import Separator from '#lib/components/ui/separator/separator.svelte';
	import { formatDate } from '#lib/utils/format-date.ts';
	import { BotIcon, ChevronRightIcon, DotIcon } from '@lucide/svelte';
	import { ArcChart, Text } from 'layerchart';
</script>

<div class="mx-auto flex w-6xl max-w-full flex-1 flex-col p-4 px-4! md:p-10">
	<div class="mb-5">
		<div class="flex items-center justify-between gap-2">
			<div class="flex items-center gap-2">
				<img src={'/image/icon/pdf.png'} alt="" class="size-5" />
				<div class="text-2xl font-semibold">File 1.pdf</div>
			</div>
			<DocumentActions inDetail />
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
	</div>
	<div class="flex flex-col items-stretch gap-3 lg:flex-row">
		<div class="w-full lg:flex-1">
			<Card.Root class="h-full p-3">
				<Card.Content class="p-0!">
					<DocumentViewer
						pdfUrl="http://localhost:9001/inversity/2024_E32211868.pdf?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=QVEEE419RPDBSPEMKSIB%2F20261211%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261211T160155Z&X-Amz-Expires=86400&X-Amz-Security-Token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzUxMiJ9.eyJleHAiOjE3OTcwMjQ4ODgsInBhcmVudCI6InJ1c3Rmc2FkbWluIn0.Rh6iSSJoG1EIsoOY0RR6NiyLYFWtucWRPtpy1cxTmusl0pTdzbrSrDmECGRctn-XCDPdjS0LpJpo4RPgrYwtWQ&X-Amz-Signature=3ade59a1d9423eaec9886ad142b0aa5b75ff9977d9f88f99aca55a1680283e1a&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject"
						style="height: 560px"
					/>
				</Card.Content>
			</Card.Root>
		</div>
		<div class="w-full lg:w-sm">
			<Card.Root class="h-full">
				<Card.Header>
					<Card.Title>
						<div class="flex items-center justify-between">
							<div class="text-base font-semibold">Assistant</div>
							<div class="flex items-center gap-1 rounded-full bg-muted px-2 py-0 text-sm">
								<div class="size-1.5 rounded-full bg-green-500"></div>
								Online
							</div>
						</div>
					</Card.Title>
				</Card.Header>
				<Separator />
				<Card.Content>
					<Card.Root>
						<Card.Content>
							<div class="flex items-center gap-4">
								<div class="relative" style="width: 80px">
									<ArcChart
										data={[{ key: 'Probability', value: 12, color: 'oklch(72.3% 0.219 149.579)' }]}
										key="key"
										value="value"
										maxValue={100}
										innerRadius={-8}
										cornerRadius={5}
										height={80}
										width={80}
									/>
									<div
										class="absolute top-0 right-0 bottom-0 left-0 flex flex-col items-center justify-center"
									>
										<div class="text-lg font-bold">12%</div>
										<div class="-mt-1 text-xs text-muted-foreground">AI</div>
									</div>
								</div>
								<div class="flex-1 space-y-2">
									<div
										class="inline-flex items-center gap-1 rounded-full border-green-500 bg-green-500/10 px-1.5 py-0.5 text-xs text-green-500"
									>
										<BotIcon class="size-3" />
										<span class="font-semibold"> Likely Human </span>
									</div>
									<p class="text-sm text-muted-foreground">
										AI probability 12% - Each predict of paragraphs.
									</p>
								</div>
							</div>
						</Card.Content>
					</Card.Root>
					<div class="mt-5 text-xs font-medium text-muted-foreground uppercase">
						PER PAGE - CLICK TO SEE DETAIL
					</div>
					<div class="mt-3 space-y-2">
						{#each Array.from({ length: 3 }) as _, i (i)}
							<Card.Root class="gap-1 p-2">
								<div class="flex items-center gap-3">
									<div
										class="flex size-7 items-center justify-center rounded-lg bg-muted font-semibold"
									>
										{i + 1}
									</div>
									<div class="flex-1">
										<div class="font-semibold">Halaman {i + 1}</div>
										<div class="text-xs text-muted-foreground">2 kalimat terdeteksi AI</div>
									</div>
									<Badge variant="secondary">6% AI</Badge>
									<ChevronRightIcon class="size-4 text-muted-foreground" />
								</div>
								<Progress
									value={6}
									max={100}
									class="w-full **:data-[slot=progress-indicator]:bg-green-500"
								/>
							</Card.Root>
						{/each}
					</div>
				</Card.Content>
			</Card.Root>
		</div>
	</div>
</div>
