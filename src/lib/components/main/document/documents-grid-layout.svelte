<script lang="ts">
	import { DotIcon } from '@lucide/svelte';
	import DocumentActions from './document-actions.svelte';
	import { formatDate } from '#lib/utils/format-date.ts';
</script>

<div class="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
	{#each Array.from({ length: 3 }) as _, i (i)}
		<div class="rounded-lg bg-muted/35 p-3">
			<div class="flex items-center gap-2">
				<a href="/doc/{i + 1}" class="flex flex-1 items-center gap-2">
					<img
						src={i == 0 ? '/image/icon/doc.png' : '/image/icon/pdf.png'}
						alt="File {i + 1}.pdf"
						class="size-4"
					/>
					<div class="flex-1 truncate">
						File {i + 1}.pdf
					</div>
				</a>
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
			<a href="/doc/{i + 1}">
				<img
					src={'/image/fallback.jpg'}
					alt=""
					class="mt-3 h-44 w-full rounded-lg bg-muted object-cover object-center outline-none"
				/>
			</a>
		</div>
	{/each}
</div>
