<script lang="ts">
  import Footer from "#lib/components/guest/footer.svelte";
  import Header from "#lib/components/guest/header.svelte";
  import Button from "#lib/components/ui/button/button.svelte";
  import CardContent from "#lib/components/ui/card/card-content.svelte";
  import CardDescription from "#lib/components/ui/card/card-description.svelte";
  import CardHeader from "#lib/components/ui/card/card-header.svelte";
  import CardTitle from "#lib/components/ui/card/card-title.svelte";
  import Card from "#lib/components/ui/card/card.svelte";
  import { getAuth } from "#lib/context/auth/auth-context.ts";
  import { useAuthenticate } from "#lib/module/auth/hook.ts";
  import { goto } from "$app/navigation";
  import {
    ArrowRightIcon,
    BookOpenIcon,
    BrainIcon,
    FileCheckIcon,
    UsersIcon,
  } from "@lucide/svelte";

  const features = [
    {
      icon: UsersIcon,
      title: "Auth & Workspaces",
      description:
        "Create workspaces, invite team members with secure codes, and manage roles (Admin, Reviewer, User) for streamlined collaboration.",
    },
    {
      icon: FileCheckIcon,
      title: "Core Workflow",
      description:
        "Manage master data, submit documents to specific reviewers, and track the entire review lifecycle from request to approval.",
    },
    {
      icon: BookOpenIcon,
      title: "AI Document Processing",
      description:
        "Automated PDF reading, summarization, and advanced AI-generation detection to ensure document authenticity.",
    },
    {
      icon: BrainIcon,
      title: "Advanced AI & Review",
      description:
        "Get AI-recommended revisions, chat directly with your documents, and automatically verify if requested changes exist in new versions.",
    },
  ];

  const { signIn } = useAuthenticate();
  const auth = getAuth();

  async function handleGetStarted() {
    if (auth.user) {
      goto("/doc");
    } else {
      await signIn();
    }
  }
</script>

<Header />
<div class="relative">
  <div class="mx-auto mt-10 max-w-5xl px-4 py-20">
    <!-- <div -->
    <!-- 	class="absolute top-0 right-0 bottom-0 left-0 bg-[radial-gradient(#0093c155_1px,transparent_1px)] bg-size-[24px_24px]" -->
    <!-- ></div> -->
    <div class="relative">
      <div class="text-center text-5xl font-bold md:text-6xl">
        <div>AI-Powered Document</div>
        <div class="text-primary">Review Workflow</div>
      </div>
      <div class="mx-auto mt-10 max-w-2xl text-center text-muted-foreground">
        Streamline your document processing with intelligent AI generation
        detection, automated summaries, and smart revision compliance checks.
      </div>
      <div class="mt-10 flex justify-center">
        <Button
          type="button"
          size="lg"
          onclick={handleGetStarted}
          class="rounded-full px-6 py-5 text-base uppercase"
        >
          Get Started
          <ArrowRightIcon />
        </Button>
      </div>
    </div>
  </div>
</div>
<div class="mx-auto mt-10 max-w-5xl px-4">
  <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
    {#each features as feature, i (i)}
      <Card class="bg-muted/35 p-5 py-8">
        <CardHeader>
          <div
            class="mb-4 flex size-12 items-center justify-center rounded-xl bg-primary/20"
          >
            <feature.icon class="size-5 text-primary" />
          </div>
          <CardTitle class="font-semibold">{feature.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription>{feature.description}</CardDescription>
        </CardContent>
      </Card>
    {/each}
  </div>
</div>
<Footer />
