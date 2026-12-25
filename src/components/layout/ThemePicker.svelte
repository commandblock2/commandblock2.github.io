<script lang="ts">
    import { revealBorder, revealItem } from 'fluent-reveal-svelte';

    const themes = [
        { value: 'light', label: 'Light theme' },
        { value: 'system', label: 'Use system theme' },
        { value: 'dark', label: 'Dark theme' },
    ] as const;
    type Theme = typeof themes[number]['value'];

    const root = document.documentElement;
    let selected = $state(root.dataset.theme ?? 'system');

    function apply(theme: Theme) {
        selected = theme;
        if (theme === 'system') delete root.dataset.theme;
        else root.dataset.theme = theme;
    }

    function choose(theme: Theme) {
        apply(theme);
        try {
            if (theme === 'system') localStorage.removeItem('theme');
            else localStorage.setItem('theme', theme);
        } catch {
            // The current page still works when storage is disabled.
        }
    }

    function sync(event: StorageEvent) {
        if (event.key !== 'theme' && event.key !== null) return;
        const theme = event.newValue;
        apply(theme === 'light' || theme === 'dark' ? theme : 'system');
    }
</script>

<svelte:window onstorage={sync} />

<fieldset>
    <legend>Color theme</legend>
    {#each themes as { value: theme, label }}
        <div class="theme-option" use:revealBorder>
            <label title={label} use:revealItem={{ border: true, hover: true, click: true }}>
                <input
                    type="radio"
                    name="theme"
                    value={theme}
                    aria-label={label}
                    checked={selected === theme}
                    onchange={() => choose(theme)}
                />
                <span class="reveal-press-content">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                        stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        {#if theme === 'light'}
                            <circle cx="12" cy="12" r="4" />
                            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
                        {:else if theme === 'system'}
                            <rect x="2" y="4" width="20" height="13" rx="2" />
                            <path d="M12 17v4m-4 0h8" />
                        {:else}
                            <path d="M20.8 14.1A9 9 0 0 1 9.9 3.2a9 9 0 1 0 10.9 10.9Z" />
                        {/if}
                    </svg>
                </span>
            </label>
        </div>
    {/each}
</fieldset>

<style>
    fieldset {
        display: flex;
        flex: none;
        margin: 0;
        padding: 0;
        border: 0;
    }

    legend {
        position: absolute;
        clip-path: inset(50%);
    }

    .theme-option {
        --reveal-radius: 60px;
        --reveal-border-width: 1px;
        --reveal-focus-width: 1px;
        --reveal-focus-offset: -2px;
    }

    label {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 38px;
        height: 38px;
        cursor: pointer;
    }

    input {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        margin: 0;
        opacity: 0;
        cursor: inherit;
    }

    .reveal-press-content {
        pointer-events: none;
    }

    svg {
        width: 18px;
        height: 18px;
    }
</style>
