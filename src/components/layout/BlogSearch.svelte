<script lang="ts">
    import { revealBorder, revealItem } from 'fluent-reveal-svelte';
    import { loadSearchIndex, search, type SearchDocument } from '../../lib/search';

    const effects = { border: true, hover: true, click: true };
    let dialog: HTMLDialogElement;
    let input: HTMLInputElement;
    let pages = $state.raw<SearchDocument[]>([]);
    let loading = $state(false);
    let failed = $state(false);
    let query = $state('');
    const results = $derived(search(pages, query));
    const shortcut = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘K' : 'Ctrl+K';

    async function load() {
        if (pages.length || loading) return;
        loading = true;
        failed = false;
        try {
            pages = await loadSearchIndex();
        } catch {
            failed = true;
        } finally {
            loading = false;
        }
    }

    function handleToggle(event: ToggleEvent) {
        if (event.newState === 'open') {
            input.focus();
            void load();
        } else {
            query = '';
        }
    }

    function handleKey(event: KeyboardEvent) {
        if (event.isComposing || event.defaultPrevented) return;
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
            event.preventDefault();
            dialog.showPopover();
            input.focus();
            input.select();
            return;
        }
        if (!dialog.matches(':popover-open') || !results.length) return;

        if (!['Enter', 'ArrowDown', 'ArrowUp'].includes(event.key)) return;
        const links = Array.from(dialog.querySelectorAll('a'));
        if (event.target === input && event.key === 'Enter') {
            event.preventDefault();
            links[0]?.click();
        } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            const index = links.findIndex(link => link === event.target);
            if (index < 0 && event.target !== input) return;
            event.preventDefault();
            const next = index + (event.key === 'ArrowDown' ? 1 : -1);
            (links[next] ?? input).focus();
        }
    }
</script>

<svelte:window onkeydown={handleKey} />

