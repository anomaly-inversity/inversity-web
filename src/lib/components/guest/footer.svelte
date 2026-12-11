<script lang="ts">
	import { app } from '#lib/constant/app.ts';

	const year = new Date().getFullYear();
</script>

<div class="mt-20 flex h-12 w-full items-center justify-center px-4 text-sm text-muted-foreground">
	<span>
		&copy; {year}
		{app.name}. All rights reserved. Created by
		<a href={app.creator.website} class="text-primary" target="_blank">{app.creator.name}</a>
	</span>
</div>
