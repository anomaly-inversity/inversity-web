<script lang="ts">
  import { type Snippet } from "svelte";
  import { setTheme, type Theme, type ThemeState } from "./theme-context";

  let { children }: { children: Snippet } = $props();
  const themeKey = "theme";

  function getSavedTheme() {
    const savedTheme = localStorage.getItem(themeKey) || "light";
    return ["light", "dark"].includes(savedTheme)
      ? (savedTheme as Theme)
      : "light";
  }

  function applyTheme() {
    document.documentElement.classList.toggle(
      "dark",
      themeCtx.current == "dark",
    );
  }

  let themeCtx = $state<ThemeState>({
    current: typeof window != "undefined" ? getSavedTheme() : ("" as Theme),
    toggle: () => {
      themeCtx.current = themeCtx.current == "light" ? "dark" : "light";
    },
  });

  setTheme(themeCtx);

  $effect(() => {
    if (localStorage.getItem(themeKey) != themeCtx.current) {
      localStorage.setItem(themeKey, themeCtx.current);
      applyTheme();
    }
  });
</script>

{@render children()}
