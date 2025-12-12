declare namespace UrlsModule {
  export interface Url {
    id?: string;
    url_path?: string;
    publisher_id: string;
    publisher_name: string;
    created_at?: string | Date;
    updated_at?: string | Date;
    deleted_at?: string | Date;
  }

  export interface UrlsListStore {
    loading: boolean;
    error: Error | null;
    data: Array<Url>;
    page: number;
    amount: number;
  }
}
