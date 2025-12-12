declare namespace Attribution {
  export interface AmazonAttrStore {
    loading: boolean;
    error: Error | null;
    data: Array<AmazonAttrData> | null;
    page: number;
    amount: number;
  }

  interface AmazonAttrData {
    asin: string;
    attribution_publisher: string;
    id: number;
    tags: string;
    publisher_name: string | null;
  }

  interface AmazonBrandsAttrData {
    brand_id: string;
    attribution_publisher: string;
    id: number;
    tags: string;
    publisher_name: string | null;
  }
}
