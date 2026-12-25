<script lang="ts">
    import type { ContentPage } from '../../types/zola';

    interface Props {
        page: ContentPage;
    }

    let { page }: Props = $props();
</script>

<article class="article">

    {#if page.date}
        <div class="article-meta">
            <time datetime={page.date}>
                {page.date}
            </time>

            {#if page.readingTime > 0}
                <span class="separator">·</span>

                <span>
                    {page.readingTime} min read
                </span>
            {/if}
        </div>
    {/if}

    <div class="article-body">
        {@html page.html}
    </div>

</article>

<style>
    .article {
        min-width: 0;
    }

    .article-meta {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 12px;

        margin-bottom: 24px;
        padding-bottom: 16px;

        border-bottom: 1px solid var(--border);

        color: var(--muted);
        font-size: 0.85rem;
    }

    .separator {
        color: var(--muted);
    }

    .article-body {
        color: var(--text);

        font-size: 1rem;
        line-height: 1.75;

        overflow-wrap: anywhere;
    }

    /* Headings */

    .article-body :global(h1),
    .article-body :global(h2),
    .article-body :global(h3),
    .article-body :global(h4),
    .article-body :global(h5),
    .article-body :global(h6) {
        color: var(--heading);
        font-weight: 500;
        line-height: 1.4;

        margin-top: 2rem;
        margin-bottom: 0.75rem;

        scroll-margin-top: 88px;
    }

    .article-body :global(h1) {
        font-size: 1.8rem;
    }

    .article-body :global(h2) {
        font-size: 1.5rem;
    }

    .article-body :global(h3) {
        font-size: 1.25rem;
    }

    .article-body :global(h4) {
        font-size: 1.1rem;
    }

    /* Paragraphs and lists */

    .article-body :global(p) {
        margin: 0 0 1.2rem;
    }

    .article-body :global(ul),
    .article-body :global(ol) {
        padding-left: 1.75rem;
        margin: 1rem 0;
    }

    .article-body :global(li) {
        margin: 0.35rem 0;
    }

    /* Links */

    .article-body :global(a) {
        color: var(--accent);

        text-decoration: underline;
        text-underline-offset: 3px;
    }

    .article-body :global(a:hover) {
        color: var(--heading);
    }

    /* Media */

    .article-body :global(img),
    .article-body :global(video) {
        display: block;

        max-width: 100%;
        height: auto;

        margin: 1.5rem auto;
    }

    .article-body :global(iframe) {
        max-width: 100%;
    }

    /* Blockquotes */

    .article-body :global(blockquote) {
        margin: 1.5rem 0;
        padding: 8px 20px;

        border-left: 3px solid var(--accent);

        background: var(--subtle);
        color: var(--secondary);
    }

    .article-body :global(blockquote > :last-child) {
        margin-bottom: 0;
    }

    /* Code */

    .article-body :global(code),
    .article-body :global(pre) {
        font-family:
            'Cascadia Code',
            'Consolas',
            monospace;

        font-size: 0.875rem;
    }

    .article-body :global(:not(pre) > code) {
        padding: 2px 5px;
        background: var(--subtle);
    }

    .article-body :global(pre) {
        box-sizing: border-box;

        max-width: 100%;
        padding: 16px;
        margin: 1.5rem 0;

        background: var(--surface);
        border: 1px solid var(--border);

        overflow-x: auto;

        line-height: 1.6;
        white-space: pre;
        overflow-wrap: normal;
    }

    .article-body :global(pre.giallo) {
        /* Override Zola's inline color-scheme so manual choices reach code tokens. */
        color-scheme: inherit !important;
    }

    /* Tables */

    .article-body :global(table) {
        display: block;
        max-width: 100%;

        margin: 1.5rem 0;

        border-collapse: collapse;
        overflow-x: auto;
    }

    .article-body :global(th),
    .article-body :global(td) {
        padding: 8px 12px;
        border: 1px solid var(--outline);
    }

    .article-body :global(th) {
        background: var(--subtle);
        font-weight: 500;
        text-align: left;
    }

    /* Horizontal rules */

    .article-body :global(hr) {
        margin: 2rem 0;

        border: 0;
        border-top: 1px solid var(--border);
    }

    .article-body :global(> :first-child) {
        margin-top: 0;
    }
</style>
