import { mount } from 'svelte';
import App from './App.svelte';

import { loadBlogData } from './lib/zola';
import { registerEmbeds } from './lib/embeds.svelte';

import 'fluent-reveal-svelte/styles/reveal.css';
import './theme.css';

const target = document.getElementById('app');

if (!target) {
    throw new Error('App mount point not found');
}

const data = loadBlogData();
console.log(data)

const app = mount(App, {
    target,
    props: { data }
});

registerEmbeds(data);

export default app;
