export interface Post {
    title: string;
    permalink: string;
    description: string;
    date: string;
    readingTime: number;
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
}