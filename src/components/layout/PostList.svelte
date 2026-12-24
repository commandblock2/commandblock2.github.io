<script lang="ts">
    import type { Post } from '../../types/zola';

    interface Props {
        posts: Post[];
    }

    let { posts }: Props = $props();
</script>

<ul class="post-list">
    {#each posts as post (post.permalink)}
        <li>
            <a href={post.permalink}>
                {post.title}
            </a>

            <time datetime={post.date}>
                {post.date}
            </time>
        </li>
    {:else}
        <li>No posts found.</li>
    {/each}
</ul>

<style>
    .post-list {
        list-style: none;
        padding: 0;
        margin: 24px 0;
    }

    li {
        display: flex;
        align-items: baseline;
        gap: 16px;
        padding: 10px 0;
    }

    li::before {
        content: "";
        width: 5px;
        height: 5px;
        flex-shrink: 0;
        align-self: center;
        border-radius: 50%;
        background: var(--muted);
    }

    a {
        flex: 1;
        min-width: 0;

        color: inherit;
        text-decoration: none;
    }

    a:hover {
        text-decoration: underline;
    }

    time {
        font-size: 0.85rem;
        color: var(--muted);
        white-space: nowrap;
    }

    @media (max-width: 500px) {
        li {
            flex-wrap: wrap;
        }
    }
</style>