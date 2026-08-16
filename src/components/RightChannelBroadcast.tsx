import React from 'react';
import { Globe, CheckCircle2, ShieldCheck, ArrowRight, Zap, ExternalLink } from 'lucide-react';
import { MasterProduct } from '../types/ipc';

interface RightChannelBroadcastProps {
  product: MasterProduct;
}

export const RightChannelBroadcast: React.FC<RightChannelBroadcastProps> = ({
  product,
}) => {
  const channels = [
    { name: 'Shopify Store (US)', count: product.channel_allocations.shopify, latency: '140ms' },
    { name: 'Amazon SP-API (FBM)', count: product.channel_allocations.amazon, latency: '280ms' },
    { name: 'eBay Global Store', count: product.channel_allocations.ebay, latency: '190ms' },
    { name: 'TikTok Shop US', count: Math.max(0, product.available_to_sell - product.channel_allocations.shopify - product.channel_allocations.amazon - product.channel_allocations.ebay), latency: '310ms' },
  ];

  return (
    <div className="w-[380px] bg-[#0a0f1c] border-l border-[#1c2b4d] flex flex-col shrink-0 overflow-y-auto p-5 space-y-6">
      {/* Live Marketplace Status */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#38bdf8]">
            <Globe className="w-4 h-4" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Marketplace Channels</h3>
          </div>
          <span className="text-xs font-mono text-[#10b981]">4/4 Synced</span>
        </div>

        <div className="space-y-2.5">
          {channels.map((ch, idx) => (
            <div
              key={idx}
              className="p-3.5 bg-[#111a2f] border border-[#1c2b4d] rounded-xl flex items-center justify-between"
            >
              <div>
                <div className="font-bold text-xs text-white">{ch.name}</div>
                <div className="text-[10px] font-mono text-[#94a3b8]">Latency: {ch.latency}</div>
              </div>

              <div className="text-right">
                <div className="text-xs font-mono font-bold text-[#38bdf8]">{ch.count} Units</div>
                <span className="text-[10px] font-mono text-[#10b981] flex items-center gap-0.5 justify-end">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Active</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Supplier Restock Trigger */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-wider text-white">Supplier Purchase Orders</h4>

        <button
          onClick={() => alert(`Generated Supplier Purchase Order draft for 200 units of ${product.sku}.`)}
          className="w-full py-2.5 px-4 bg-[#111a2f] hover:bg-[#1c2b4d] text-[#38bdf8] text-xs font-semibold rounded-xl border border-[#1c2b4d] flex items-center justify-between transition-all cursor-pointer"
        >
          <span>Create Restock PO to Factory</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
