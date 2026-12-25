<script lang="ts">
    import TagCloud from './TagCloud.svelte';
    import type { TaxonomyTerm } from '../../types/zola';

    interface Props {
        tags: TaxonomyTerm[];
    }

    let { tags }: Props = $props();
</script>

<div class="right-panel">
    {#if tags.length > 0}
        <section>
            <h3>Trending Tags</h3>

            <TagCloud
                {tags}
                variant="limited"
                limit={10}
                showCount={false}
            />
        </section>
    {/if}
</div>

<style>
    .right-panel {
        display: flex;
        flex-direction: column;
        gap: 24px;
    }

    h3 {
        margin: 0 0 16px;
        font-size: 1.05rem;
        font-weight: 500;
        color: var(--secondary);
    }
</style>