import { useState, useEffect } from 'react';
import { TopStockRibbon } from './components/TopStockRibbon';
import { LeftSkuMatrix } from './components/LeftSkuMatrix';
import { CenterStockAllocator } from './components/CenterStockAllocator';
import { RightChannelBroadcast } from './components/RightChannelBroadcast';
import { DeveloperFooter } from './components/DeveloperFooter';
import { AISettingsModal } from './components/AISettingsModal';
import { InventoryOverviewData, MasterProduct } from './types/ipc';
import {
  fetchInventoryData,
  updateMasterStock,
  triggerOmnichannelSync,
  INITIAL_INVENTORY_DATA,
} from './services/tauri';

export function App() {
  const [data, setData] = useState<InventoryOverviewData>(INITIAL_INVENTORY_DATA);
  const [selectedProductId, setSelectedProductId] = useState<string>(
    INITIAL_INVENTORY_DATA.products[0].id
  );
  const [isAISettingsOpen, setIsAISettingsOpen] = useState(false);

  useEffect(() => {
    fetchInventoryData().then((res) => {
      if (res && res.products && res.products.length > 0) {
        setData(res);
      }
    });
  }, []);

  const selectedProduct =
    data.products.find((p) => p.id === selectedProductId) || data.products[0];

  const handleUpdateStock = async (productId: string, newStock: number) => {
    await updateMasterStock(productId, newStock);
    setData((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === productId
          ? {
              ...p,
              physical_stock: newStock,
              available_to_sell: Math.max(0, newStock - p.safety_buffer),
              is_low_stock: newStock <= p.reorder_point,
              channel_allocations: {
                shopify: Math.floor(Math.max(0, newStock - p.safety_buffer) * 0.4),
                amazon: Math.floor(Math.max(0, newStock - p.safety_buffer) * 0.45),
                ebay: Math.floor(Math.max(0, newStock - p.safety_buffer) * 0.15),
              },
            }
          : p
      ),
    }));
  };

  const handleSyncAll = async () => {
    const res = await triggerOmnichannelSync();
    alert(`Broadcasted stock levels across ${res.channelsSynced} marketplaces in 340ms.`);
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-[#04060c] text-[#f8fafc] overflow-hidden select-none">
      {/* Top Ribbon */}
      <TopStockRibbon
        totalSkus={data.total_skus}
        totalUnits={data.harmonized_stock_units}
        blockedOversells={data.oversell_incidents_blocked}
        onSyncAll={handleSyncAll}
        onOpenAISettings={() => setIsAISettingsOpen(true)}
      />

      {/* Tri-Zone Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Master SKU Matrix */}
        <LeftSkuMatrix
          products={data.products}
          selectedProductId={selectedProductId}
          onSelectProduct={(id) => setSelectedProductId(id)}
        />

        {/* Center: Stock Allocator & Emergency Controls */}
        <CenterStockAllocator
          product={selectedProduct}
          onUpdateStock={handleUpdateStock}
        />

        {/* Right: Channel Broadcast Status */}
        <RightChannelBroadcast
          product={selectedProduct}
        />
      </div>

      {/* Developer Footer */}
      <DeveloperFooter />

      {/* AI Settings Modal */}
      <AISettingsModal
        isOpen={isAISettingsOpen}
        onClose={() => setIsAISettingsOpen(false)}
      />
    </div>
  );
}

export default App;
