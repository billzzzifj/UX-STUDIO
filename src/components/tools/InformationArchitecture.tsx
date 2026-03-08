import React from 'react';
import { 
  Layers, 
  CheckCircle2, 
  FileText, 
  ChevronRight, 
  Search, 
  AlertTriangle, 
  ArrowRight,
  Database,
  Layout,
  User,
  Zap
} from 'lucide-react';

import { Theme } from '../../constants';

export const InformationArchitecture = ({ data, theme }: { data: any, theme: Theme }) => {
  return (
    <div className="space-y-12">
      {/* Nav Model & Principles */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className={`p-10 rounded-[2.5rem] text-white space-y-6 ${theme.primary}`}>
          <div className="flex items-center gap-3 opacity-70">
            <Layout size={24} />
            <h3 className="text-xl font-bold uppercase tracking-widest text-sm">Navigation Model</h3>
          </div>
          <div className="space-y-4">
            <h4 className="text-3xl font-extrabold tracking-tight">{data.navigationModel.pattern}</h4>
            <p className="text-lg opacity-90 leading-relaxed font-medium italic">
              "{data.navigationModel.rationale}"
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <CheckCircle2 size={20} className={theme.accent} />
            IA Principles
          </h3>
          <div className="grid grid-cols-1 gap-4">
            {data.principles.map((p: any, i: number) => (
              <div key={i} className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm space-y-2">
                <h4 className="font-bold text-gray-900">{p.principle}</h4>
                <p className="text-sm text-gray-500 leading-relaxed">{p.why}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content Inventory */}
      <div className="space-y-6">
        <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <Database size={20} className={theme.accent} />
          Content Inventory
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {data.contentTypes.map((c: any, i: number) => (
            <div key={i} className="p-5 bg-gray-50 border border-gray-100 rounded-2xl space-y-3">
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest ${
                c.category === 'user-generated' ? `${theme.secondary} ${theme.accent}` : 'bg-gray-200 text-gray-500'
              }`}>
                {c.category}
              </span>
              <h4 className="font-bold text-gray-900 text-sm">{c.type}</h4>
              <p className="text-xs text-gray-500 leading-relaxed">{c.examples}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Hierarchy Tree */}
      <div className="space-y-6">
        <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <Layers size={20} className={theme.accent} />
          Navigation Hierarchy
        </h3>
        <div className="space-y-4">
          {data.hierarchy.map((h: any, i: number) => (
            <div key={i} className="p-6 bg-white border border-gray-100 rounded-3xl shadow-sm space-y-6">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${theme.secondary} ${theme.accent}`}>
                  {i + 1}
                </div>
                <h4 className="text-xl font-bold text-gray-900">{h.level1}</h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pl-12">
                {h.level2.map((l2: string, j: number) => (
                  <div key={j} className="space-y-3">
                    <div className="flex items-center gap-2 text-sm font-bold text-gray-700">
                      <ChevronRight size={14} className={theme.accent.replace('text-', 'text-opacity-50 text-')} />
                      {l2}
                    </div>
                    {h.level3 && h.level3[l2] && (
                      <ul className="space-y-2 pl-6 border-l border-gray-100">
                        {h.level3[l2].map((l3: string, k: number) => (
                          <li key={k} className="text-xs text-gray-500 font-medium flex items-center gap-2">
                            <span className="w-1 h-1 bg-gray-300 rounded-full" />
                            {l3}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Taxonomy & Search */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <Zap size={20} className={theme.accent} />
            Taxonomy & Labeling
          </h3>
          <div className="space-y-4">
            {data.labels.map((l: any, i: number) => (
              <div key={i} className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm space-y-4">
                <div className="flex items-center gap-4">
                  <div className="px-3 py-1 bg-red-50 text-red-500 rounded-lg text-xs font-bold line-through">
                    {l.avoid}
                  </div>
                  <ArrowRight size={16} className="text-gray-300" />
                  <div className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-xs font-bold">
                    {l.use}
                  </div>
                </div>
                <p className="text-sm text-gray-500 leading-relaxed italic">"{l.label}"</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <Search size={20} className={theme.accent} />
            Search & Discovery
          </h3>
          <div className="p-8 bg-gray-50 border border-gray-100 rounded-3xl space-y-6">
            <div className="flex flex-wrap gap-2">
              {data.searchFilters.map((f: string, i: number) => (
                <span key={i} className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-700 shadow-sm">
                  {f}
                </span>
              ))}
            </div>
            <p className="text-sm text-gray-500 leading-relaxed font-medium">
              Users expect to find content through a combination of global search and faceted filtering based on these core attributes.
            </p>
          </div>
        </div>
      </div>

      {/* Anti-patterns */}
      <div className="p-10 bg-gray-900 rounded-[2.5rem] text-white space-y-8">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <AlertTriangle size={20} className="text-amber-400" />
          IA Anti-patterns to Avoid
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.antipatterns.map((a: any, i: number) => (
            <div key={i} className="space-y-4">
              <h4 className="font-bold text-amber-400">{a.pattern}</h4>
              <p className="text-sm text-gray-400 leading-relaxed">{a.why}</p>
              <div className="p-4 bg-white/5 rounded-xl border border-white/10 text-xs font-bold text-emerald-400 flex items-center gap-2">
                <CheckCircle2 size={14} /> {a.fix}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
