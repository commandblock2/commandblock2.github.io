<script lang="ts">
    import type { Snippet } from 'svelte';

    import {
        revealBorder,
        revealItem
    } from 'fluent-reveal-svelte';

    interface Props {
        children: Snippet;
        href?: string;
        onclick?: (event: MouseEvent) => void;
        disabled?: boolean;

        variant?: 'filled' | 'outlined';
        size?: 'sm' | 'md' | 'lg';
    }

    let {
        children,
        href,
        onclick,
        disabled = false,
        variant = 'filled',
        size = 'md'
    }: Props = $props();

    const effects = {
        border: true,
        hover: true,
        click: true
    };
</script>

<div
    class="button-host"
    data-variant={variant}
    data-size={size}
    use:revealBorder
>
    {#if href !== undefined && !disabled}
        <a
            {href}
            {onclick}
            class="button"
            use:revealItem={effects}
        >
            <span class="reveal-press-content">
                {@render children()}
            </span>
        </a>
    {:else}
        <button
            type="button"
            {onclick}
            {disabled}
            class="button"
            use:revealItem={effects}
        >
            <span class="reveal-press-content">
                {@render children()}
            </span>
        </button>
    {/if}
</div>

<style>
    .button-host {
        --reveal-radius: 60px;
        --reveal-border-width: 1px;
        --reveal-border-color: #ffffff80;
        --reveal-hover-color: #ffffff18;
        --reveal-click-color: #ffffff40;

        display: inline-flex;
        width: fit-content;
        max-width: 100%;
        border-radius: 0;
    }

    .button {
        display: inline-flex;
        align-items: center;
        justify-content: center;

        box-sizing: border-box;
        border: 1px solid transparent;
        border-radius: 0;

        color: inherit;
        font: inherit;
        text-decoration: none;
        white-space: nowrap;
        cursor: pointer;
    }

    /* Variants */

    [data-variant="filled"] .button {
        background-color: #ffffff0d;
    }

    [data-variant="outlined"] .button {
        background-color: transparent;
        border-color: #404040;
    }

    /* Sizes */

    [data-size="sm"] .button {
        font-size: 0.85rem;
        line-height: 1rem;
        padding: 0.3rem 0.5rem;
    }

    [data-size="md"] .button {
        font-size: 1rem;
        line-height: 1.25;
        padding: 6px 8px 7px;
    }

    [data-size="lg"] .button {
        font-size: 1rem;
        min-height: 36px;
        padding: 0 16px;
    }

    .reveal-press-content {
        display: inline-flex;
        align-items: baseline;
        justify-content: center;
        gap: 0.6em;
    }

    .button:disabled {
        opacity: 0.4;
        cursor: default;
    }

    .button:focus-visible {
        outline: 1px solid #cccccc;
        outline-offset: -2px;
    }
</style>