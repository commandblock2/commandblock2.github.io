<script lang="ts">
  import { type RevealContainerOptions } from "fluent-reveal-svelte";
  import Sidebar from "./components/layout/Sidebar.svelte";
  import Topbar from "./components/layout/Topbar.svelte";
  import RevealGroup from "./components/ui/RevealGroup.svelte";
  import AppShell from "./components/layout/AppShell.svelte";
  import RevealCard from "./components/ui/RevealCard.svelte";
  import type { BlogData } from "./types/zola";
  import PostList from "./components/layout/PostList.svelte";
  import RightPanel from "./components/layout/RightPanel.svelte";
  import CategoryList from "./components/layout/CategoryList.svelte";
  import TagBrowser from "./components/layout/TagBrowser.svelte";
  import ArchiveList from "./components/layout/ArchiveList.svelte";
  import ArticleContent from "./components/layout/ArticleContent.svelte";

  interface Props {
    data: BlogData;
  }
  let { data }: Props = $props();

  let count = $state(0);
  let sidebarOpen = $state(false);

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
  <AppShell {sidebarOpen}>
    {#snippet sidebar()}
      <Sidebar
        title="My Blog"
        subtitle="Notes, ideas and projects"
        currentPath={window.location.pathname}
      />
    {/snippet}

    {#snippet topbar()}
      <Topbar
        breadcrumbs={data.breadcrumbs}
        onMenuClick={() => (sidebarOpen = !sidebarOpen)}
      />
    {/snippet}

    {#snippet rightPanel()}
      <RightPanel tags={data.tags} />
    {/snippet}

    {#snippet footer()}
      My Blog — Footer
    {/snippet}

    <h1>{data.title}</h1>

    {#if data.view === "tags"}
      <TagBrowser tags={data.tags} posts={data.posts} />
    {:else if data.view === "categories"}
      <CategoryList categories={data.categories} posts={data.posts} />
    {:else if data.view === "tag" || data.view === "category"}
      <PostList posts={data.posts} />
    {:else if data.view === "archives"}
      <ArchiveList posts={data.posts} />
    {:else if data.view === "page"}
      {#if data.page}
        <ArticleContent page={data.page} />
      {:else}
        <p>Page content is unavailable.</p>
      {/if}
    {:else if data.view === "home"}
      <div class="cards">
        {#each data.posts as post (post.permalink)}
          <RevealCard href={post.permalink}>
            <span class="card-title">
              {post.title}
            </span>

            <span class="card-description">
              {post.description}
            </span>

            <span class="post-meta">
              {post.date} · {post.readingTime} min read
            </span>
          </RevealCard>
        {:else}
          <p>No posts found.</p>
        {/each}
      </div>
    {:else}
      <p>Unknown page type.</p>
    {/if}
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

  .post-meta {
    display: block;
    margin-top: 16px;
    font-size: 0.8rem;
    color: #909090;
  }

  .card-description {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    overflow: hidden;

    margin-top: 8px;
    color: #a0a0a0;
  }
</style>
