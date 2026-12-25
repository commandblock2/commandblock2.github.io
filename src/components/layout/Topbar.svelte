<script lang="ts">
    import RevealButton from '../ui/RevealButton.svelte';
    import BlogSearch from './BlogSearch.svelte';
    import ThemePicker from './ThemePicker.svelte';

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
    <BlogSearch />
    <ThemePicker />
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
        min-width: 0;
        margin-inline-end: auto;

        font-size: 0.875rem;
        color: var(--text);
    }

    nav a, [aria-current] {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    a {
        color: var(--muted);
        text-decoration: none;
    }

    a:hover {
        color: var(--heading);
    }

    .separator {
        color: var(--muted);
    }

    .menu-toggle {
        display: none;
    }

    @media (max-width: 850px) {
        .menu-toggle {
            display: block;
        }
    }

    @media (max-width: 480px) {
        .topbar-content, nav {
            gap: 8px;
        }

        nav a:not(:last-of-type), nav a:not(:last-of-type) + .separator {
            display: none;
        }
    }

    @media (max-width: 380px) {
        .separator, a ~ [aria-current] {
            display: none;
        }
    }

</style>
