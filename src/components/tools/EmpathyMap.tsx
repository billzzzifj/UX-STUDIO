import React from 'react';
import { 
  Brain, 
  Eye, 
  MessageSquare, 
  Ear, 
  AlertTriangle, 
  TrendingUp, 
  Lightbulb 
} from 'lucide-react';
import { Theme } from '../../constants';

export const EmpathyMap = ({ data, theme }: { data: any, theme: Theme }) => {
  return (
    <div className="space-y-12">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-extrabold tracking-tight text-gray-900">Empathy Map: {data.user}</h2>
        <p className="text-gray-500 font-medium">Surfacing the internal and external world of the user.</p>
      </div>

      {/* 2x2 Quadrant Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Thinks & Feels */}
        <div className={`p-8 rounded-3xl border space-y-6 ${theme.bg} ${theme.border}`}>
          <div className={`flex items-center gap-3 ${theme.accent}`}>
            <Brain size={24} />
            <h3 className="text-xl font-bold uppercase tracking-widest text-sm">Thinks & Feels</h3>
          </div>
          <ul className="space-y-4">
            {data.thinks.map((item: string, i: number) => (
              <li key={i} className={`flex gap-3 font-medium italic ${theme.text} opacity-80`}>
                <span className={`opacity-40 ${theme.accent}`}>"</span>
                {item}
                <span className={`opacity-40 ${theme.accent}`}>"</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Sees */}
        <div className="p-8 bg-emerald-50 rounded-3xl border border-emerald-100 space-y-6">
          <div className="flex items-center gap-3 text-emerald-600">
            <Eye size={24} />
            <h3 className="text-xl font-bold uppercase tracking-widest text-sm">Sees</h3>
          </div>
          <ul className="space-y-4">
            {data.sees.map((item: string, i: number) => (
              <li key={i} className="flex gap-3 text-emerald-900/70 font-medium">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mt-2.5 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Says & Does */}
        <div className="p-8 bg-amber-50 rounded-3xl border border-amber-100 space-y-6">
          <div className="flex items-center gap-3 text-amber-600">
            <MessageSquare size={24} />
            <h3 className="text-xl font-bold uppercase tracking-widest text-sm">Says & Does</h3>
          </div>
          <ul className="space-y-4">
            {data.says.map((item: string, i: number) => (
              <li key={i} className="flex gap-3 text-amber-900/70 font-medium">
                <span className="w-1.5 h-1.5 bg-amber-400 rounded-full mt-2.5 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Hears */}
        <div className="p-8 bg-rose-50 rounded-3xl border border-rose-100 space-y-6">
          <div className="flex items-center gap-3 text-rose-600">
            <Ear size={24} />
            <h3 className="text-xl font-bold uppercase tracking-widest text-sm">Hears</h3>
          </div>
          <ul className="space-y-4">
            {data.hears.map((item: string, i: number) => (
              <li key={i} className="flex gap-3 text-rose-900/70 font-medium">
                <span className="w-1.5 h-1.5 bg-rose-400 rounded-full mt-2.5 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Pains & Gains */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <AlertTriangle size={20} className="text-red-500" />
            Pains & Obstacles
          </h3>
          <div className="space-y-4">
            {data.pains.map((p: any, i: number) => (
              <div key={i} className="p-5 bg-white border border-gray-100 rounded-2xl shadow-sm space-y-3">
                <p className="font-bold text-gray-800">{p.pain}</p>
                <div className={`flex items-center gap-2 font-bold text-xs uppercase tracking-wider ${theme.accent}`}>
                  <TrendingUp size={14} /> Opportunity
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{p.opportunity}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <TrendingUp size={20} className="text-emerald-500" />
            Gains & Desires
          </h3>
          <div className="space-y-4">
            {data.gains.map((g: any, i: number) => (
              <div key={i} className="p-5 bg-white border border-gray-100 rounded-2xl shadow-sm flex items-start justify-between gap-4">
                <p className="font-bold text-gray-800">{g.gain}</p>
                <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest shrink-0 ${
                  g.type === 'emotional' ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-600'
                }`}>
                  {g.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Synthesis */}
      <div className="p-8 bg-gray-900 rounded-3xl text-white space-y-6">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <Lightbulb size={20} className={theme.accent.replace('text-', 'text-opacity-70 text-')} />
          Key Insights & Synthesis
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.synthesis.map((item: string, i: number) => (
            <div key={i} className="space-y-2">
              <span className={`font-bold text-xs uppercase tracking-widest ${theme.accent}`}>{theme.id === 'slate' ? 'Insight' : 'Key Insight'} {i + 1}</span>
              <p className="text-gray-300 leading-relaxed font-medium">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
