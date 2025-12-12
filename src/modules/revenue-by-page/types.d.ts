declare namespace RevenueByPage {
  export interface TableStore {
    loading: boolean;
    error: Error | null;
    rows: Array<TableRow>;
    page: number;
    rowsPerPage: number;
    amount: number;
    sort: import('common/ui/base-filters/types').ITableSort;
  }

  export interface AsinStore {
    loading: boolean;
    error: Error | null;
    data: Asin[] | null;
  }

  export interface ExportStore {
    loading: boolean;
    error: Error | null;
    link: string;
  }

  export interface Top10Store {
    loading: boolean;
    error: Error | null;
    data: Record<string, Top10Entry>;
  }

  export interface Top10Entry {
    ['Bing']: string;
    ['Bing paid']: string;
    ['Bing search']: string;
    ['Direct']: string;
    ['Facebook']: string;
    ['Google']: string;
    ['Google paid']: string;
    ['Google search']: string;
    ['Instagram']: string;
    ['Mobile']: string;
    ['Other']: string;
    ['Pinterest']: string;
    ['Twitter']: string;
  }

  export interface IStatisticsQueryString {
    publisher_id?: string;
    traffic_type?: import('./constants').Traffic;
    date_from?: string;
    date_to?: string;
  }

  export interface TableRow {
    article_id: string;
    article_title: string;
    conversion: number;
    desktop_ad_fees: string;
    mobile_ad_fees: string;
    total_ad_fees: string;
    total_shipments: number;
    clicks: number;
    link: string;
    total_revenue: string;
    oos_count: number;
    visits: string;
    tags: string;
    asins: string;
  }

  export interface Asin {
    id: number;
    asin: string;
    imported_at: string;
    in_stock: number;
    link: string;
    image: string;
  }
}
