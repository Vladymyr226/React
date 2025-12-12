declare namespace AsinFinder {
  export interface AsinFinderStore {
    loading: boolean;
    error: Error | null;
    data: Array<ContentOverviewModule.PageWithProducts> | null;
    amount: number;
    page: number;
    limit: number;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    variations: Array<{ asin: string; variations: string }>;
  }
}
