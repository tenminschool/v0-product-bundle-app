export interface BundleConfig {
  name: string;
  shortDescription?: string;
  longDescription?: string;
  startDate: string;
  endDate: string;
}

export interface BundleProduct {
  id: string;
  name: string;
  price: number;
  discountType: "percentage" | "fixed";
  discountValue: number;
  isBaseProduct: boolean;
}

export interface BundleItem {
  is_base: boolean;
  type: string;
  content_id: number;
  discount_type: "percentage" | "fixed";
  discount_value: number;
  attributes: unknown[];
}

export interface BundleData {
  name: string;
  promotional_title: string;
  description: string;
  internal_name: string;
  start_at: string;
  end_at: string;
  items: BundleItem[];
}

export interface GeneratedBundle {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  savings: number;
  products: Array<{
    id: string;
    name: string;
    price: number;
    discountedPrice: number;
  }>;
}

export interface BundleCreateRequest {
  track_ids: string[];
}

export interface BundleGenerateResponse {
  status: number;
  message: string | null;
  payload: unknown | null;
  errors: string[];
  data: {
    payload: BundleData;
    bundles: Array<{
      track_id: string;
      items_key: string;
      name: string;
      promotional_title: string;
      description: string;
      items_total_price: number;
      bundle_discount_amount: number;
      bundle_price: number;
      items: Array<{
        sku_id: number;
        name: string;
        thumbnail: string;
        sqr_img: string;
        price: number;
        discount_type: string;
        discount_value: number;
      }>;
    }>;
  } | null;
}

export interface BundleCreateResponse {
  status: number;
  message: string | null;
  payload: unknown | null;
  errors: string[];
  data: unknown[][];
}
