import { InventoryOverviewData, MasterProduct } from '../types/ipc';

export const INITIAL_INVENTORY_DATA: InventoryOverviewData = {
  products: [
    {
      id: 'prod_1',
      sku: 'SKU-DRONE-4K-PRO',
      title: 'Professional 4K Camera Drone (Fly More Combo)',
      physical_stock: 120,
      safety_buffer: 5,
      available_to_sell: 115,
      reorder_point: 20,
      unit_cost: 420.0,
      image_url: 'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=600&auto=format&fit=crop&q=80',
      is_low_stock: false,
      channel_allocations: {
        shopify: 46,
        amazon: 52,
        ebay: 17,
      },
    },
    {
      id: 'prod_2',
      sku: 'SKU-GIMBAL-3AXIS',
      title: '3-Axis Smartphone Handheld Stabilizer Gimbal',
      physical_stock: 45,
      safety_buffer: 5,
      available_to_sell: 40,
      reorder_point: 15,
      unit_cost: 85.0,
      image_url: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&auto=format&fit=crop&q=80',
      is_low_stock: false,
      channel_allocations: {
        shopify: 16,
        amazon: 18,
        ebay: 6,
      },
    },
    {
      id: 'prod_3',
      sku: 'SKU-SOLAR-PANEL-100W',
      title: '100W Foldable Monocrystalline Solar Panel',
      physical_stock: 12,
      safety_buffer: 5,
      available_to_sell: 7,
      reorder_point: 25,
      unit_cost: 110.0,
      image_url: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=600&auto=format&fit=crop&q=80',
      is_low_stock: true,
      channel_allocations: {
        shopify: 3,
        amazon: 3,
        ebay: 1,
      },
    },
  ],
  total_skus: 1240,
  harmonized_stock_units: 48500,
  active_discrepancies: 0,
  oversell_incidents_blocked: 14,
};

export async function fetchInventoryData(): Promise<InventoryOverviewData> {
  if (typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window) {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      return await invoke<InventoryOverviewData>('fetch_inventory_data');
    } catch (e) {
      console.warn('Tauri invoke fetch_inventory_data fallback:', e);
    }
  }
  return INITIAL_INVENTORY_DATA;
}

export async function updateMasterStock(
  productId: string,
  physicalStock: number
): Promise<boolean> {
  if (typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window) {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      return await invoke<boolean>('update_master_stock', {
        productId,
        physicalStock,
      });
    } catch (e) {
      console.warn('Tauri invoke update_master_stock fallback:', e);
    }
  }
  return true;
}

export async function triggerOmnichannelSync(): Promise<{ status: string; channelsSynced: number }> {
  if (typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window) {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      await invoke('trigger_omnichannel_sync');
      return { status: 'success', channelsSynced: 4 };
    } catch (e) {
      console.warn('Tauri invoke trigger_omnichannel_sync fallback:', e);
    }
  }
  return { status: 'success', channelsSynced: 4 };
}
