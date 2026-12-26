<script lang="ts">
  import type { Snippet } from "svelte";

  interface Props {
    sidebar?: Snippet;
    topbar?: Snippet;
    rightPanel?: Snippet;
    footer?: Snippet;
    children?: Snippet;

    sidebarOpen?: boolean;
  }

  let {
    sidebar,
    topbar,
    rightPanel,
    footer,
    children,
    sidebarOpen = false,
  }: Props = $props();
</script>

<div class="shell">
  <aside class="sidebar" class:mobile-open={sidebarOpen}>
    {@render sidebar?.()}
  </aside>

  <div class="workspace">
    <header class="topbar">
      {@render topbar?.()}
    </header>

    <div class="columns">
      <main class="content">
        {@render children?.()}
      </main>

      <aside class="right-panel">
        {@render rightPanel?.()}
      </aside>
    </div>

    <footer class="footer">
      {@render footer?.()}
    </footer>
  </div>
</div>

<style>
  :global(*) {
    box-sizing: border-box;
  }

  .shell {
    --sidebar-width: 260px;
    --right-panel-width: 240px;
    --topbar-height: 64px;
    --gap: 24px;

    display: grid;
    grid-template-columns: var(--sidebar-width) minmax(0, 1fr);

    min-height: 100dvh;
  }

  .sidebar {
    position: sticky;
    top: 0;
    height: 100dvh;
    overflow-y: auto;

    padding: 0;

    background: var(--sidebar);
    border-right: 1px solid var(--border);
  }

  .workspace {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .topbar {
    position: sticky;
    top: 0;
    z-index: 20;

    display: flex;
    align-items: center;

    height: var(--topbar-height);
    padding: 0 var(--gap);

    background: var(--page);
    border-bottom: 1px solid var(--border);
  }

  .columns {
    display: grid;
    grid-template-columns: minmax(0, 1fr) var(--right-panel-width);

    align-items: start;
    gap: var(--gap);

    width: 100%;
    max-width: 1200px;
    padding: var(--gap);
    margin: 0 auto;
    flex: 1;
  }

  .content {
    min-width: 0;
  }

  .content:has(> :global(article)) {
    width: min(100%, 70ch);
    justify-self: center;
  }

  .right-panel {
    position: sticky;
    top: calc(var(--topbar-height) + var(--gap));

    padding-left: 20px;
    border-left: 1px solid var(--border);
  }

  .footer {
    padding: 20px var(--gap);
    border-top: 1px solid var(--border);
    color: var(--muted);
  }

  @media (max-width: 1200px) {
    .columns {
      grid-template-columns: minmax(0, 1fr);
    }

    .right-panel {
      display: none;
    }
  }

  @media (max-width: 850px) {
    .shell {
      grid-template-columns: minmax(0, 1fr);
    }

    .sidebar {
      display: none;

      position: fixed;
      top: var(--topbar-height);
      left: 0;

      width: min(var(--sidebar-width), 85vw);
      height: calc(100dvh - var(--topbar-height));

      z-index: 19;
    }

    .sidebar.mobile-open {
      display: block;
    }

    .topbar {
      padding-inline: 16px;
    }

    .columns {
      padding: 16px;
    }
  }
</style>
