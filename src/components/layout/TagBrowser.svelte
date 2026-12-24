<script lang="ts">
    import TagCloud from './TagCloud.svelte';
    import PostList from './PostList.svelte';

    import type {
        Post,
        TaxonomyTerm
    } from '../../types/zola';

    interface Props {
        tags: TaxonomyTerm[];
        posts: Post[];
    }

    let { tags, posts }: Props = $props();

    let selectedPermalink = $state<string>();

    let selectedTag = $derived(
        tags.find(tag =>
            tag.permalink === selectedPermalink
        )
    );

    let selectedPosts = $derived(
        selectedTag
            ? posts.filter(post =>
                post.tags.includes(selectedTag!.name)
            )
            : []
    );

    function select(tag: TaxonomyTerm): void {
        selectedPermalink = tag.permalink;
    }
</script>

<div class="tag-workspace">
    <div class="tag-layout">

        <div class="tag-selector">
            <TagCloud
                {tags}
                selected={selectedPermalink}
                onSelect={select}
            />
        </div>

        <section class="tag-detail">
            {#if selectedTag}
                <div aria-live="polite">
                    <h2>{selectedTag.name}</h2>

                    <p class="post-count">
                        {selectedPosts.length}
                        {selectedPosts.length === 1
                            ? 'post'
                            : 'posts'}
                    </p>
                </div>

                <PostList posts={selectedPosts} />

            {:else}

                <p class="placeholder">
                    Select a tag to view its posts.
                </p>

            {/if}
        </section>

    </div>
</div>

<style>
    .tag-workspace {
        container-type: inline-size;
    }

    .tag-layout {
        display: grid;
        grid-template-columns:
            minmax(0, 1fr)
            minmax(0, 1.25fr);

        align-items: start;
        gap: 24px;
    }

    .tag-selector {
        min-width: 0;
    }

    .tag-detail {
        min-width: 0;
        min-height: 240px;

        padding-left: 24px;
        border-left: 1px solid var(--border);
    }

    h2 {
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

    @container (max-width: 600px) {
        .tag-layout {
            grid-template-columns: minmax(0, 1fr);
        }

        .tag-detail {
            padding-left: 0;
            padding-top: 16px;

            border-left: 0;
            border-top: 1px solid var(--border);
        }
    }
</style>