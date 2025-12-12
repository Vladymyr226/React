declare namespace ContentOverviewModule {
  export interface Product {
    amazon_link?: string;
    asin?: string;
    product_asin?: string;
    avg_review?: number;
    image?: srting;
    img_medium?: srting;
    in_stock?: number;
    review_count?: number;
    title?: string;
    short_title?: string;
    out_of_stock_asin?: string;
    saved_replacements?: Product;
    feedback_rating?: string;
    feedback_count?: string;
    review_count?: string;
    avg_review?: string;
  }

  export interface PageWithProducts {
    id?: number;
    description?: string;
    last_scraped_at?: string;
    modified_date?: string;
    page_visits?: string;
    products?: {
      total: number;
      entries: Array<Product>;
    };
    title?: string;
    url?: string;
    url_traffic?: null;
  }

  export interface GetRequestParams {
    publisherId: number;
    limit?: number;
    offset?: number;
  }

  export interface PageEntry {
    created_at: string;
    description: string;
    id: number;
    last_scraped_at: string;
    modified_date: string;
    publisher_id: number;
    publisher_name: string;
    last_scraped_result: string;
    title: string;
    updated_at: string;
    url: string;
  }

  export interface Sitemap {
    created_at: string;
    id: number;
    last_scraped_at: string;
    last_scraped_result: string;
    scraping_status: string;
    publisher_id: number;
    sitemap_url: string;
    updated_at: string;
  }

  export interface Store<D> {
    loading: boolean;
    error: Error | null;
    data: Array<D>;
    page?: number;
    amount?: number;
    limit?: number;
    offset?: number;
  }

  export interface SuggestionStoreEntry {
    loading: boolean;
    products: Array<Product>;
  }

  export interface ReportStore {
    execution_id: string;
    loading: boolean;
    isGenerating: boolean;
    error: Error | null;
  }

  export interface StatsStore {
    data: StatsData;
    loading: boolean;
    error: Error | null;
  }

  export interface RecommendationsStore {
    data: Array<{ product: ContentOverviewModule.Product; score: number }>;
    loading: boolean;
    error: Error | null;
    asins: string;
  }

  export interface StatsData {
    oos_articles_percent: number;
    oos_asins_percent: number;
    articles: number;
    oos_articles: number;
    articles_asins: number;
    oos_asins: number;
    articles_with_asin: number;
  }

  export interface ReplacementSuggestionsResponseEntry {
    product: Product;
    suggestions: Array<Product>;
    saved_replacements: Array<Product>;
  }

  export interface CrawlingStatusStore {
    loading: boolean;
    error: Error | null;
    data: CrawlingStatus;
  }

  export interface CrawlingStatus {
    id: number;
    publisher_id: number;
    domain: string;
    status: string;
    created_at: string;
    updated_at: string;
    last_crawled: string;
  }

  export interface CrawledUrl {
    id: number;
    url: string;
    domain_id: number;
    synced_with_urls: boolean;
    found_at: string;
    asins: Array<string | null>;
  }

  export type SuggestionStore = Record<number, SuggestionStoreEntry>;

  export type SitemapsStore = Store<Sitemap>;
  export type PagesStore = Store<PageEntry>;
  export type ReplacementsStore = Store<PageWithProducts>;
  export type CrawlingStore = Store<CrawledUrl>;
}
