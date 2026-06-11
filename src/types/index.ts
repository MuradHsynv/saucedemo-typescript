export enum SortOption {
  NAME_ASC = 'az',
  NAME_DESC = 'za',
  PRICE_ASC = 'lohi',
  PRICE_DESC = 'hilo',
}

export interface IPage {
  goto(): Promise<void>;
  getTitle(): Promise<string>;
}

export interface CheckoutInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export type CartAction = 'checkout' | 'continue-shopping';

export type TestResult<T> = { ok: true; data: T } | { ok: false; error: string };
