declare namespace Conversions {
  declare namespace Conv {
    export interface ConversionState {
      loading: boolean;
      error: Error | null;
      data: ConversionsResult | null;
    }

    export interface ConversionsParams {
      publisher_id: number;
      date_from: string;
      date_to: string;
      type?: import('./constants').Status;
      network_type?: import('./constants').NetworkType;
      traffic_type?: import('./constants').TrafficType;
      search?: string;
    }

    export interface ConversionsResult {
      conversions: ConversionData[];
      is_any_conversion_exist: boolean;
    }

    export interface ConversionData {
      clid: string;
      shipment_time: string;
      ad_fees: string;
      asin: string;
      tag: string;
      items_shipped: number;
      track_date: string;
      ship_con_submit_at?: string;
      order_con_submit_at?: string;
      click_url: string;
    }
  }

  declare namespace Reports {
    export interface ReportsState {
      loading: boolean;
      error: Error | null;
      data: ReportsData[] | null;
    }

    export interface ReportsParams {
      publisher_id: number;
      date_from: string;
      date_to: string;
      type: import('./constants').Report;
    }

    export interface ReportsData {
      id: number;
      publisher_id: number;
      affiliate_network_type_id: number;
      path: string;
      report_type: string;
      uploaded_at: string;
      updated_at: string;
    }
  }

  declare namespace Exp {
    export interface ExportState {
      loading: boolean;
      error: Error | null;
      data: string | null;
    }
  }

  declare namespace Filters {
    export interface FilterState {
      status: import('./constants').Status;
      networkType: import('./constants').NetworkType;
      trafficType: import('./constants').TrafficType;
      report: import('./constants').Report;
      reportsOpen: boolean;
      search: string;
    }
  }

  declare namespace Table {
    export interface TableRow {
      timeOfVisit: string;
      trackingId: string;
      tag: string;
      asin: string;
      timeOfShipment: string;
      dateOfUpload: string;
      convAdFees: string;
      click_url: string;
    }

    export interface TableState {
      rows: TableRow[];
      direction: 'asc' | 'desc';
      total: number;
      pageSize: number;
      page: number;
    }
  }
}
