import type {
    BlogData,
    Post,
    TaxonomyTerm
} from '../types/zola';

export function loadBlogData(): BlogData {
    const template =
        document.querySelector<HTMLTemplateElement>('#zola-data');

    if (!template) {
        throw new Error('Zola data template not found');
    }

    const root = template.content;

    const posts: Post[] = Array.from(
        root.querySelectorAll<HTMLElement>('[data-post]')
    ).map(({ dataset }) => ({
        title: dataset.title ?? '',
        permalink: dataset.permalink ?? '',
        description: dataset.description ?? '',
        date: dataset.date ?? '',
        readingTime: Number(dataset.readingTime ?? 0)
    }));

    function loadTerms(selector: string): TaxonomyTerm[] {
        return Array.from(
            root.querySelectorAll<HTMLElement>(selector)
        ).map(({ dataset }) => ({
            name: dataset.name ?? '',
            permalink: dataset.permalink ?? '',
            pageCount: Number(dataset.pageCount ?? 0)
        }));
    }

    return {
        posts,
        tags: loadTerms('[data-tag]'),
        categories: loadTerms('[data-category]')
    };
}