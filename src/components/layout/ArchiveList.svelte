<script lang="ts">
    import RevealLink from '../ui/RevealLink.svelte';
    import type { Post } from '../../types/zola';

    interface Props {
        posts: Post[];
    }

    interface YearGroup {
        year: string;
        posts: Post[];
    }

    let { posts }: Props = $props();

    let groups = $derived.by(() => {
        const sorted = [...posts].sort(
            (a, b) => b.date.localeCompare(a.date)
        );

        const years = new Map<string, Post[]>();

        for (const post of sorted) {
            if (!post.date) continue;

            const year = post.date.slice(0, 4);

            if (!years.has(year)) {
                years.set(year, []);
            }

            years.get(year)!.push(post);
        }

        return Array.from(
            years,
            ([year, posts]): YearGroup => ({
                year,
                posts
            })
        );
    });

    const dateFormatter = new Intl.DateTimeFormat(
        'en-US',
        {
            month: 'short',
            day: '2-digit',
            timeZone: 'UTC'
        }
    );

    function formatDate(date: string): string {
        return dateFormatter.format(new Date(date));
    }
</script>

<div class="archive-list">
    {#each groups as group (group.year)}
        <section class="year-group">

            <h2 class="year-heading">
                {group.year}
            </h2>

            <div class="year-posts">
                {#each group.posts as post (post.permalink)}
                    <RevealLink href={post.permalink}>
                        <span class="archive-entry">

                            <time
                                class="post-date"
                                datetime={post.date}
                            >
                                {formatDate(post.date)}
                            </time>

                            <span class="post-title">
                                {post.title}
                            </span>

                        </span>
                    </RevealLink>
                {/each}
            </div>

        </section>
    {:else}
        <p>No archived posts found.</p>
    {/each}
</div>

<style>
    .archive-list {
        display: flex;
        flex-direction: column;
        gap: 28px;
    }

    .year-group {
        min-width: 0;
    }

    .year-heading {
        margin: 0 0 12px;
        padding-left: 12px;

        font-size: 1.5rem;
        font-weight: 400;
        color: var(--text);
    }

    .year-posts {
        display: flex;
        flex-direction: column;
    }

    .year-posts :global(.link-host) {
        width: 100%;
        min-width: 0;
    }

    .year-posts :global(.link) {
        box-sizing: border-box;

        width: 100%;
        min-height: 40px;
        padding: 8px 12px;
    }

    .year-posts :global(.reveal-press-content) {
        width: 100%;
        min-width: 0;
    }

    .archive-entry {
        display: grid;
        grid-template-columns:
            64px minmax(0, 1fr);

        align-items: baseline;
        gap: 16px;

        width: 100%;
        text-align: left;
    }

    .post-date {
        color: var(--muted);
        font-size: 0.8rem;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
    }

    .post-title {
        color: var(--text);
        font-size: 0.9rem;
        overflow-wrap: anywhere;
    }
</style>