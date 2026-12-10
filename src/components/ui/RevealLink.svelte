<script lang="ts">
    import type { Snippet } from 'svelte';

    import {
        revealBorder,
        revealItem
    } from 'fluent-reveal-svelte';

    interface Props {
        href: string;
        active?: boolean;
        children: Snippet;
    }

    let {
        href,
        active = false,
        children
    }: Props = $props();
</script>

<div class="link-host" use:revealBorder>
    <a
        {href}
        class="link"
        class:active
        aria-current={active ? 'page' : undefined}
        use:revealItem={{
            border: true,
            hover: true,
            click: true
        }}
    >
        <span class="reveal-press-content">
            {@render children()}
        </span>
    </a>
</div>

<style>
    .link-host {
        border-radius: 8px;
    }

    .link {
        display: block;
        padding: 12px 16px;

        border-radius: inherit;
        border: 1px solid transparent;

        color: #aaaab6;
        text-decoration: none;
        font-size: 0.875rem;
        font-weight: 600;

        transition: color 150ms ease;
    }

    .link:hover {
        color: #ffffff;
    }

    .link.active {
        background-color: #ffffff12;
        color: #ffffff;
    }

    .link:focus-visible {
        outline: 2px solid #8adfff;
        outline-offset: 3px;
    }

    .reveal-press-content {
        display: flex;
        align-items: center;
        gap: 12px;
    }
</style>