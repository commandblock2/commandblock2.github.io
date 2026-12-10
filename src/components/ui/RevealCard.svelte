<script lang="ts">
    import type { Snippet } from 'svelte';

    import {
        revealBorder,
        revealItem
    } from 'fluent-reveal-svelte';

    interface Props {
        children: Snippet;
        onclick?: (event: MouseEvent) => void;
    }

    let { children, onclick }: Props = $props();
</script>

<div class="card-host" use:revealBorder>
    <button
        type="button"
        class="card"
        use:revealItem={{
            border: true,
            hover: true,
            click: true
        }}
        {onclick}
    >
        <span class="reveal-press-content">
            {@render children()}
        </span>
    </button>
</div>

<style>
    .card-host {
        border-radius: 12px;
    }

    .card {
        display: block;
        width: 100%;
        padding: 24px;

        border-radius: inherit;
        border: 1px solid #ffffff15;

        background: rgba(70, 75, 85, 0.25);

        color: inherit;
        font: inherit;
        text-align: left;
        cursor: pointer;
    }

    .reveal-press-content {
        display: block;
        width: 100%;
    }

    .card:focus-visible {
        outline: 2px solid #8adfff;
        outline-offset: 3px;
    }
</style>