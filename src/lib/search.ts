export interface SearchDocument {
    url: string;
    title: string;
    body: string;
}

export async function loadSearchIndex(): Promise<SearchDocument[]> {
    const response = await fetch('/search_index.en.json');
    if (!response.ok) throw new Error(`Search index returned ${response.status}`);

    const pages: SearchDocument[] = await response.json();
    return pages.filter(page => page.title.trim()).map(page => ({
        title: page.title,
        url: new URL(page.url).pathname,
        body: page.body
            .replaceAll('&lt;', '<')
            .replaceAll('&gt;', '>')
            .replaceAll('&amp;', '&')
            .replace(/\s+/gu, ' ').trim(),
    }));
}

// Match literal substrings so unsegmented Chinese and punctuation in code work too.
export function search(pages: SearchDocument[], query: string) {
    const phrase = query.trim().toLowerCase().replace(/\s+/gu, ' ');
    if (!phrase) return [];

    const terms = [...new Set(phrase.split(' '))].sort((a, b) => b.length - a.length);
    const escaped = terms.map(term => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const pattern = new RegExp(`(${escaped.join('|')})`, 'iu');
    const results = [];

    for (const page of pages) {
        const title = page.title.toLowerCase();
        const body = page.body.toLowerCase();
        if (!terms.every(term => title.includes(term) || body.includes(term))) continue;

        const titleHits = terms.filter(term => title.includes(term)).length;
        const phraseIndex = body.indexOf(phrase);
        let score = titleHits * 2 + Number(phraseIndex >= 0);
        if (title.includes(phrase)) score += 2;
        if (title === phrase) score += 2;

        const first = phraseIndex >= 0 ? phraseIndex : page.body.search(pattern);
        const start = Math.max(0, first - 48);
        const end = start + 180;
        const excerpt = (start ? '…' : '') + page.body.slice(start, end)
            + (end < page.body.length ? '…' : '');

        // Captured matches occupy odd indexes. Render the parts as text, never HTML.
        results.push({
            url: page.url,
            title: page.title.split(pattern),
            excerpt: excerpt ? excerpt.split(pattern) : [],
            score,
        });
    }
    return results.sort((a, b) => b.score - a.score);
}
