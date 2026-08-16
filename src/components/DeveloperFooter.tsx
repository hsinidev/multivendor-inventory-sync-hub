import React from 'react';
import { Database, Cpu, CheckCircle2, Layers } from 'lucide-react';

export const DeveloperFooter: React.FC = () => {
  return (
    <footer className="h-7 bg-[#0a0f1c] border-t border-[#1c2b4d] px-4 flex items-center justify-between text-[11px] font-mono text-[#94a3b8] shrink-0">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5 text-[#10b981]">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Cobalt Warehouse Sync Core Active</span>
        </div>
        <div className="w-[1px] h-3.5 bg-[#1c2b4d]" />
        <div className="flex items-center gap-1.5">
          <Database className="w-3.5 h-3.5 text-[#38bdf8]" />
          <span>rusqlite: inventory_sync.db (WAL)</span>
        </div>
        <div className="w-[1px] h-3.5 bg-[#1c2b4d]" />
        <div className="flex items-center gap-1.5">
          <Cpu className="w-3.5 h-3.5 text-[#06b6d4]" />
          <span>Tokio Async Broadcast: &lt;800ms</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <span>Memory: 41.8 MB</span>
        <div className="w-[1px] h-3.5 bg-[#1c2b4d]" />
        <span className="text-[#38bdf8]">Tauri v2 Native Desktop Host</span>
      </div>
    </footer>
  );
};
