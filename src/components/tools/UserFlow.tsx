import React from 'react';
import { 
  GitBranch, 
  ArrowDown, 
  ChevronRight, 
  AlertCircle, 
  CheckCircle2, 
  Zap, 
  Target,
  User,
  Layout,
  HelpCircle,
  ArrowRight
} from 'lucide-react';
import { Theme } from '../../constants';

export const UserFlow = ({ data, theme }: { data: any, theme: Theme }) => {
  return (
    <div className="space-y-12">
      {/* Header Card */}
      <div className={`p-10 rounded-[2.5rem] text-white space-y-6 relative overflow-hidden ${theme.primary}`}>
        <div className="relative z-10 space-y-4 max-w-2xl">
          <h2 className="text-4xl font-extrabold tracking-tight">{data.flowName}</h2>
          <div className="flex flex-wrap gap-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm font-bold backdrop-blur-sm">
              <User size={18} />
              User: {data.user}
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm font-bold backdrop-blur-sm">
              <Target size={18} />
              Goal: {data.goal}
            </div>
          </div>
          <div className="flex flex-wrap gap-2 pt-4">
            <span className="text-xs font-bold opacity-70 uppercase tracking-widest">Entry Points:</span>
            {data.entryPoints.map((ep: string, i: number) => (
              <span key={i} className="px-3 py-1 bg-white/10 rounded-lg text-xs font-bold">{ep}</span>
            ))}
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
      </div>

      {/* Main Flow Steps */}
      <div className="space-y-6">
        <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <GitBranch size={20} className={theme.accent} />
          Happy Path Sequence
        </h3>
        <div className="space-y-4">
          {data.steps.map((step: any, idx: number) => (
            <div key={idx} className="flex flex-col items-center">
              <div className={`w-full p-6 rounded-3xl border flex items-start gap-6 shadow-sm transition-all hover:shadow-md ${
                step.type === 'decision' ? 'bg-amber-50 border-amber-100' : 
                step.type === 'start' || step.type === 'end' ? `${theme.secondary} border-opacity-50 ${theme.border}` : 'bg-white border-gray-100'
              }`}>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold shrink-0 ${
                  step.type === 'decision' ? 'bg-amber-500' : 
                  step.type === 'start' || step.type === 'end' ? theme.primary : 'bg-gray-400'
                }`}>
                  {step.id}
                </div>
                <div className="space-y-2 flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-bold text-gray-900">{step.label}</h4>
                    <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 bg-gray-100 text-gray-500 rounded">
                      {step.type}
                    </span>
                  </div>
                  <div className={`flex items-center gap-2 text-sm font-bold ${theme.accent}`}>
                    <ArrowRight size={14} />
                    User Action: {step.action}
                  </div>
                  {step.note && (
                    <p className="text-xs text-gray-500 leading-relaxed italic">"{step.note}"</p>
                  )}
                </div>
              </div>
              {idx < data.steps.length - 1 && (
                <div className="py-2">
                  <ArrowDown size={24} className="text-gray-200" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Alternative Flows & Error States */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <Layout size={20} className={theme.accent} />
            Alternative Flows
          </h3>
          <div className="space-y-4">
            {data.alternativeFlows.map((af: any, i: number) => (
              <div key={i} className="p-6 bg-white border border-gray-100 rounded-3xl shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-gray-900">{af.name}</h4>
                  <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded ${theme.secondary} ${theme.accent}`}>
                    Trigger: {af.trigger}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {af.steps.map((s: string, j: number) => (
                    <div key={j} className="flex items-center gap-2">
                      <span className="px-3 py-1 bg-gray-50 text-gray-600 text-xs font-bold rounded-lg">{s}</span>
                      {j < af.steps.length - 1 && <ChevronRight size={12} className="text-gray-300" />}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <AlertCircle size={20} className="text-rose-500" />
            Error States & Recovery
          </h3>
          <div className="space-y-4">
            {data.errorStates.map((es: any, i: number) => (
              <div key={i} className="p-6 bg-rose-50 border border-rose-100 rounded-3xl space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-rose-900">{es.step}</h4>
                </div>
                <p className="text-sm text-rose-700 font-medium">Error: {es.error}</p>
                <div className={`p-3 bg-white/50 rounded-xl border border-rose-200 text-xs font-bold flex items-center gap-2 ${theme.accent}`}>
                  <CheckCircle2 size={14} /> Recovery: {es.recovery}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Drop-off Risks & Edge Cases */}
      <div className="p-10 bg-gray-900 rounded-[2.5rem] text-white space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Zap size={20} className="text-amber-400" />
              Drop-off Risks
            </h3>
            <div className="space-y-6">
              {data.dropoffRisks.map((r: any, i: number) => (
                <div key={i} className="space-y-3">
                  <h4 className="font-bold text-white">{r.point}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed italic">"{r.reason}"</p>
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-xs font-bold text-emerald-400 flex items-center gap-2">
                    <CheckCircle2 size={14} /> Fix: {r.fix}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <HelpCircle size={20} className={theme.accent.replace('text-', 'text-opacity-70 text-')} />
              Edge Cases
            </h3>
            <div className="space-y-6">
              {data.edgeCases.map((ec: any, i: number) => (
                <div key={i} className="space-y-2">
                  <h4 className="font-bold text-white">{ec.case}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">{ec.design}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
