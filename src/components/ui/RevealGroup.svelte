<script lang="ts">
    import type { Snippet } from 'svelte';

    import {
        revealContainer,
        type RevealContainerOptions
    } from 'fluent-reveal-svelte';

    interface Props {
        children: Snippet;
        options?: RevealContainerOptions;
    }

    let { children, options = {} }: Props = $props();
</script>

<div class="reveal-group" use:revealContainer={options}>
    {@render children()}
</div>

<style>
    .reveal-group {
        min-height: 100dvh;
        width: 100%;
    }
</style>