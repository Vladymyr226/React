declare namespace TagsModule {
  export interface TagsListStore {
    loading: boolean;
    error: Error | null;
    data: Array<Tag>;
    page: number;
    amount: number;
  }

  export interface Tag {
    created_at: string;
    deleted_at: string;
    id: number;
    publisher_id: number;
    publisher_name: string;
    tag: string;
    traffic_type: string;
    updated_at: string;
    used: boolean;
  }
}
