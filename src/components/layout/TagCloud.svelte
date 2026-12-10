<script lang="ts">
    import RevealButton from '../ui/RevealButton.svelte';

    interface Tag {
        name: string;
        permalink: string;
        pageCount: number;
    }

    interface Props {
        tags: Tag[];
        variant?: 'full' | 'limited';
        limit?: number;
        showCount?: boolean;
    }

    let {
        tags,
        variant = 'full',
        limit = 10,
        showCount = true
    }: Props = $props();

    let visibleTags = $derived.by(() => {
        const sorted = [...tags];

        if (variant === 'limited') {
            return sorted
                .sort((a, b) =>
                    b.pageCount - a.pageCount ||
                    a.name.localeCompare(b.name)
                )
                .slice(0, limit);
        }

        return sorted.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    });
</script>

<div class="tag-cloud">
    {#each visibleTags as tag (tag.permalink)}
        <RevealButton
            href={tag.permalink}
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
        row-gap: 0.35rem;
    }

    .tag-content {
        display: inline-flex;
        align-items: baseline;
        gap: 0.5em;

        white-space: nowrap;
    }

    .tag-count {
        color: #999999;
        font-size: 0.75em;
        font-variant-numeric: tabular-nums;
    }
</style>