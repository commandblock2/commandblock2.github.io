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
    /* Independent reveal parameters */
    --reveal-radius: 60px;
    --reveal-border-width: 1px;
    --reveal-border-color: rgba(255, 255, 255, 0.5);
    --reveal-border-fade-stop: 100%;
    --reveal-border-transition: 150ms;

    --reveal-hover-color: rgba(255, 255, 255, 0.1);
    --reveal-click-color: rgba(255, 255, 255, 0.3);

    --reveal-focus-color: rgba(255, 255, 255, 0.8);
    --reveal-focus-width: 1px;
    --reveal-focus-offset: -2px;
    --reveal-focus-glow: 0px;
    --reveal-focus-glow-soft: 0px;

    width: 100%;
    border-radius: 0;
}

.link {
    display: flex;
    align-items: center;

    width: 100%;
    min-height: 40px;
    padding: 0 24px;

    border-radius: 0;
    border: 0;

    color: #e6e6e6;
    background: transparent;

    text-decoration: none;
    font-size: 0.875rem;
    font-weight: 400;
}

.link:hover {
    background-color: #ffffff08;
}

.link.active {
    background-color: #ffffff15;
    color: #ffffff;
}

.link:focus-visible {
    outline: 1px solid #cccccc;
    outline-offset: -2px;
}

.reveal-press-content {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
}
</style>