declare namespace PublishersSettingsModule {
  export interface PublishersSettingsValues {
    publisherFullname: string;
    publisherTag: string;
    atributedCredit: string;
    defineDomains: string;
    manageUrl: string;
    sitemap: string;
    embed: string;
    amazonLogin: string;
    amazonPassword: string;
    skimlinks: string;
    narrative: string;
    attributedName: string;
  }

  export interface PublishersSettingsForm {
    publisherFullname: string;
    publisherTag: string;
    atributedCredit: string;
    defineDomains: string;
    manageUrl: string;
    sitemap: string;
    embed: string;
    amazonLogin: string;
    amazonPassword: string;
    skimlinks: string;
    narrative: string;
    attributedName: string;
  }

  export interface Tag {
    tag: string;
    used: boolean;
    traffic_type?: string;
    publisher_id?: number;
  }

  export interface TagForm {
    tag: string;
    used: boolean;
    trafficType: string;
    publisher_id?: number;
  }

  export interface AffiliateSettingsForm {
    id?: string;
    amazon_login: string;
    amazon_password: string;
    skimlinks_api_key: string;
    narrative_api_key: string;
  }

  export interface AffiliateSettings {
    amazonLogin: string;
    amazonPassword: string;
    skimlinks: string;
    narrative: string;
  }

  export interface ConversionSettingsForm {
    orderedСonversions: string;
    shippedСonversions: string;
    amazonAttribution: boolean;
  }

  export interface EmbedSettingsForm {
    embed: string;
    is_tracking_active: boolean;
  }

  export interface MainPublisherSettingsForm {
    id?: string;
    logo?: string;
    name?: string;
    timezone?: string;
    embed?: string;
    domain?: string;
    isEmbed?: boolean;
    attributed_credit?: string;
    ordered_conversions_name?: string;
    shipped_conversions_name?: string;
    is_amazon_attribution?: boolean;
    isAttributed?: boolean;
    isNameChanged?: boolean;
    isDomainChanged?: boolean;
    is_tracking_active?: boolean;
    url_scheduled_scraping?: boolean;
  }

  export interface UserFormData {
    avatar: string;
    email?: string;
    id: string;
    name: string;
  }

  export interface IntegrationFormData {
    created_at: string;
    id: number;
    name: string;
    provider: string;
    publisher_id: number;
    refresh_token: string;
    updated_at: string;
  }

  export interface PublisherSettingsStore {
    loading: boolean;
    error: Error | null;
    data: MainPublisherSettingsForm;
  }

  export interface PublisherTagsStore {
    loading: boolean;
    error: Error | null;
    data: Array<TagsModule.Tag>;
    page: number;
    amount: number;
  }

  export interface AffiliateSettingsStore {
    loading: boolean;
    error: Error | null;
    data: AffiliateSettingsForm;
  }

  export interface TeamSettingsStore {
    loading: boolean;
    error: Error | null;
    data: Array<UserFormData>;
  }

  export interface IntegrationsSettingsStore {
    loading: boolean;
    error: Error | null;
    data: Array<IntegrationFormData>;
  }
}

declare namespace RateCardsModule {
  export interface RateCard {
    id: number;
    category?: string;
    commission_rate?: string;
  }

  export interface RateCardsState {
    loading: boolean;
    error: Error | null;
    data: RateCard[] | null;
    selected: { [x: number]: RateCard };
  }

  export interface Params {
    publisher_id: number;
  }

  export interface Patch {
    rate_cards: RateCard[];
    publisher_id: number;
  }
}

declare namespace AffiliateReportModule {
  export interface AffiliateReportState {
    loading: boolean;
    error: Error | null;
    data: string;
  }

  export interface AffiliateReportHistoryState {
    loading: boolean;
    error: Error | null;
    data: HistoryRow[];
  }

  export interface AffiliateReportDownloadState {
    loading: boolean;
    error: Error | null;
    data: string | null;
    fileName: string | null;
  }

  export interface HistoryRow {
    file_name: string;
    created_at: string;
  }

  export interface UploadPost {
    publisher_id: number;
    file: File | null;
  }

  export interface UploadSuccessPayload {
    message: string;
  }

  export interface DownloadPayload {
    publisher_id: number;
    file_name: string;
  }

  export interface DownloadSuccessPayload {
    data: string;
    fileName: string;
  }
}
