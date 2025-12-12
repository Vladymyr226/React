declare namespace Overview {
  export interface StatisticsEntries {
    clicks: number;
    orders: number;
    ad_fees: number;
    total_revenue: number;
    conversion: number;
    is_any_statistics_exist: boolean;
  }

  export interface StatisticsStore {
    loading: boolean;
    error: Error | null;
    entries: StatisticsEntries | null;
  }

  export interface GraphEntry {
    created_at: string;
    value: number;
  }

  export interface CorrelationGraphData {
    clicks: Array<GraphEntry>;
    ad_fees: Array<GraphEntry>;
    total_revenue: Array<GraphEntry>;
  }

  export interface CorrelationStore {
    loading: boolean;
    error: Error;
    entries: CorrelationGraphData | null;
  }

  export type DevicesData = Record<string, number>;

  export interface DevicesStore {
    loading: boolean;
    error: Error;
    entries: DevicesData | null;
  }

  declare namespace Performance {
    export interface Performance {
      asin?: string;
      category?: string;
      ad_fees: string;
      revenue: string;
      items_shipped: number;
      click_url?: string;
      image?: string;
    }

    export interface PerformanceStore {
      loading: boolean;
      error: Error | null;
      topAsins: Performance[] | null;
      topCategories: Performance[] | null;
    }
  }
}
