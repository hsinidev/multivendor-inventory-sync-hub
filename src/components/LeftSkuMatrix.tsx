import React from 'react';
import { Box, AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react';
import { MasterProduct } from '../types/ipc';

interface LeftSkuMatrixProps {
  products: MasterProduct[];
  selectedProductId: string;
  onSelectProduct: (id: string) => void;
}

export const LeftSkuMatrix: React.FC<LeftSkuMatrixProps> = ({
  products,
  selectedProductId,
  onSelectProduct,
}) => {
  return (
    <div className="w-[460px] bg-[#0a0f1c] border-r border-[#1c2b4d] flex flex-col shrink-0">
      {/* Header */}
      <div className="p-4 border-b border-[#1c2b4d] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Box className="w-4 h-4 text-[#38bdf8]" />
          <h2 className="text-xs font-bold uppercase tracking-wider text-white">Unified Master SKUs</h2>
        </div>
        <span className="text-xs font-mono text-[#94a3b8]">{products.length} Products</span>
      </div>

      {/* Product List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
        {products.map((prod) => {
          const isSelected = prod.id === selectedProductId;

          return (
            <div
              key={prod.id}
              onClick={() => onSelectProduct(prod.id)}
              className={`p-3.5 rounded-xl border transition-all cursor-pointer space-y-2.5 ${
                isSelected
                  ? 'bg-[#111a2f] border-[#2563eb] shadow-lg shadow-blue-950/40 translate-x-1'
                  : 'bg-[#111a2f]/60 hover:bg-[#111a2f] border-[#1c2b4d]'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-mono text-[#06b6d4] bg-[#06b6d4]/10 px-2 py-0.5 rounded border border-[#06b6d4]/30">
                    {prod.sku}
                  </span>
                  <h3 className="font-bold text-white text-xs leading-snug mt-1 max-w-[240px]">
                    {prod.title}
                  </h3>
                </div>

                <div className="text-right">
                  <div className="text-xs font-mono font-bold text-white">
                    {prod.physical_stock} Units
                  </div>
                  {prod.is_low_stock ? (
                    <span className="text-[10px] font-mono text-[#ef4444] font-bold flex items-center gap-0.5 justify-end">
                      <AlertTriangle className="w-3 h-3" />
                      <span>Low Stock</span>
                    </span>
                  ) : (
                    <span className="text-[10px] font-mono text-[#10b981] flex items-center gap-0.5 justify-end">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>In-Sync</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Channel Split Badge Bar */}
              <div className="bg-[#04060c] p-2 rounded-lg border border-[#1c2b4d] flex items-center justify-between text-[11px] font-mono">
                <span className="text-[#94a3b8]">Shopify: {prod.channel_allocations.shopify}</span>
                <span className="text-[#94a3b8]">Amazon: {prod.channel_allocations.amazon}</span>
                <span className="text-[#94a3b8]">eBay: {prod.channel_allocations.ebay}</span>
                <span className="text-[#f59e0b] font-bold">Buffer: {prod.safety_buffer}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
