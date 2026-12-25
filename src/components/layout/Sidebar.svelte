<script lang="ts">
  import RevealLink from "../ui/RevealLink.svelte";

  interface NavigationItem {
    label: string;
    href: string;
  }

  interface Props {
    title: string;
    subtitle?: string;
    avatar?: string;
    currentPath?: string;
  }

  let { title, subtitle, avatar, currentPath = "/" }: Props = $props();

  const navigation: NavigationItem[] = [
    { label: "Home", href: "/" },
    { label: "Categories", href: "/categories/" },
    { label: "Tags", href: "/tags/" },
    { label: "Archives", href: "/archives/" },
    { label: "About", href: "/about/" },
  ];

  function isActive(href: string): boolean {
    if (href === "/") {
      return currentPath === "/";
    }

    return currentPath.startsWith(href);
  }
</script>

<div class="sidebar">
  <div class="identity">
    {#if avatar}
      <img class="avatar" src={avatar} alt="" />
    {:else}
      <div class="avatar placeholder">
        {title.charAt(0)}
      </div>
    {/if}

    <a class="title" href="/">
      {title}
    </a>

    {#if subtitle}
      <p class="subtitle">{subtitle}</p>
    {/if}
  </div>

  <nav aria-label="Main navigation">
    {#each navigation as item (item.href)}
      <RevealLink href={item.href} active={isActive(item.href)}>
        {item.label}
      </RevealLink>
    {/each}
  </nav>

  <div class="bottom">Sidebar footer</div>
</div>

<style>
.sidebar {
    display: flex;
    flex-direction: column;
    min-height: 100%;
    width: 100%;
    gap: 16px;
}

  .identity {
    padding: 32px 24px 16px;
  }

  .avatar {
    display: block;
    width: 96px;
    height: 96px;
    border-radius: 50%;
    object-fit: cover;
    margin-bottom: 20px;
  }

  .placeholder {
    display: grid;
    place-items: center;
    font-size: 2rem;
    font-weight: 600;
    background: var(--selected);
    color: var(--heading);
  }

  .title {
    display: block;

    color: inherit;
    text-decoration: none;
    font-size: 1.5rem;
    font-weight: 700;
  }

.subtitle {
    color: var(--muted);
}

nav {
    display: flex;
    flex-direction: column;

    width: 100%;
    padding: 0;
    margin: 0;
    gap: 0;

    flex: 1;
}

.bottom {
    padding: 16px 24px;
    color: var(--muted);
    font-size: 0.75rem;
}
</style>
