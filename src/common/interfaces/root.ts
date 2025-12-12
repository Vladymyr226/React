/* eslint-disable @typescript-eslint/no-explicit-any */

export interface RootStore {
  lang: string;
  error: Error | null;
  loading: boolean;
}

export interface User {
  email: string;
  name: string;
  publisher_id: number;
  publisher_ids: Array<number>;
  internal_id: number;
  avatar: string;
}

export interface UserData {
  permissions: Array<string>;
  roles: Array<string>;
  user: User;
}

export interface Action {
  type: string;
  payload?: any;
  meta?: any;
}
