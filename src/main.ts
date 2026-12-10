import { mount } from 'svelte';
import App from './App.svelte';

import 'fluent-reveal-svelte/styles/reveal.css';

const target = document.getElementById('app');

if (!target) {
    throw new Error('App mount point not found');
}

const app = mount(App, { target });

export default app;