export type BlockType = 'text' | 'image' | 'side-by-side' | 'quote' | 'table';

export interface BaseBlock {
    id: string;
    type: BlockType;
}

export interface TextBlock extends BaseBlock {
    type: 'text';
    data: {
        content: string; // HTML string or plain text depending on editor (we'll start simple)
    };
}

export interface ImageBlock extends BaseBlock {
    type: 'image';
    data: {
        url: string;
        attribution: string;
        altText?: string;
    };
}

export interface SideBySideBlock extends BaseBlock {
    type: 'side-by-side';
    data: {
        textContent: string;
        imageUrl: string;
        imagePosition: 'left' | 'right';
    };
}

export interface QuoteBlock extends BaseBlock {
    type: 'quote';
    data: {
        quote: string;
        author?: string;
    };
}
export interface TableBlock extends BaseBlock {
    type: 'table';
    data: {
        rows: string[][];
        hasHeaders: boolean;
    };
}

export type ContentBlock = TextBlock | ImageBlock | SideBySideBlock | QuoteBlock | TableBlock;

export interface ArticleData {
    id?: string;
    title: string;
    slug: string;
    category: string;
    featured_image: string;
    seo_description: string;
    author_name: string;
    publish_date: string;
    read_time: string;
    content: ContentBlock[];
    is_published: boolean;
    views?: number;
}
