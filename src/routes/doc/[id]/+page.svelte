<script>
	import DocumentActions from '#lib/components/main/document/document-actions.svelte';
	import DocumentViewer from '#lib/components/main/document/document-viewer.svelte';
	import * as Card from '#lib/components/ui/card/index.ts';
	import { formatDate } from '#lib/utils/format-date.ts';
	import { DotIcon } from '@lucide/svelte';
</script>

<div class="mx-auto flex w-5xl max-w-full flex-1 flex-col p-4 px-4! md:p-10">
	<div class="mb-5">
		<div class="flex items-center justify-between gap-2">
			<div class="flex items-center gap-2">
				<img src={'/image/icon/pdf.png'} alt="" class="size-5" />
				<div class="text-2xl font-semibold">File 1.pdf</div>
			</div>
			<DocumentActions />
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
			<Card.Root class="p-3">
				<Card.Content class="p-0!">
					<DocumentViewer
						pdfUrl="http://localhost:9001/inversity/2024_E32211868.pdf?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=QVEEE419RPDBSPEMKSIB%2F20261211%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261211T160155Z&X-Amz-Expires=86400&X-Amz-Security-Token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzUxMiJ9.eyJleHAiOjE3OTcwMjQ4ODgsInBhcmVudCI6InJ1c3Rmc2FkbWluIn0.Rh6iSSJoG1EIsoOY0RR6NiyLYFWtucWRPtpy1cxTmusl0pTdzbrSrDmECGRctn-XCDPdjS0LpJpo4RPgrYwtWQ&X-Amz-Signature=3ade59a1d9423eaec9886ad142b0aa5b75ff9977d9f88f99aca55a1680283e1a&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject"
						style="height: 560px"
					/>
				</Card.Content>
			</Card.Root>
		</div>
		<div class="w-full lg:w-sm">
			<Card.Root>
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
			</Card.Root>
		</div>
	</div>
</div>