{#snippet magnifier()}
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
        <circle cx="10" cy="10" r="7" />
        <path d="m15 15 6 6" />
    </svg>
{/snippet}

{#snippet highlighted(parts: string[])}
    {#each parts as part, index}
        {#if index % 2}<mark>{part}</mark>{:else}{part}{/if}
    {/each}
{/snippet}

<div class="search-trigger" use:revealBorder>
    <button
        type="button"
        aria-label="Search blog"
        aria-haspopup="dialog"
        aria-keyshortcuts="Control+k Meta+k"
        title="Search ({shortcut})"
        popovertarget="blog-search"
        use:revealItem={effects}
    >
        <span class="reveal-press-content">{@render magnifier()}</span>
    </button>
</div>

<dialog
    bind:this={dialog}
    id="blog-search"
    popover="auto"
    aria-label="Search blog"
    ontoggle={handleToggle}
>
    <div class="search-frame" use:revealBorder>
        <div class="search-bar" use:revealItem={{ border: true, hover: false, click: false }}>
            {@render magnifier()}
            <input
                bind:this={input}
                bind:value={query}
                type="text"
                aria-label="Search titles and content"
                placeholder="Search titles and content"
                autocomplete="off"
                spellcheck="false"
                maxlength="120"
            />
            <div use:revealBorder>
                <button type="button" aria-label="Close search"
                    popovertarget="blog-search" popovertargetaction="hide" use:revealItem={effects}>
                    <span class="reveal-press-content">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                            <path d="m6 6 12 12M6 18 18 6" />
                        </svg>
                    </span>
                </button>
            </div>
        </div>
    </div>

    <div class="status" role="status">
        {#if loading}
            Loading search…
        {:else if failed}
            Couldn’t load search. <button type="button" onclick={load}>Try again</button>
        {:else if query.trim() && !results.length}
            No results for “{query.trim()}”.
        {:else if results.length}
            {results.length} {results.length === 1 ? 'result' : 'results'}
            <span>↑ ↓ Navigate · Enter Open · Esc Close</span>
        {/if}
    </div>

    {#if results.length}
        {#key query}
            <ul>
                {#each results as result (result.url)}
                    <li use:revealBorder>
                        <a href={result.url} onclick={() => dialog.hidePopover()} use:revealItem={effects}>
                            <span class="reveal-press-content">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true">
                                    <path d="M5 2h9l5 5v15H5z M14 2v5h5 M8 11h8 M8 15h8 M8 18h5" />
                                </svg>
                                <span class="summary">
                                    <span class="title">{@render highlighted(result.title)}</span>
                                    {#if result.excerpt.length}
                                        <span class="excerpt">{@render highlighted(result.excerpt)}</span>
                                    {/if}
                                </span>
                            </span>
                        </a>
                    </li>
                {/each}
            </ul>
        {/key}
    {/if}
</dialog>

<style>
    .search-trigger, dialog {
        --reveal-radius: 60px;
        --reveal-border-width: 1px;
        --reveal-focus-width: 1px;
        --reveal-focus-offset: -2px;
    }

    svg {
        flex: none;
        width: 18px;
        height: 18px;
    }

    button {
        display: flex;
        align-items: center;
        justify-content: center;
        border: 0;
        padding: 0;
        font: inherit;
        color: inherit;
        background: transparent;
        cursor: pointer;
    }

    .search-trigger button {
        width: 38px;
        height: 38px;
    }

    dialog {
        position: fixed;
        inset: var(--topbar-height) var(--gap) auto auto;
        width: min(460px, 100% - 2 * var(--gap));
        max-width: none;
        max-height: min(600px, 100dvh - var(--topbar-height) - 16px);
        margin: 0;
        padding: 0;
        border: 1px solid var(--outline);
        background: var(--page);
        color: var(--text);
        box-shadow: 0 6px 18px #0002, 0 2px 4px #0001;
    }

    dialog:popover-open {
        display: flex;
        flex-direction: column;
    }

    @supports (backdrop-filter: blur(1px)) {
        dialog {
            background: color-mix(in srgb, var(--page) 86%, transparent);
            backdrop-filter: blur(28px) saturate(130%);
        }
    }

    @media (prefers-reduced-motion: no-preference) {
        dialog:popover-open {
            animation: reveal-search 150ms ease-out;
        }

        @keyframes reveal-search {
            from { opacity: 0; clip-path: inset(0 0 18%); }
            to { opacity: 1; clip-path: inset(0); }
        }
    }

    .search-frame {
        --reveal-border-width: 2px;
        margin: 12px;
    }

    .search-bar {
        --reveal-border-width: 1px;
        display: flex;
        align-items: center;
        gap: 10px;
        padding-left: 10px;
        border: 2px solid var(--outline);
        background: var(--surface);
        color: var(--secondary);
    }

    .search-bar:global(.reveal-focus-visible) {
        /* Keep the focused field below the frame's reveal overlay (z-index 2). */
        --reveal-focus-z-index: 1;
        --reveal-focus-width: 0px;
        --reveal-focus-color: transparent;
    }

    .search-bar button {
        width: 36px;
        height: 36px;
    }

    input {
        flex: 1;
        min-width: 0;
        padding: 0;
        border: 0;
        background: transparent;
        outline: none;
        color: var(--text);
        font: inherit;
        font-size: 1rem;
    }

    input::placeholder {
        color: var(--muted);
    }

    .status {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        font-size: 0.8rem;
        color: var(--secondary);
        overflow-wrap: anywhere;
    }

    .status:not(:empty) {
        padding: 0 16px 10px;
    }

    .status span {
        margin-inline-start: auto;
        color: var(--muted);
    }

    .status button {
        color: var(--accent);
        text-decoration: underline;
    }

    ul {
        overflow-y: auto;
        overscroll-behavior: contain;
        margin: 0;
        padding: 0 0 6px;
        list-style: none;
    }

    a {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 10px 16px;
        color: inherit;
        text-decoration: none;
    }

    a svg {
        width: 22px;
        height: 22px;
        color: var(--secondary);
    }

    .summary {
        display: grid;
        min-width: 0;
        gap: 3px;
    }

    .title {
        font-size: 0.9375rem;
        font-weight: 500;
        overflow-wrap: anywhere;
    }

    .excerpt {
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
        overflow: hidden;
        overflow-wrap: anywhere;
        font-size: 0.8125rem;
        line-height: 1.4;
        color: var(--muted);
    }

    a:hover, .search-bar button:hover {
        background: var(--subtle);
    }

    a:focus-visible {
        background: var(--selected);
        outline: 1px solid var(--accent);
        outline-offset: -2px;
    }

    mark {
        background: transparent;
        color: var(--accent);
        font-weight: 600;
    }

    @media (max-width: 850px) {
        dialog {
            --gap: 16px;
        }
    }

    @media (max-width: 480px) {
        dialog {
            --gap: 0px;
        }

        .status span {
            display: none;
        }
    }
</style>
