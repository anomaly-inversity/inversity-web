<script>
	import Button from '#lib/components/ui/button/button.svelte';
	import Checkbox from '#lib/components/ui/checkbox/checkbox.svelte';
	import Field from '#lib/components/ui/field/field.svelte';
	import Input from '#lib/components/ui/input/input.svelte';
	import Label from '#lib/components/ui/label/label.svelte';
</script>

<div class="flex flex-col gap-5">
	<div class="flex flex-col items-center gap-1 text-center">
		<h1 class="text-2xl font-bold">Create Your Account</h1>
		<p class="text-sm text-balance text-muted-foreground">
			Enter your name below to create new account.
		</p>
	</div>
	<form action="" class="flex flex-col gap-3">
		<Field>
			<Label>First Name</Label>
			<Input placeholder="John" />
		</Field>
		<Field>
			<Label>Last Name</Label>
			<Input placeholder="Doe" />
		</Field>
		<Field>
			<div class="mb-4 flex items-center gap-2">
				<Checkbox />
				<span class="text-xs text-muted-foreground">
					By create account, I agree to term and conditions!
				</span>
			</div>
		</Field>
		<Button type="submit" class="w-full">Create Account</Button>
	</form>
</div>
