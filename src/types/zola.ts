export interface Post {
    title: string;
    permalink: string;
    description: string;
    date: string;
    readingTime: number;

    categories: string[];
    tags: string[];
}

export interface TaxonomyTerm {
    name: string;
    permalink: string;
    pageCount: number;
}

export interface BlogData {
    posts: Post[];
    tags: TaxonomyTerm[];
    categories: TaxonomyTerm[];

    view: PageView;
    title: string;
    breadcrumbs: Breadcrumb[];
}

export type PageView =
    | 'home'
    | 'tags'
    | 'tag'
    | 'categories'
    | 'category'
    | 'archives';
    
export interface Breadcrumb {
    label: string;
    href?: string;
}