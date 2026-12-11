import type {
    Post,
    TaxonomyTerm
} from '../types/zola';

export interface CategoryNode {
    key: string;
    name: string;
    permalink: string;
    pageCount: number;
    children: CategoryNode[];
}

export function buildCategoryTree(
    posts: Post[],
    categories: TaxonomyTerm[]
): CategoryNode[] {
    const roots: CategoryNode[] = [];

    const terms = new Map(
        categories.map(term => [term.name, term])
    );

    for (const post of posts) {
        let siblings = roots;
        let path: string[] = [];

        for (const name of post.categories ?? []) {
            path = [...path, name];

            let node = siblings.find(
                node => node.name === name
            );

            if (!node) {
                const term = terms.get(name);

                if (!term) {
                    throw new Error(
                        `Unknown category: ${name}`
                    );
                }

                node = {
                    key: JSON.stringify(path),
                    name,
                    permalink: term.permalink,
                    pageCount: 0,
                    children: []
                };

                siblings.push(node);
            }

            node.pageCount++;

            siblings = node.children;
        }
    }

    function sortNodes(
        nodes: CategoryNode[]
    ): CategoryNode[] {
        nodes.sort((a, b) =>
            a.name.localeCompare(b.name)
        );

        for (const node of nodes) {
            sortNodes(node.children);
        }

        return nodes;
    }

    return sortNodes(roots);
}