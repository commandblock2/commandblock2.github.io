<script lang="ts">
  import type { Snippet } from "svelte";

  import { revealBorder, revealItem } from "fluent-reveal-svelte";

  interface Props {
    children: Snippet;
    href?: string;
    onclick?: (event: MouseEvent) => void;
  }

  let { children, href, onclick }: Props = $props();
</script>

<div class="card-host" use:revealBorder>
    <svelte:element
        this={href ? 'a' : 'button'}
        {href}
        type={href ? undefined : 'button'}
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
    </svelte:element>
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

    background: rgba(255, 255, 255, 0.07);

    color: inherit;
    font: inherit;
    text-align: left;
    cursor: pointer;
    text-decoration: none;
  }

  .reveal-press-content {
    display: block;
    width: 100%;
  }

  .card:focus-visible {
    outline: 2px solid #cccccc;
    outline-offset: 3px;
  }
</style>
