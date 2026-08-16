import React, { useState, useEffect } from 'react';
import { Layers, ShieldCheck, RefreshCw, AlertCircle, ShoppingCart, ArrowRight } from 'lucide-react';
import { MasterProduct } from '../types/ipc';

interface CenterStockAllocatorProps {
  product: MasterProduct;
  onUpdateStock: (productId: string, newStock: number) => void;
}

export const CenterStockAllocator: React.FC<CenterStockAllocatorProps> = ({
  product,
  onUpdateStock,
}) => {
  const [stockInput, setStockInput] = useState(product.physical_stock);

  useEffect(() => {
    setStockInput(product.physical_stock);
  }, [product]);

  const netAvailable = Math.max(0, stockInput - product.safety_buffer);

  const handleSave = () => {
    onUpdateStock(product.id, stockInput);
    alert(`Updated physical warehouse stock for ${product.sku} to ${stockInput} units. Broadcasted to Shopify & Amazon.`);
  };

  return (
    <div className="flex-1 bg-[#04060c] flex flex-col overflow-y-auto p-6 space-y-6">
      {/* Product Hero */}
      <div className="bg-[#0a0f1c] border border-[#1c2b4d] rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#2563eb]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-start justify-between relative z-10">
          <div>
            <span className="text-xs font-mono text-[#06b6d4]">{product.sku}</span>
            <h2 className="text-xl font-extrabold text-white mt-1">{product.title}</h2>
            <p className="text-xs text-[#94a3b8] font-mono mt-1.5">
              Unit Cost: ${product.unit_cost.toFixed(2)} • Reorder Trigger: {product.reorder_point} Units
            </p>
          </div>

          <div className="text-right">
            <div className="text-[10px] text-[#94a3b8] uppercase font-mono">Net Available To Sell</div>
            <div className="text-2xl font-mono font-bold text-[#10b981]">
              {netAvailable} Units
            </div>
          </div>
        </div>
      </div>

      {/* Stock Adjustment & Buffer Calculator */}
      <div className="bg-[#0a0f1c] border border-[#1c2b4d] rounded-2xl p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#38bdf8]" />
            <h3 className="font-bold text-white text-sm">Physical Stock Level & Safety Buffer</h3>
          </div>
          <span className="text-xs font-mono text-[#10b981] flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Oversell Collision Guard: ON</span>
          </span>
        </div>

        {/* Input Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#04060c] p-4 rounded-xl border border-[#1c2b4d] space-y-1.5">
            <span className="text-[10px] uppercase font-mono text-[#94a3b8]">Warehouse Physical Stock</span>
            <input
              type="number"
              value={stockInput}
              onChange={(e) => setStockInput(parseInt(e.target.value) || 0)}
              className="w-full bg-transparent font-mono font-bold text-lg text-white focus:outline-none"
            />
          </div>

          <div className="bg-[#04060c] p-4 rounded-xl border border-[#1c2b4d] space-y-1.5">
            <span className="text-[10px] uppercase font-mono text-[#94a3b8]">Safety Reserve Buffer</span>
            <div className="text-lg font-mono font-bold text-[#f59e0b]">
              {product.safety_buffer} Units Held
            </div>
          </div>

          <div className="bg-[#04060c] p-4 rounded-xl border border-[#1c2b4d] space-y-1.5">
            <span className="text-[10px] uppercase font-mono text-[#94a3b8]">Sync Broadcast Status</span>
            <div className="text-lg font-mono font-bold text-[#38bdf8]">
              {netAvailable > 0 ? 'Active on 4 Channels' : 'Zeroed (Stockout)'}
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-between pt-4 border-t border-[#1c2b4d]">
          <button
            onClick={() => setStockInput(0)}
            className="px-4 py-2 bg-[#ef4444]/20 hover:bg-[#ef4444]/30 text-[#ef4444] text-xs font-bold rounded-xl border border-[#ef4444]/40 flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <AlertCircle className="w-4 h-4" />
            <span>Emergency Zero-Out Listing</span>
          </button>

          <button
            onClick={handleSave}
            className="px-5 py-2.5 bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-bold rounded-xl flex items-center gap-2 shadow-lg shadow-blue-950/40 transition-all cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Commit Stock & Broadcast to Channels</span>
          </button>
        </div>
      </div>
    </div>
  );
};
