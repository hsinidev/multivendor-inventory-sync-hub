import React, { useState } from 'react';
import { X, Sparkles, Key, Check, Bot, Globe, Shield } from 'lucide-react';

interface AISettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AISettingsModal: React.FC<AISettingsModalProps> = ({ isOpen, onClose }) => {
  const [provider, setProvider] = useState<'gemini' | 'openai' | 'ollama'>('gemini');
  const [geminiKey, setGeminiKey] = useState('');
  const [openaiKey, setOpenaiKey] = useState('');
  const [ollamaUrl, setOllamaUrl] = useState('http://localhost:11434');
  const [isSaved, setIsSaved] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-[#0a0f1c] border border-[#1c2b4d] rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#1c2b4d] flex items-center justify-between">
          <div className="flex items-center gap-2 text-white">
            <Sparkles className="w-5 h-5 text-[#38bdf8]" />
            <h3 className="font-bold text-base">Universal AI Engine Configuration</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-[#111a2f] text-[#94a3b8] hover:text-white transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 text-sm">
          {/* Provider Selection */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-[#94a3b8]">AI Model Provider</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setProvider('gemini')}
                className={`py-2.5 px-3 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                  provider === 'gemini'
                    ? 'bg-[#2563eb] text-white border-[#2563eb] shadow-lg shadow-blue-900/40'
                    : 'bg-[#04060c] text-[#94a3b8] hover:text-white border-[#1c2b4d]'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                <span>Google Gemini</span>
              </button>

              <button
                type="button"
                onClick={() => setProvider('openai')}
                className={`py-2.5 px-3 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                  provider === 'openai'
                    ? 'bg-[#10b981] text-white border-[#10b981] shadow-lg shadow-emerald-900/40'
                    : 'bg-[#04060c] text-[#94a3b8] hover:text-white border-[#1c2b4d]'
                }`}
              >
                <Bot className="w-4 h-4" />
                <span>OpenAI ChatGPT</span>
              </button>

              <button
                type="button"
                onClick={() => setProvider('ollama')}
                className={`py-2.5 px-3 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                  provider === 'ollama'
                    ? 'bg-[#8b5cf6] text-white border-[#8b5cf6] shadow-lg shadow-purple-900/40'
                    : 'bg-[#04060c] text-[#94a3b8] hover:text-white border-[#1c2b4d]'
                }`}
              >
                <Shield className="w-4 h-4" />
                <span>Local Ollama</span>
              </button>
            </div>
          </div>

          {/* Configuration Inputs */}
          {provider === 'gemini' && (
            <div className="space-y-2">
              <label className="text-xs font-mono text-[#94a3b8]">Gemini API Key</label>
              <div className="relative">
                <Key className="w-4 h-4 absolute left-3 top-3 text-[#94a3b8]" />
                <input
                  type="password"
                  placeholder="AIzaSy..."
                  value={geminiKey}
                  onChange={(e) => setGeminiKey(e.target.value)}
                  className="w-full bg-[#04060c] border border-[#1c2b4d] rounded-xl pl-9 pr-3 py-2.5 text-xs text-white placeholder-[#94a3b8]/50 focus:outline-none focus:border-[#2563eb]"
                />
              </div>
              <p className="text-[11px] text-[#94a3b8]">Supports gemini-1.5-flash and gemini-1.5-pro.</p>
            </div>
          )}

          {provider === 'openai' && (
            <div className="space-y-2">
              <label className="text-xs font-mono text-[#94a3b8]">OpenAI API Key</label>
              <div className="relative">
                <Key className="w-4 h-4 absolute left-3 top-3 text-[#94a3b8]" />
                <input
                  type="password"
                  placeholder="sk-proj-..."
                  value={openaiKey}
                  onChange={(e) => setOpenaiKey(e.target.value)}
                  className="w-full bg-[#04060c] border border-[#1c2b4d] rounded-xl pl-9 pr-3 py-2.5 text-xs text-white placeholder-[#94a3b8]/50 focus:outline-none focus:border-[#10b981]"
                />
              </div>
              <p className="text-[11px] text-[#94a3b8]">Supports gpt-4o and gpt-4o-mini models.</p>
            </div>
          )}

          {provider === 'ollama' && (
            <div className="space-y-2">
              <label className="text-xs font-mono text-[#94a3b8]">Ollama Local Server URL</label>
              <div className="relative">
                <Globe className="w-4 h-4 absolute left-3 top-3 text-[#94a3b8]" />
                <input
                  type="text"
                  value={ollamaUrl}
                  onChange={(e) => setOllamaUrl(e.target.value)}
                  className="w-full bg-[#04060c] border border-[#1c2b4d] rounded-xl pl-9 pr-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#2563eb]"
                />
              </div>
              <p className="text-[11px] text-[#94a3b8]">100% private offline inference with local models.</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#04060c] border-t border-[#1c2b4d] flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-medium text-[#94a3b8] hover:text-white hover:bg-[#111a2f] transition-all cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2 rounded-xl text-xs font-semibold bg-[#2563eb] hover:bg-[#1d4ed8] text-white flex items-center gap-1.5 shadow-lg shadow-blue-900/40 transition-all cursor-pointer"
          >
            {isSaved ? <Check className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
            <span>{isSaved ? 'Saved Locally' : 'Save Configuration'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
