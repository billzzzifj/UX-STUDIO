import React, { useState } from 'react';
import { 
  Compass, 
  ChevronRight, 
  Zap, 
  AlertCircle, 
  CheckCircle2, 
  ArrowRight,
  User,
  Target,
  Clock,
  TrendingUp,
  MessageSquare,
  Eye,
  Brain
} from 'lucide-react';

import { Theme } from '../../constants';

export const UserJourneyMap = ({ data, theme }: { data: any, theme: Theme }) => {
  const [activeStage, setActiveStage] = useState(0);

  const getEmotionIcon = (emotion: string) => {
    switch (emotion) {
      case 'positive': return <TrendingUp size={20} className="text-emerald-500" />;
      case 'negative': return <AlertCircle size={20} className="text-rose-500" />;
      default: return <Zap size={20} className="text-amber-500" />;
    }
  };

  return (
    <div className="space-y-12">
      {/* Header Card */}
      <div className={`p-10 rounded-[2.5rem] text-white space-y-6 relative overflow-hidden ${theme.primary}`}>
        <div className="relative z-10 space-y-4 max-w-2xl">
          <h2 className="text-4xl font-extrabold tracking-tight">{data.journeyName}</h2>
          <div className="flex flex-wrap gap-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm font-bold backdrop-blur-sm">
              <User size={18} />
              User: {data.user}
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm font-bold backdrop-blur-sm">
              <Target size={18} />
              Goal: {data.goal}
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm font-bold backdrop-blur-sm">
              <Clock size={18} />
              Timeframe: {data.timeframe}
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
      </div>

      {/* Stage Selector Tabs */}
      <div className="flex flex-wrap gap-2 p-1 bg-gray-100 rounded-2xl">
        {data.stages.map((stage: any, idx: number) => (
          <button
            key={idx}
            onClick={() => setActiveStage(idx)}
            className={`flex-1 min-w-[120px] flex items-center justify-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
              activeStage === idx 
                ? `bg-white ${theme.accent} shadow-sm` 
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200'
            }`}
          >
            <div className={`w-2 h-2 rounded-full ${
              stage.emotion === 'positive' ? 'bg-emerald-400' : 
              stage.emotion === 'negative' ? 'bg-rose-400' : 'bg-amber-400'
            }`} />
            {stage.name}
          </button>
        ))}
      </div>

      {/* Active Stage Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Core Info */}
        <div className="lg:col-span-7 space-y-10">
          <div className="p-10 bg-white border border-gray-100 rounded-[2.5rem] shadow-sm space-y-8">
            <div className="flex items-center justify-between">
              <h3 className="text-3xl font-extrabold tracking-tight text-gray-900">{data.stages[activeStage].name}</h3>
              <div className="flex items-center gap-3 px-4 py-2 bg-gray-50 rounded-full">
                {getEmotionIcon(data.stages[activeStage].emotion)}
                <span className="text-sm font-bold text-gray-700 uppercase tracking-widest">Score: {data.stages[activeStage].emotionScore}/5</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                  <ArrowRight size={14} className={theme.accent} />
                  User Actions
                </h4>
                <ul className="space-y-4">
                  {data.stages[activeStage].actions.map((a: string, i: number) => (
                    <li key={i} className="flex gap-3 text-gray-700 font-medium leading-relaxed">
                      <span className={`w-1.5 h-1.5 rounded-full mt-2.5 shrink-0 ${theme.primary} opacity-60`} />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-6">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                  <Eye size={14} className={theme.accent} />
                  Touchpoints
                </h4>
                <div className="flex flex-wrap gap-2">
                  {data.stages[activeStage].touchpoints.map((t: string, i: number) => (
                    <span key={i} className="px-3 py-1 bg-gray-50 text-gray-600 text-xs font-bold rounded-lg border border-gray-100">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                <Brain size={14} className={theme.accent} />
                Internal Thoughts
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {data.stages[activeStage].thoughts.map((t: string, i: number) => (
                  <div key={i} className={`p-5 rounded-2xl italic font-medium leading-relaxed ${theme.bg} ${theme.text}`}>
                    "{t}"
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Pains & Opportunities */}
        <div className="lg:col-span-5 space-y-8">
          <div className="p-8 bg-rose-50 border border-rose-100 rounded-[2.5rem] space-y-6">
            <h4 className="text-xs font-bold text-rose-400 uppercase tracking-widest flex items-center gap-2">
              <AlertCircle size={14} />
              Pain Points
            </h4>
            <ul className="space-y-4">
              {data.stages[activeStage].pains.map((p: string, i: number) => (
                <li key={i} className="flex gap-3 text-rose-900 font-medium leading-relaxed">
                  <span className="w-1.5 h-1.5 bg-rose-400 rounded-full mt-2.5 shrink-0" />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-8 bg-emerald-50 border border-emerald-100 rounded-[2.5rem] space-y-6">
            <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-2">
              <Zap size={14} />
              Opportunities
            </h4>
            <ul className="space-y-4">
              {data.stages[activeStage].opportunities.map((o: string, i: number) => (
                <li key={i} className="flex gap-3 text-emerald-900 font-medium leading-relaxed">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mt-2.5 shrink-0" />
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Journey Insights */}
      <div className="p-10 bg-gray-900 rounded-[2.5rem] text-white space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <TrendingUp size={20} className={theme.accent.replace('text-', 'text-opacity-70 text-')} />
              Emotional Arc
            </h3>
            <p className="text-gray-400 leading-relaxed font-medium italic">"{data.emotionalArc}"</p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Target size={20} className="text-amber-400" />
              Moment of Truth
            </h3>
            <p className="text-gray-300 leading-relaxed font-bold">{data.momentOfTruth}</p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Zap size={20} className="text-emerald-400" />
              Biggest Opportunity
            </h3>
            <p className="text-gray-300 leading-relaxed font-bold">{data.biggestOpportunity}</p>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10">
          <h3 className="text-xl font-bold flex items-center gap-2 mb-6">
            <CheckCircle2 size={20} className="text-emerald-400" />
            Priority Fixes
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.priorityFixes.map((f: any, i: number) => (
              <div key={i} className="p-6 bg-white/5 rounded-3xl border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-bold uppercase tracking-widest ${theme.accent}`}>{f.stage}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest ${
                    f.impact === 'High' ? 'bg-emerald-500 text-white' : 'bg-gray-500 text-white'
                  }`}>
                    {f.impact} Impact
                  </span>
                </div>
                <p className="text-sm font-bold text-gray-200 leading-relaxed">{f.fix}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
