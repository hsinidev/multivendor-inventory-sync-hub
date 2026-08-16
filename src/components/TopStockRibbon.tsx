import React from 'react';
import { Layers, Zap, Download, Sliders, ShieldCheck, Box, RefreshCw, AlertTriangle } from 'lucide-react';

interface TopStockRibbonProps {
  totalSkus: number;
  totalUnits: number;
  blockedOversells: number;
  onSyncAll: () => void;
  onOpenAISettings: () => void;
}

export const TopStockRibbon: React.FC<TopStockRibbonProps> = ({
  totalSkus,
  totalUnits,
  blockedOversells,
  onSyncAll,
  onOpenAISettings,
}) => {
  return (
    <div className="h-[72px] bg-[#0a0f1c] border-b border-[#1c2b4d] px-6 flex items-center justify-between shrink-0">
      {/* Left: Branding */}
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-[#2563eb]/20 border border-[#2563eb]/50 flex items-center justify-center text-[#38bdf8]">
          <Layers className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-bold text-white text-base tracking-tight">Omnichannel Inventory Hub</h1>
            <span className="px-2 py-0.5 rounded-full text-xs font-mono bg-[#2563eb]/20 text-[#38bdf8] border border-[#2563eb]/30">
              Live CDC Stream
            </span>
          </div>
          <p className="text-xs text-[#94a3b8] font-mono">
            Shopify • Amazon SP-API • eBay • TikTok Shop (Oversell Guard: Active)
          </p>
        </div>
      </div>

      {/* Center: Inventory Telemetry */}
      <div className="hidden lg:flex items-center gap-6 bg-[#04060c] px-4 py-2 rounded-lg border border-[#1c2b4d]">
        <div className="flex items-center gap-2">
          <Box className="w-4 h-4 text-[#06b6d4]" />
          <span className="text-xs text-[#94a3b8]">Master SKUs:</span>
          <span className="text-xs font-mono font-bold text-white">{totalSkus}</span>
        </div>
        <div className="w-[1px] h-4 bg-[#1c2b4d]" />
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-[#38bdf8]" />
          <span className="text-xs text-[#94a3b8]">Harmonized Units:</span>
          <span className="text-xs font-mono font-bold text-[#38bdf8]">
            {totalUnits.toLocaleString('en-US')}
          </span>
        </div>
        <div className="w-[1px] h-4 bg-[#1c2b4d]" />
        <div className="flex items-center gap-1.5 text-xs text-[#10b981] font-mono font-medium">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>{blockedOversells} Oversells Blocked</span>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3">
        <button
          onClick={onSyncAll}
          className="flex items-center gap-2 px-3.5 py-2 bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-semibold rounded-lg shadow-lg shadow-blue-950/30 transition-all cursor-pointer active:scale-95"
        >
          <Zap className="w-4 h-4 fill-current" />
          <span>Force Omnichannel Sync</span>
        </button>

        <button
          onClick={() => alert('Stock Audit CSV Manifest generated.')}
          className="flex items-center gap-2 px-3.5 py-2 bg-[#111a2f] hover:bg-[#1c2b4d] text-[#94a3b8] hover:text-white text-xs font-medium rounded-lg border border-[#1c2b4d] transition-all cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Export CSV</span>
        </button>

        <button
          onClick={onOpenAISettings}
          className="p-2 bg-[#111a2f] hover:bg-[#1c2b4d] text-[#38bdf8] rounded-lg border border-[#1c2b4d] transition-all cursor-pointer"
          title="AI Model Settings"
        >
          <Sliders className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
