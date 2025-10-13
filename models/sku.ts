export interface SkuName {
  bn: string;
  en: string;
}

export interface SkuCreatedBy {
  id: string;
  name: string;
}

export interface ProductMedia {
  name: string;
  resource_type: string;
  resource_value: string;
}

export interface productInfo {
  id: number;
  title: {
    en: string;
    bn: string;
  };
}

export interface AdminSku {
  id: number;
  product_id: number;
  name: SkuName;
  price: number;
  discount_type: string;
  discount_value: number;
  order_idx: number;
  max_user_purchase_limit: number;
  is_downloadable: boolean;
  downloadable_url: string | null;
  downloadable_type: string | null;
  type: string;
  status: string;
  total_rating: number | null;
  rating_type: string | null;
  video_duration: number | null;
  is_enable_inventory: boolean;
  actual_stock: number | null;
  virtual_stock: number | null;
  min_order_quantity: number;
  max_order_quantity: number;
  created_by: SkuCreatedBy;
  created_id: string;
  updated_by: SkuCreatedBy;
  updated_id: string;
  created_at: string;
  updated_at: string;
  features: unknown | null;
  access: unknown | null;
  plan_id: string | null;
  content_cover: string | null;
  commission: number;
  media: ProductMedia[] | null;
  is_exclusive: boolean;
  has_auto_confirmation: boolean;
  delivery_confirmation_start_at: string | null;
  delivery_start_at: string | null;
  delivery_end_at: string | null;
  enable_batch_mates: boolean;
  max_gift_item_count: number;
  delivery_count: number;
  facebook_group_link: string;
  minimum_booking_amount: number;
  is_emi_enable: boolean;
  tenure: number;
  description: string | null;
  internal_name: string | null;
  plan: unknown | null;
  discount_amount: number;
  final_price: number;
  branches: unknown[];
  product: productInfo;
}

export interface SkuPaginateMeta {
  totalItems: number;
  itemCount: number;
  itemsPerPage: number;
  totalPages: number;
  currentPage: number;
}

export interface SkuSearchData {
  sku: AdminSku[];
  paginate_meta: SkuPaginateMeta;
}

export interface SkuSearchApiResponse {
  status: number;
  message: string;
  payload: unknown | null;
  errors: string[];
  data: SkuSearchData;
}
