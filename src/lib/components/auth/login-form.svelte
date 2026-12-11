<script lang="ts">
	import { Button } from '#lib/components/ui/button';
	import { FieldGroup, Field, FieldLabel, FieldDescription } from '#lib/components/ui/field';
	import { Input } from '#lib/components/ui/input';
	import { cn } from '#lib/utils.js';
	import type { HTMLAttributes } from 'svelte/elements';

	let { class: className, ...restProps }: HTMLAttributes<HTMLFormElement> = $props();
</script>

<form class={cn('flex flex-col gap-6', className)} {...restProps}>
	<FieldGroup>
		<div class="flex flex-col items-center gap-1 text-center">
			<h1 class="text-2xl font-bold">Login to your account</h1>
			<p class="text-sm text-balance text-muted-foreground">
				Enter your email below to login to your account
			</p>
		</div>
		<Field>
			<FieldLabel for="email">Email</FieldLabel>
			<Input id="email" type="email" placeholder="m@example.com" required />
		</Field>
		<Field>
			<div class="flex items-center">
				<FieldLabel for="password">Password</FieldLabel>
				<a href="/forgot-password" class="ms-auto text-sm underline-offset-4 hover:underline">
					Forgot your password?
				</a>
			</div>
			<Input id="password" placeholder="********" type="password" required />
		</Field>
		<Field>
			<Button type="submit">Login</Button>
		</Field>
		<Field>
			<FieldDescription class="text-center">
				Don't have an account?
				<a href="/register" class="underline underline-offset-4">Sign up</a>
			</FieldDescription>
		</Field>
	</FieldGroup>
</form>
