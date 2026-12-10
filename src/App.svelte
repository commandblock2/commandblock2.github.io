<script lang="ts">
  import { type RevealContainerOptions } from "fluent-reveal-svelte";
  import Sidebar from "./components/layout/Sidebar.svelte";
  import RevealGroup from "./components/ui/RevealGroup.svelte";
  import AppShell from "./components/layout/AppShell.svelte";
  import RevealCard from "./components/ui/RevealCard.svelte";

  let count = $state(0);

  const options: RevealContainerOptions = {
    border: {
      radius: 140,
      color: "rgba(255, 255, 255, 0.65)",
      widthPx: 2,
      fadeStopPct: 100,
    },

    hover: {
      color: "rgba(255, 255, 255, 0.12)",
    },

    focus: {
      enabled: true,
      color: "rgba(255, 255, 255, 0.8)",
      glowPx: 0,
    },

    click: {
      enabled: true,
      color: "rgba(255, 255, 255, 0.4)",

      press: {
        scale: 0.98,
        transitionMs: 96,
      },

      ripple: {
        enabled: true,
        durationMs: 600,
      },
    },

    cacheRects: true,
  };
</script>

<RevealGroup {options}>
  <AppShell>
    {#snippet sidebar()}
      <Sidebar
        title="My Blog"
        subtitle="Notes, ideas and projects"
        currentPath={window.location.pathname}
      />
    {/snippet}

    {#snippet topbar()}
      Home / Playground
    {/snippet}

    {#snippet rightPanel()}
      <h3>Debug Panel</h3>

      <p>Clicks: {count}</p>
    {/snippet}

    {#snippet footer()}
      My Blog — Footer
    {/snippet}

    <h1>Reveal Playground</h1>

    <p>Move your mouse across the cards.</p>

    <div class="cards">
      {#each [1, 2, 3, 4] as n}
        <RevealCard onclick={() => count++}>
          <span class="card-title">
            Reveal Card {n}
          </span>

          <span class="card-description">
            Hover or click to test the effect.
          </span>
        </RevealCard>
      {/each}
    </div>

    <p>Total clicks: {count}</p>
  </AppShell>
</RevealGroup>

<style>
  :global(body) {
    margin: 0;
    background: #171717;
    color: #e6e6e6;
  }

  .cards {
    display: grid;
    gap: 12px;
  }

  .card-title {
    display: block;
    font-size: 1.2rem;
    font-weight: 600;
  }

  .card-description {
    display: block;
    margin-top: 8px;
    color: #a0a0aa;
  }
</style>
