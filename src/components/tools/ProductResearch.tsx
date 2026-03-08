import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  ShieldAlert, 
  ArrowRight,
  CheckCircle2,
  Zap,
  Target
} from 'lucide-react';
import { Theme } from '../../constants';

export const ProductResearch = ({ data, theme }: { data: any, theme: Theme }) => {
  return (
    <div className="space-y-12">
      {/* Summary Hero */}
      <div className={`p-10 rounded-[2.5rem] text-white space-y-6 relative overflow-hidden ${theme.primary}`}>
        <div className="relative z-10 space-y-4 max-w-2xl">
          <h2 className="text-4xl font-extrabold tracking-tight">{data.product}</h2>
          <p className="text-xl opacity-90 leading-relaxed font-medium">{data.summary}</p>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm font-bold backdrop-blur-sm">
            <BarChart3 size={18} />
            Market Size: {data.marketSize}
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
      </div>

      {/* Trends & Segments */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <TrendingUp size={20} className={theme.accent} />
            Macro Trends
          </h3>
          <div className="grid grid-cols-1 gap-4">
            {data.trends.map((t: any, i: number) => (
              <div key={i} className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm space-y-2">
                <h4 className="font-bold text-gray-900">{t.trend}</h4>
                <p className="text-sm text-gray-500 leading-relaxed">{t.implication}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <Users size={20} className={theme.accent} />
            Market Segments
          </h3>
          <div className="grid grid-cols-1 gap-4">
            {data.segments.map((s: any, i: number) => (
              <div key={i} className="p-6 bg-gray-50 border border-gray-100 rounded-2xl space-y-2">
                <h4 className="font-bold text-gray-900">{s.name}</h4>
                <p className="text-sm text-gray-600 leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Competitive Analysis */}
      <div className="space-y-6">
        <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <ShieldAlert size={20} className={theme.accent} />
          Competitive Landscape
        </h3>
        <div className="overflow-x-auto rounded-3xl border border-gray-100">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="p-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Competitor</th>
                <th className="p-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Core Strength</th>
                <th className="p-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Weakness</th>
                <th className="p-5 text-xs font-bold text-gray-400 uppercase tracking-widest">UX Differentiator</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {data.competitors.map((c: any, i: number) => (
                <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                  <td className="p-5 font-bold text-gray-900">{c.name}</td>
                  <td className="p-5 text-sm text-gray-600">{c.strength}</td>
                  <td className="p-5 text-sm text-gray-600">{c.weakness}</td>
                  <td className={`p-5 text-sm font-medium ${theme.accent}`}>{c.uxDiff}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={`p-6 border rounded-2xl italic font-medium ${theme.bg} ${theme.text} ${theme.border}`}>
          <strong>Whitespace Opportunity:</strong> {data.whitespace}
        </div>
      </div>

      {/* JTBD & Opportunities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <Target size={20} className={theme.accent} />
            Jobs-to-be-Done
          </h3>
          <div className="space-y-4">
            {data.jtbd.map((job: any, i: number) => (
              <div key={i} className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-gray-100 text-gray-500 rounded">
                    {job.type}
                  </span>
                </div>
                <p className="font-bold text-gray-800 leading-relaxed">"{job.job}"</p>
                <p className="text-sm text-gray-500 italic">Unmet need: {job.unmet}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <Zap size={20} className={theme.accent} />
            Strategic Opportunities
          </h3>
          <div className="space-y-4">
            {data.opportunities.map((o: any, i: number) => (
              <div key={i} className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm space-y-3">
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest ${
                    o.impact === 'High' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
                  }`}>
                    Impact: {o.impact}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest ${
                    o.feasibility === 'High' ? `${theme.secondary} ${theme.accent}` : 'bg-gray-100 text-gray-600'
                  }`}>
                    Feasibility: {o.feasibility}
                  </span>
                </div>
                <h4 className="font-bold text-gray-900">{o.area}</h4>
                <p className="text-sm text-gray-600 leading-relaxed">{o.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Risks & Next Steps */}
      <div className="p-10 bg-gray-900 rounded-[2.5rem] text-white space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <ShieldAlert size={20} className="text-rose-400" />
              Risks & Mitigations
            </h3>
            <div className="space-y-4">
              {data.risks.map((r: any, i: number) => (
                <div key={i} className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-rose-400">{r.type}</span>
                    <h4 className="font-bold text-white">{r.risk}</h4>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed">{r.mitigation}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <ArrowRight size={20} className={theme.accent.replace('text-', 'text-opacity-70 text-')} />
              Recommended Next Steps
            </h3>
            <div className="space-y-4">
              {data.nextSteps.map((step: string, i: number) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-1 ${theme.primary}`}>
                    {i + 1}
                  </div>
                  <p className="text-gray-300 font-medium leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
