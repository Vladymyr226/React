declare namespace PublishersSettingsModule {
  export interface PublishersStore {
    loading: boolean;
    error: Error | null;
    data: Array<Publisher>;
  }

  interface PublisherEditableFields {
    domain: string;
    extras: { ads_conversion_name: string; ads_attributed_credit: string; ads_tpl: string };
    name: string;
    tag: string;
    timezone: string;
    is_amazon_attribution?: boolean;
  }

  export interface Publisher extends PublisherEditableFields {
    created_at: string;
    deleted_at: string;
    hash: string;
    id: number;
    slug: string;
    updated_at: string;
    logo: string;
  }

  interface PublisherForm {
    domain: string;
    name: string;
    timezone: string;
    is_amazon_attribution?: boolean;
  }

  export type PublisherForm = PublisherEditableFields;
}
