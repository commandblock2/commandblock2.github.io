<script lang="ts">
  import RevealButton from "../ui/RevealButton.svelte";
  import type { TaxonomyTerm } from "../../types/zola";

  interface Props {
    tags: TaxonomyTerm[];
    variant?: "full" | "limited";
    limit?: number;
    showCount?: boolean;

    selected?: string;
    onSelect?: (tag: TaxonomyTerm) => void;
  }

  let {
    tags,
    variant = "full",
    limit = 10,
    showCount = true,
    selected,
    onSelect,
  }: Props = $props();

  let visibleTags = $derived.by(() => {
    const sorted = [...tags];

    if (variant === "limited") {
      return sorted
        .sort(
          (a, b) => b.pageCount - a.pageCount || a.name.localeCompare(b.name),
        )
        .slice(0, limit);
    }

    return sorted.sort((a, b) => a.name.localeCompare(b.name));
  });
</script>

<div class="tag-cloud">
  {#each visibleTags as tag (tag.permalink)}
    <RevealButton
      href={onSelect ? undefined : tag.permalink}
      onclick={onSelect ? () => onSelect?.(tag) : undefined}
      ariaPressed={onSelect ? selected === tag.permalink : undefined}
      variant="outlined"
      size="sm"
    >
      <span class="tag-content">
        <span class="tag-name">
          {tag.name}
        </span>

        {#if showCount}
          <span class="tag-count">
            {tag.pageCount}
          </span>
        {/if}
      </span>
    </RevealButton>
  {/each}
</div>

<style>
  .tag-cloud {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-start;

    column-gap: 0.35rem;
    row-gap: 0.5rem;
  }

  .tag-content {
    display: inline-flex;
    align-items: baseline;
    gap: 0.5em;

    white-space: nowrap;
  }

  .tag-count {
    color: var(--muted);
    font-size: 0.75em;
    font-variant-numeric: tabular-nums;
  }

  .tag-cloud :global(.button[aria-pressed="true"]) {
    background-color: var(--selected);
  }
</style>
