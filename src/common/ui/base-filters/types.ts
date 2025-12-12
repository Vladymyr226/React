import { Moment } from 'moment';

export interface IStatisticsQueryString {
  publisher_id?: number | null;
  traffic_type?: Traffic;
  date_from?: Moment;
  date_to?: Moment;
  limit?: number;
  offset?: number;
  search?: string;
  used?: 0 | 1 | -1;
  affiliate_network_type?: number | string;
  sort?: ITableSort;
  date_by?: DateByValue;
  with_asins?: number;
  clicks?: Click;
}

export interface ITableSort {
  field: string;
  direction: 'asc' | 'desc';
}

export enum Traffic {
  Combined = 'combined',
  Paid = 'paid',
  Organic = 'organic',
}

export enum Click {
  All = 'all',
  Yes = 'yes',
  No = 'no',
}

export enum DateByValue {
  Transactional = 'transactional',
  Click = 'click',
}
