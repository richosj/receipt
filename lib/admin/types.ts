export type MainView = "quote" | "stats";
export type DocType = "quote" | "receipt";
export type MobileTab = "input" | "preview";

export interface LineItem {
  id: string;
  name: string;
  qty: number;
  unitPrice: number;
}

export interface CompanyInfo {
  name: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  businessNumber: string;
  ceo: string;
  services: string[];
}
