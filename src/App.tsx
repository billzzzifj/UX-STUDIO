import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  Send, 
  Loader2, 
  ChevronRight, 
  Info,
  ArrowLeft,
  Download,
  Copy,
  CheckCircle2
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { TOOLS, Tool, THEMES, Theme } from './constants';
import { generateDeliverable } from './services/billyService';
import { DeliverableRenderer } from './components/DeliverableRenderer';

// Utility for Tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function App() {
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);
  const [selectedTheme, setSelectedTheme] = useState<Theme>(THEMES[0]);
  const [context, setContext] = useState('');
  const [output, setOutput] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--theme-primary', selectedTheme.colors.primary);
    root.style.setProperty('--theme-secondary', selectedTheme.colors.secondary);
    root.style.setProperty('--theme-accent', selectedTheme.colors.accent);
    root.style.setProperty('--theme-bg', selectedTheme.colors.bg);
    root.style.setProperty('--theme-text', selectedTheme.colors.text);
  }, [selectedTheme]);

  const handleGenerate = async () => {
    if (!selectedTool || !context.trim()) return;
    
    setIsLoading(true);
    setError(null);
    setOutput(null);

    try {
      const result = await generateDeliverable(selectedTool.id, context);
      setOutput(result || null);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (output) {
      navigator.clipboard.writeText(JSON.stringify(output, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    if (!output || !selectedTool) return;
    
    const dataStr = JSON.stringify(output, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const fileName = `${selectedTool.name.toLowerCase().replace(/\s+/g, '-')}-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', fileName);
    linkElement.click();
  };

  const reset = () => {
    setSelectedTool(null);
    setContext('');
    setOutput(null);
    setError(null);
  };

  return (
    <div className={cn(
      "min-h-screen bg-[#F8F9FA] text-[#1A1A1A] font-sans transition-colors",
      selectedTheme.id === 'indigo' ? "selection:bg-indigo-100 selection:text-indigo-900" :
      selectedTheme.id === 'emerald' ? "selection:bg-emerald-100 selection:text-emerald-900" :
      selectedTheme.id === 'rose' ? "selection:bg-rose-100 selection:text-rose-900" :
      selectedTheme.id === 'amber' ? "selection:bg-amber-100 selection:text-amber-900" :
      "selection:bg-slate-200 selection:text-slate-900"
    )}>
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#E5E7EB] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-lg", selectedTheme.primary)}>
            <Sparkles size={22} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">UX Studio</h1>
            <p className="text-xs text-[#6B7280] font-medium uppercase tracking-wider">Billy AI Consultant</p>
          </div>
        </div>
        
        {selectedTool && (
          <button 
            onClick={reset}
            className={cn(
              "flex items-center gap-2 text-sm font-semibold text-[#4B5563] transition-colors px-3 py-1.5 rounded-lg",
              `hover:${selectedTheme.accent} ${selectedTheme.secondary.replace('bg-', 'hover:bg-')}`
            )}
          >
            <ArrowLeft size={16} />
            Back to Tools
          </button>
        )}
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {!selectedTool ? (
            <motion.div 
              key="tool-grid"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              <div className="text-center max-w-2xl mx-auto space-y-4">
                <h2 className="text-4xl font-extrabold tracking-tight text-[#111827]">
                  What are we designing today?
                </h2>
                <p className="text-lg text-[#4B5563] leading-relaxed">
                  Select a tool below to start a professional design deliverable with Billy.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {TOOLS.map((tool) => (
                  <motion.button
                    key={tool.id}
                    whileHover={{ y: -4, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedTool(tool)}
                    className={cn(
                      "group relative bg-white p-8 rounded-3xl border border-[#E5E7EB] text-left transition-all hover:shadow-2xl",
                      selectedTheme.id === 'indigo' ? "hover:border-indigo-200 hover:shadow-indigo-100/50" :
                      selectedTheme.id === 'emerald' ? "hover:border-emerald-200 hover:shadow-emerald-100/50" :
                      selectedTheme.id === 'rose' ? "hover:border-rose-200 hover:shadow-rose-100/50" :
                      selectedTheme.id === 'amber' ? "hover:border-amber-200 hover:shadow-amber-100/50" :
                      "hover:border-slate-300 hover:shadow-slate-200/50"
                    )}
                  >
                    <div className={cn(
                      "w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300",
                      selectedTheme.secondary,
                      selectedTheme.accent,
                      `group-hover:${selectedTheme.primary} group-hover:text-white`
                    )}>
                      <tool.icon size={28} />
                    </div>
                    <h3 className="text-xl font-bold text-[#111827] mb-2">{tool.name}</h3>
                    <p className="text-[#6B7280] text-sm leading-relaxed">{tool.description}</p>
                    <div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity">
                      <ChevronRight className={selectedTheme.accent} size={20} />
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="tool-interface"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
            >
              {/* Input Section */}
              <div className="lg:col-span-5 space-y-8 sticky top-28">
                <div className="space-y-4">
                  <div className={cn("flex items-center gap-3", selectedTheme.accent)}>
                    <selectedTool.icon size={24} />
                    <h2 className="text-2xl font-bold tracking-tight">{selectedTool.name}</h2>
                  </div>
                  <p className="text-[#4B5563] leading-relaxed">
                    {selectedTool.description}
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="space-y-4">
                    <label className="text-sm font-bold text-[#374151] flex items-center gap-2">
                      Deliverable Theme
                      <Sparkles size={14} className={selectedTheme.accent} />
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {THEMES.map((theme) => (
                        <button
                          key={theme.id}
                          onClick={() => setSelectedTheme(theme)}
                          className={cn(
                            "px-3 py-1.5 rounded-xl text-xs font-bold transition-all border-2 flex items-center gap-2",
                            selectedTheme.id === theme.id 
                              ? cn("border-current shadow-sm", theme.bg, theme.accent)
                              : "border-gray-100 bg-white text-gray-400 hover:border-gray-200"
                          )}
                        >
                          <div className={cn("w-3 h-3 rounded-full", theme.primary)} />
                          {theme.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-bold text-[#374151] flex items-center gap-2">
                        Project Context
                        <Info size={14} className="text-[#9CA3AF]" />
                      </label>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => setContext('')}
                          className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF] hover:text-rose-500 transition-colors"
                        >
                          Clear
                        </button>
                      </div>
                    </div>
                    <textarea
                      value={context}
                      onChange={(e) => setContext(e.target.value)}
                      placeholder="Describe the product, target audience, and specific goals or constraints..."
                      className={cn(
                        "w-full h-64 p-5 rounded-2xl border border-[#E5E7EB] bg-white transition-all outline-none resize-none text-[#1F2937] leading-relaxed placeholder:text-[#9CA3AF]",
                        selectedTheme.id === 'indigo' ? "focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500" :
                        selectedTheme.id === 'emerald' ? "focus:ring-4 focus:ring-emerald-100 focus:border-emerald-500" :
                        selectedTheme.id === 'rose' ? "focus:ring-4 focus:ring-rose-100 focus:border-rose-500" :
                        selectedTheme.id === 'amber' ? "focus:ring-4 focus:ring-amber-100 focus:border-amber-500" :
                        "focus:ring-4 focus:ring-slate-200 focus:border-slate-800"
                      )}
                    />
                  </div>

                  <button
                    onClick={handleGenerate}
                    disabled={isLoading || !context.trim()}
                    className={cn(
                      "w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all shadow-xl",
                      isLoading || !context.trim() 
                        ? "bg-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed" 
                        : cn("text-white active:scale-[0.98]", selectedTheme.primary, 
                             selectedTheme.id === 'indigo' ? "hover:bg-indigo-700 hover:shadow-indigo-200" :
                             selectedTheme.id === 'emerald' ? "hover:bg-emerald-700 hover:shadow-emerald-200" :
                             selectedTheme.id === 'rose' ? "hover:bg-rose-700 hover:shadow-rose-200" :
                             selectedTheme.id === 'amber' ? "hover:bg-amber-700 hover:shadow-amber-200" :
                             "hover:bg-slate-900 hover:shadow-slate-300")
                    )}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="animate-spin" size={20} />
                        Billy is thinking...
                      </>
                    ) : (
                      <>
                        <Send size={20} />
                        Generate Deliverable
                      </>
                    )}
                  </button>
                </div>

                {error && (
                  <div className="p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm font-medium">
                    {error}
                  </div>
                )}
              </div>

              {/* Output Section */}
              <div className="lg:col-span-7">
                <div className="bg-white rounded-3xl border border-[#E5E7EB] shadow-sm min-h-[600px] overflow-hidden flex flex-col">
                  <div className="px-8 py-4 border-b border-[#F3F4F6] bg-[#F9FAFB] flex items-center justify-between">
                    <span className="text-xs font-bold text-[#9CA3AF] uppercase tracking-widest">Billy's Deliverable</span>
                    {output && (
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={handleCopy}
                          className={cn("p-2 hover:bg-white rounded-lg transition-colors text-[#6B7280]", `hover:${selectedTheme.accent}`)}
                          title="Copy to clipboard"
                        >
                          {copied ? <CheckCircle2 size={18} className="text-green-500" /> : <Copy size={18} />}
                        </button>
                        <button 
                          className={cn("p-2 hover:bg-white rounded-lg transition-colors text-[#6B7280]", `hover:${selectedTheme.accent}`)}
                          title="Download as JSON"
                          onClick={handleDownload}
                        >
                          <Download size={18} />
                        </button>
                      </div>
                    )}
                  </div>
                  
                  <div className="p-10 flex-1">
                    {!output && !isLoading && (
                      <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-40">
                        <div className="w-16 h-16 bg-[#F3F4F6] rounded-full flex items-center justify-center">
                          <Sparkles size={32} className="text-[#9CA3AF]" />
                        </div>
                        <p className="text-[#6B7280] font-medium">
                          Your deliverable will appear here.<br />
                          Provide context to get started.
                        </p>
                      </div>
                    )}

                    {isLoading && (
                      <div className="h-full flex flex-col items-center justify-center space-y-6">
                        <div className="relative">
                          <div className={cn("w-20 h-20 border-4 border-gray-100 rounded-full animate-spin", selectedTheme.accent.replace('text-', 'border-t-'))} />
                          <Sparkles className={cn("absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2", selectedTheme.accent)} size={24} />
                        </div>
                        <div className="space-y-2 text-center">
                          <p className={cn("font-bold text-lg", selectedTheme.accent)}>Billy is crafting your deliverable</p>
                          <p className="text-[#6B7280] text-sm animate-pulse">Analyzing context, applying design principles, and structuring insights...</p>
                        </div>
                      </div>
                    )}

                    {output && (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="max-w-none"
                      >
                        <DeliverableRenderer 
                          toolId={selectedTool.id} 
                          data={output} 
                          theme={selectedTheme}
                        />
                      </motion.div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="mt-24 border-t border-[#E5E7EB] py-12 px-6 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3 opacity-50">
            <Sparkles size={20} className={selectedTheme.accent} />
            <span className="font-bold tracking-tight">UX Studio</span>
          </div>
          <p className="text-[#9CA3AF] text-sm font-medium">
            &copy; 2026 UX Studio. Billy AI Product Design Consultant.
          </p>
          <div className="flex items-center gap-6 text-sm font-bold text-[#6B7280]">
            <a href="#" className={cn("transition-colors", `hover:${selectedTheme.accent}`)}>Methodology</a>
            <a href="#" className={cn("transition-colors", `hover:${selectedTheme.accent}`)}>Privacy</a>
            <a href="#" className={cn("transition-colors", `hover:${selectedTheme.accent}`)}>Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
