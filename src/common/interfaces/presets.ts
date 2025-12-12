export interface PresetsStore {
  loading: boolean;
  error: Error | null;
  filters: FiltersPresets | null;
}

export interface FilterEntry {
  id: number | string;
  name: string;
}

export interface FiltersPresets {
  publishers: Array<FilterEntry>;
  affiliateNetworks: Array<FilterEntry>;
}
