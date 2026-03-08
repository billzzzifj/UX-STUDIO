import React from 'react';
import { 
  Map, 
  ChevronRight, 
  Layers, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowRight,
  Layout,
  User,
  Zap
} from 'lucide-react';
import { Theme } from '../../constants';

export const Sitemap = ({ data, theme }: { data: any, theme: Theme }) => {
  return (
    <div className="space-y-12">
      {/* Header Card */}
      <div className={`p-10 rounded-[2.5rem] text-white space-y-6 relative overflow-hidden ${theme.primary}`}>
        <div className="relative z-10 space-y-4 max-w-2xl">
          <h2 className="text-4xl font-extrabold tracking-tight">{data.product} Sitemap</h2>
          <div className="flex flex-wrap gap-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm font-bold backdrop-blur-sm">
              <Layers size={18} />
              Deepest Path: {data.deepestPath}
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
      </div>

      {/* Sitemap Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {data.sections.map((section: any, idx: number) => (
          <div key={idx} className="bg-white border border-gray-100 rounded-[2rem] shadow-sm overflow-hidden flex flex-col">
            <div 
              className="px-8 py-6 text-white font-bold text-xl flex items-center justify-between"
              style={{ backgroundColor: section.color }}
            >
              {section.name}
              <Layout size={20} className="opacity-50" />
            </div>
            <div className="p-8 space-y-6 flex-1 bg-gray-50/30">
              {section.pages.map((page: any, pIdx: number) => (
                <div key={pIdx} className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-bold text-gray-900 leading-tight">
                      <ChevronRight size={16} className="text-gray-300" />
                      {page.name}
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {page.tags.map((tag: string, tIdx: number) => (
                        <span key={tIdx} className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-widest ${theme.secondary} ${theme.accent}`}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  {page.children && page.children.length > 0 && (
                    <ul className="space-y-2 pl-6 border-l border-gray-100">
                      {page.children.map((child: any, cIdx: number) => (
                        <li key={cIdx} className="flex items-center justify-between gap-2">
                          <div className="text-sm text-gray-500 font-medium flex items-center gap-2">
                            {cIdx === page.children.length - 1 ? '└──' : '├──'} {child.name}
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {child.tags && child.tags.map((tag: string, tIdx: number) => (
                              <span key={tIdx} className="px-1.5 py-0.5 bg-gray-50 text-gray-400 text-[7px] font-bold uppercase tracking-widest rounded">
                                {tag}
                              </span>
                            ))}
                          </div>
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

      {/* Consolidation & Missing Pages */}
      <div className="p-10 bg-gray-900 rounded-[2.5rem] text-white space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Zap size={20} className="text-amber-400" />
              Consolidation Opportunities
            </h3>
            <div className="space-y-4">
              {data.consolidationOpportunities.map((o: string, i: number) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-1">
                    {i + 1}
                  </div>
                  <p className="text-gray-300 font-medium leading-relaxed">{o}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <AlertTriangle size={20} className={theme.accent.replace('text-', 'text-opacity-70 text-')} />
              Commonly Overlooked Pages
            </h3>
            <div className="space-y-4">
              {data.missingPages.map((p: string, i: number) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-1 ${theme.primary}`}>
                    {i + 1}
                  </div>
                  <p className="text-gray-300 font-medium leading-relaxed">{p}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
