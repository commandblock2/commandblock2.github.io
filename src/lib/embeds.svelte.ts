import { mount, unmount } from 'svelte';
import TagCloud from '../components/layout/TagCloud.svelte';
import type { BlogData, TaxonomyTerm } from '../types/zola';

type Instance = ReturnType<typeof mount>;

function defineEmbed(name: string, render: (target: HTMLElement) => Instance) {
    customElements.define(name, class extends HTMLElement {
        private instance?: Instance;

        connectedCallback() {
            // Mount in the light DOM so Reveal can find the surrounding container.
            this.style.display = 'block';
            this.instance = render(this);
        }

        disconnectedCallback() {
            if (this.instance) {
                void unmount(this.instance);
                this.instance = undefined;
            }
        }
    });
}

export function registerEmbeds({ tags }: BlogData) {
    defineEmbed('blog-tag-demo', target => {
        let selected = $state<string>();

        return mount(TagCloud, {
            target,
            props: {
                tags,
                showCount: false,
                get selected() { return selected; },
                onSelect(tag: TaxonomyTerm) {
                    selected = selected === tag.permalink ? undefined : tag.permalink;
                }
            }
        });
    });
}
