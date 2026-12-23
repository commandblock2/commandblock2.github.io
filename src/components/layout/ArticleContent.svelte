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

        border-bottom: 1px solid #353535;

        color: #999999;
        font-size: 0.85rem;
    }

    .separator {
        color: #666666;
    }

    .article-body {
        color: #d6d6d6;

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
        color: #eeeeee;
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
        color: #e0e0e0;

        text-decoration: underline;
        text-decoration-color: #777777;
        text-underline-offset: 3px;
    }

    .article-body :global(a:hover) {
        color: #ffffff;
        text-decoration-color: #ffffff;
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

        border-left: 3px solid #555555;

        background: #ffffff04;
        color: #aaaaaa;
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
        background: #ffffff0c;
    }

    .article-body :global(pre) {
        box-sizing: border-box;

        max-width: 100%;
        padding: 16px;
        margin: 1.5rem 0;

        background: #202020;
        border: 1px solid #353535;

        overflow-x: auto;

        line-height: 1.6;
        white-space: pre;
        overflow-wrap: normal;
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
        border: 1px solid #404040;
    }

    .article-body :global(th) {
        background: #252525;
        font-weight: 500;
        text-align: left;
    }

    /* Horizontal rules */

    .article-body :global(hr) {
        margin: 2rem 0;

        border: 0;
        border-top: 1px solid #353535;
    }

    .article-body :global(> :first-child) {
        margin-top: 0;
    }
</style>