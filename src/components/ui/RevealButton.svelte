<script lang="ts">
    import type { Snippet } from 'svelte';

    import {
        revealBorder,
        revealItem
    } from 'fluent-reveal-svelte';

    interface Props {
        children: Snippet;
        onclick?: (event: MouseEvent) => void;
        disabled?: boolean;
    }

    let {
        children,
        onclick,
        disabled = false
    }: Props = $props();
</script>

<div class="button-host" use:revealBorder>
    <button
        type="button"
        {onclick}
        {disabled}
        use:revealItem={{
            border: true,
            hover: true,
            click: true
        }}
    >
        <span class="reveal-press-content">
            {@render children()}
        </span>
    </button>
</div>

<style>
    .button-host {
        --reveal-radius: 60px;
        --reveal-border-width: 1px;
        --reveal-border-color: #ffffff80;
        --reveal-hover-color: #ffffff18;
        --reveal-click-color: #ffffff40;

        display: inline-flex;
        border-radius: 0;
    }

    button {
        display: flex;
        align-items: center;
        justify-content: center;

        min-height: 36px;
        padding: 0 16px;

        border: 0;
        border-radius: 0;
        background: #ffffff0d;

        color: inherit;
        font: inherit;
        cursor: pointer;
    }

    button:disabled {
        opacity: 0.4;
        cursor: default;
    }

    button:focus-visible {
        outline: 1px solid #cccccc;
        outline-offset: -2px;
    }

    .reveal-press-content {
        display: flex;
        align-items: center;
        justify-content: center;
    }
</style>