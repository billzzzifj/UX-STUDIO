import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Lightbulb, 
  Layout, 
  MousePointer2, 
  Zap, 
  Trophy 
} from 'lucide-react';
import { Theme } from '../../constants';

export const FeatureBrainstorm = ({ data, theme }: { data: any, theme: Theme }) => {
  const [activeTab, setActiveTab] = useState('features');

  const tabs = [
    { id: 'features', label: 'Features', icon: Lightbulb },
    { id: 'interfaces', label: 'Interfaces', icon: Layout },
    { id: 'microinteractions', label: 'Micro-interactions', icon: MousePointer2 },
    { id: 'differentiators', label: 'Differentiators', icon: Trophy },
    { id: 'quickwins', label: 'Quick Wins', icon: Zap },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2 p-1 bg-gray-100 rounded-xl">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${
              activeTab === tab.id 
                ? `${theme.secondary} ${theme.accent} shadow-sm` 
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200'
            }`}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {activeTab === 'features' && data.features.map((f: any, i: number) => (
            <div key={i} className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <h4 className={`text-lg font-bold mb-2 ${theme.accent}`}>{f.name}</h4>
              <p className="text-gray-600 text-sm mb-4">{f.description}</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-wider">
                  <MousePointer2 size={12} /> Interaction
                </div>
                <p className="text-sm font-medium text-gray-800">{f.interaction}</p>
                <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-wider mt-4">
                  <Trophy size={12} /> Benefit
                </div>
                <p className="text-sm font-medium text-gray-800">{f.benefit}</p>
              </div>
            </div>
          ))}

          {activeTab === 'interfaces' && data.interfaces.map((item: any, i: number) => (
            <div key={i} className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm">
              <h4 className="text-lg font-bold text-gray-900 mb-2">{item.concept}</h4>
              <div className={`inline-block px-2 py-1 rounded text-xs font-bold mb-4 ${theme.secondary} ${theme.accent}`}>
                {item.pattern}
              </div>
              <p className="text-gray-600 text-sm">{item.description}</p>
            </div>
          ))}

          {activeTab === 'microinteractions' && data.microinteractions.map((m: any, i: number) => (
            <div key={i} className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm">
              <h4 className="text-lg font-bold text-gray-900 mb-2">{m.moment}</h4>
              <p className="text-gray-600 text-sm">{m.description}</p>
            </div>
          ))}

          {activeTab === 'differentiators' && data.differentiators.map((d: any, i: number) => (
            <div key={i} className={`p-6 border rounded-2xl ${theme.bg} ${theme.border}`}>
              <h4 className={`text-lg font-bold mb-2 ${theme.accent}`}>{d.title}</h4>
              <p className={`text-sm ${theme.text}`}>{d.description}</p>
            </div>
          ))}

          {activeTab === 'quickwins' && data.quickwins.map((q: any, i: number) => (
            <div key={i} className="p-6 bg-emerald-50 border border-emerald-100 rounded-2xl">
              <h4 className="text-lg font-bold text-emerald-700 mb-2">{q.feature}</h4>
              <p className="text-gray-700 text-sm">{q.why}</p>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
