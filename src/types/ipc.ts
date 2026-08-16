export interface MasterProduct {
  id: string;
  sku: string;
  title: string;
  physical_stock: number;
  safety_buffer: number;
  available_to_sell: number;
  reorder_point: number;
  unit_cost: number;
  image_url: string | null;
  is_low_stock: boolean;
  channel_allocations: Record<string, number>;
}

export interface InventoryOverviewData {
  products: MasterProduct[];
  total_skus: number;
  harmonized_stock_units: number;
  active_discrepancies: number;
  oversell_incidents_blocked: number;
}
