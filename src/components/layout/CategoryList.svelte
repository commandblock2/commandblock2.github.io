<script lang="ts">
  import RevealButton from "../ui/RevealButton.svelte";
  import PostList from "./PostList.svelte";

  import { slide } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import { prefersReducedMotion } from "svelte/motion";

  import type { Post, TaxonomyTerm } from "../../types/zola";

  import { buildCategoryTree, type CategoryNode } from "../../lib/categoryTree";

  interface Props {
    posts: Post[];
    categories: TaxonomyTerm[];
  }

  let { posts, categories }: Props = $props();

  let tree = $derived(buildCategoryTree(posts, categories));

  let expanded = $state<Record<string, boolean>>({});
  let selectedPath = $state<string[]>([]);

  let selectedKey = $derived(JSON.stringify(selectedPath));

  let selectedName = $derived(selectedPath.at(-1));

  let selectedPosts = $derived(
    selectedPath.length === 0
      ? []
      : posts.filter((post) =>
          selectedPath.every((name, index) => post.categories[index] === name),
        ),
  );

  function select(node: CategoryNode, path: string[]): void {
    const wasSelected = selectedKey === node.key;

    selectedPath = path;

    if (node.children.length > 0) {
      expanded[node.key] = wasSelected ? !expanded[node.key] : true;
    }
  }
</script>

{#snippet renderNode(node: CategoryNode, parentPath: string[])}
  {@const path = [...parentPath, node.name]}
  {@const isFolder = node.children.length > 0}
  {@const isExpanded = !!expanded[node.key]}
  {@const isSelected = selectedKey === node.key}

  <div class="category-node">
    <div
      class="selector"
      class:selected={isSelected}
      class:secondary={parentPath.length > 0}
      style:--depth={parentPath.length}
    >
      <RevealButton
        variant="filled"
        size="lg"
        ariaPressed={isSelected}
        ariaExpanded={isFolder ? isExpanded : undefined}
        onclick={() => select(node, path)}
      >
        <span class="row-content">
          <span class="icon-slot">
            {#if isFolder}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.3"
                aria-hidden="true"
              >
                <path d="M3 5h7l2 3h9v12H3z" />
              </svg>
            {/if}
          </span>

          <span class="category-name">
            {node.name}
          </span>

          <span class="category-count">
            {node.pageCount}
          </span>

          <span class="chevron-slot">
            {#if isFolder}
              <span class="chevron" class:open={isExpanded} aria-hidden="true"
              ></span>
            {/if}
          </span>
        </span>
      </RevealButton>
    </div>

    {#if isFolder && isExpanded}
      <div
        class="children-clip"
        transition:slide={{
          duration: prefersReducedMotion.current ? 0 : 240,
          easing: cubicOut,
        }}
      >
        <div class="category-children">
          {#each node.children as child (child.key)}
            {@render renderNode(child, path)}
          {/each}
        </div>
      </div>
    {/if}
  </div>
{/snippet}

<div class="category-workspace">
  <div class="category-layout">
    <div class="category-tree">
      {#each tree as node (node.key)}
        {@render renderNode(node, [])}
      {:else}
        <p>No categories found.</p>
      {/each}
    </div>

    <section class="category-detail">
      {#if selectedName !== undefined}
        <div aria-live="polite">
          <h2>{selectedName}</h2>

          <p class="post-count">
            {selectedPosts.length}
            {selectedPosts.length === 1 ? "post" : "posts"}
          </p>
        </div>

        <PostList posts={selectedPosts} />
      {:else}
        <p class="placeholder">Select a category to view its posts.</p>
      {/if}
    </section>
  </div>
</div>

<style>
  .category-workspace {
    container-type: inline-size;
  }

  .category-layout {
    --row-height: 40px;
    --child-indent: 20px;
    --selector-padding: 12px;

    display: grid;
    grid-template-columns:
      minmax(0, 1fr)
      minmax(0, 1.25fr);

    align-items: start;
    gap: 24px;
  }

  .category-tree,
  .category-node {
    min-width: 0;
  }

  /* Selector geometry */

  .selector {
    display: grid;
    min-width: 0;
  }

  .selector :global(.button-host) {
    display: grid;
    width: 100%;
    max-width: none;

    --reveal-radius: 60px;
    --reveal-border-width: 1px;
  }

  .selector :global(.button) {
    width: 100%;
    min-height: var(--row-height);

    padding: 8px var(--selector-padding);

    padding-inline-start: calc(
      var(--selector-padding) + var(--depth, 0) * var(--child-indent)
    );
    border: 0;
    border-radius: 0;
    box-sizing: border-box;
    background-color: transparent;

    font-size: 0.875rem;
    white-space: normal;
  }

  .selector.selected :global(.button) {
    background-color: var(--selected);
  }

  .selector :global(.reveal-press-content) {
    width: 100%;
    min-width: 0;
  }

  /* Content arrangement */

  .row-content {
    display: grid;
    grid-template-columns: 18px minmax(0, 1fr) auto 12px;

    align-items: center;
    gap: 10px;

    width: 100%;
    text-align: left;
  }

  .category-name {
    min-width: 0;
    overflow-wrap: anywhere;
  }

  .category-count {
    color: var(--muted);
    font-size: 0.75rem;
  }

  /* Monochrome folder */

  .icon-slot {
    display: grid;
    place-items: center;

    width: 18px;
    height: 18px;

    color: var(--secondary);
  }

  .icon-slot svg {
    width: 18px;
    height: 18px;
  }

  /* Integrated chevron */

  .chevron-slot {
    display: grid;
    place-items: center;
  }

  .chevron {
    display: block;

    width: 8px;
    height: 8px;

    border-right: 1.5px solid var(--secondary);
    border-bottom: 1.5px solid var(--secondary);

    transform: translateY(-2px) rotate(45deg);

    transition: transform 180ms ease;
  }

  .chevron.open {
    transform: translateY(2px) rotate(225deg);
  }

  /* Hierarchy and entrance animation */

  .children-clip {
    overflow: hidden;
  }

  .selector.secondary {
    transform-origin: center center;

    animation: child-enter 240ms cubic-bezier(0.16, 1, 0.3, 1) backwards;
  }

  @keyframes child-enter {
    from {
      transform: translateY(calc(-1 * var(--row-height))) scale(0.96);

      opacity: 0;
    }

    to {
      transform: translateY(0) scale(1);

      opacity: 1;
    }
  }

  /* Post detail area */

  .category-detail {
    min-width: 0;
    min-height: 240px;

    padding-left: 24px;
    border-left: 1px solid var(--border);
  }

  .category-detail h2 {
    margin: 8px 0;
    font-size: 1.4rem;
    font-weight: 500;
    overflow-wrap: anywhere;
  }

  .post-count,
  .placeholder {
    color: var(--muted);
    font-size: 0.875rem;
  }

  /* Narrow content areas */

  @container (max-width: 600px) {
    .category-layout {
      grid-template-columns: minmax(0, 1fr);
    }

    .category-detail {
      padding-left: 0;
      padding-top: 16px;

      border-left: 0;
      border-top: 1px solid var(--border);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .selector.secondary {
      animation: none;
    }

    .chevron {
      transition: none;
    }
  }
</style>
