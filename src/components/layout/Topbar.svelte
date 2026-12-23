<script lang="ts">
    import RevealButton from '../ui/RevealButton.svelte';

    interface Breadcrumb {
        label: string;
        href?: string;
    }

    interface Props {
        breadcrumbs?: Breadcrumb[];
        onMenuClick?: () => void;
    }

    let {
        breadcrumbs = [],
        onMenuClick
    }: Props = $props();
</script>

<div class="topbar-content">
    <div class="menu-toggle">
        <RevealButton onclick={onMenuClick}>
            Menu
        </RevealButton>
    </div>

    <nav aria-label="Breadcrumb">
        {#each breadcrumbs as crumb, index}
            {#if index > 0}
                <span class="separator">/</span>
            {/if}

            {#if crumb.href}
                <a href={crumb.href}>
                    {crumb.label}
                </a>
            {:else}
                <span aria-current="page">
                    {crumb.label}
                </span>
            {/if}
        {/each}
    </nav>
</div>

<style>
    .topbar-content {
        display: flex;
        align-items: center;
        gap: 16px;
        width: 100%;
        height: 100%;
    }

    nav {
        display: flex;
        align-items: center;
        gap: 12px;

        font-size: 0.875rem;
        color: #e6e6e6;
    }

    a {
        color: #a0a0a0;
        text-decoration: none;
    }

    a:hover {
        color: #ffffff;
    }

    .separator {
        color: #707070;
    }

    .menu-toggle {
        display: none;
    }

    @media (max-width: 850px) {
        .menu-toggle {
            display: block;
        }
    }
</style>