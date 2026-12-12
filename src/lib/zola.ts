import type {
    BlogData,
    Post,
    TaxonomyTerm,
    PageView,
    Breadcrumb,
    ContentPage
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
    ).map(element => {
        const { dataset } = element;
        return {
            title: dataset.title ?? '',
            permalink: dataset.permalink ?? '',
            description: dataset.description ?? '',
            date: dataset.date ?? '',
            readingTime: Number(dataset.readingTime ?? 0),

            categories: Array.from(
                element.querySelectorAll<HTMLElement>(
                    '[data-post-category]'
                )
            ).map(category =>
                category.dataset.postCategory ?? ''
            ).filter(Boolean),
            tags: Array.from(
                element.querySelectorAll<HTMLElement>(
                    '[data-post-tag]'
                )
            ).map(tag =>
                tag.dataset.postTag ?? ''
            ).filter(Boolean)
        };
    });

    function loadTerms(selector: string): TaxonomyTerm[] {
        return Array.from(
            root.querySelectorAll<HTMLElement>(selector)
        ).map(({ dataset }) => ({
            name: dataset.name ?? '',
            permalink: dataset.permalink ?? '',
            pageCount: Number(dataset.pageCount ?? 0)
        }));
    }

    const breadcrumbs: Breadcrumb[] = Array.from(
        root.querySelectorAll<HTMLElement>('[data-crumb]')
    ).map(({ dataset }) => ({
        label: dataset.label ?? '',
        href: dataset.href
    }));

    const rawView = template.dataset.view;

    const view: PageView =
        rawView === 'tags' ||
            rawView === 'tag' ||
            rawView === 'categories' ||
            rawView === 'category' ||
            rawView === 'archives' ||
            rawView === 'page'
            ? rawView
            : 'home';

    const pageTemplate =
        document.querySelector<HTMLTemplateElement>(
            '#zola-page-content'
        );

    if (view === 'page' && !pageTemplate) {
        throw new Error('Missing Zola page content');
    }

    const page: ContentPage | undefined = pageTemplate
        ? {
            html: pageTemplate.innerHTML,
            date: pageTemplate.dataset.date ?? '',
            readingTime: Number(
                pageTemplate.dataset.readingTime ?? 0
            )
        }
        : undefined;


    return {
        posts,
        tags: loadTerms('[data-tag]'),
        categories: loadTerms('[data-category]'),
        view,
        title: template.dataset.title ?? 'Home',
        breadcrumbs,
        ...(page ? { page } : {})
    };
}