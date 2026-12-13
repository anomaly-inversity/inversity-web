<script lang="ts">
  import "./layout.css";
  import favicon from "#lib/assets/favicon.svg";
  import type { LayoutProps } from "./$types";
  import ThemeProvider from "#lib/context/theme/theme-provider.svelte";
  import { QueryClient, QueryClientProvider } from "@tanstack/svelte-query";
  import AuthProvider from "#lib/context/auth/auth-provider.svelte";

  let { children }: LayoutProps = $props();

  const queryClient = new QueryClient();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<div class="flex min-h-screen flex-col antialiased">
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <AuthProvider>
        {@render children()}
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
</div>
