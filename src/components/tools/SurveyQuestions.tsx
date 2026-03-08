import React, { useState } from 'react';
import { 
  ClipboardList, 
  ChevronDown, 
  ChevronUp, 
  Clock, 
  Users, 
  CheckCircle2, 
  HelpCircle,
  Info,
  ArrowRight
} from 'lucide-react';

import { Theme } from '../../constants';

export const SurveyQuestions = ({ data, theme }: { data: any, theme: Theme }) => {
  const [openSections, setOpenSections] = useState<number[]>([0]);

  const toggleSection = (index: number) => {
    setOpenSections(prev => 
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  return (
    <div className="space-y-12">
      {/* Header Card */}
      <div className={`p-10 rounded-[2.5rem] text-white space-y-6 relative overflow-hidden ${theme.primary}`}>
        <div className="relative z-10 space-y-4 max-w-2xl">
          <h2 className="text-4xl font-extrabold tracking-tight">{data.title}</h2>
          <p className="text-xl opacity-90 leading-relaxed font-medium italic">"{data.purpose}"</p>
          <div className="flex flex-wrap gap-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm font-bold backdrop-blur-sm">
              <Users size={18} />
              Target: {data.targetRespondent}
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm font-bold backdrop-blur-sm">
              <Clock size={18} />
              Time: {data.estimatedTime}
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
      </div>

      {/* Survey Sections */}
      <div className="space-y-6">
        {data.sections.map((section: any, idx: number) => (
          <div key={idx} className="bg-white border border-gray-100 rounded-3xl shadow-sm overflow-hidden transition-all">
            <button
              onClick={() => toggleSection(idx)}
              className="w-full px-8 py-6 flex items-center justify-between hover:bg-gray-50/50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${theme.secondary} ${theme.accent}`}>
                  {idx + 1}
                </div>
                <div className="text-left">
                  <h3 className="text-xl font-bold text-gray-900">{section.name}</h3>
                  <p className="text-sm text-gray-500 font-medium">{section.purpose}</p>
                </div>
              </div>
              {openSections.includes(idx) ? <ChevronUp size={20} className="text-gray-400" /> : <ChevronDown size={20} className="text-gray-400" />}
            </button>

            {openSections.includes(idx) && (
              <div className="px-8 pb-8 pt-2 space-y-6">
                {section.questions.map((q: any, qIdx: number) => (
                  <div key={qIdx} className="p-6 bg-gray-50 border border-gray-100 rounded-2xl space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <span className={`text-[10px] font-bold uppercase tracking-widest ${theme.accent} ${theme.secondary} px-2 py-0.5 rounded`}>
                          {q.type}
                        </span>
                        <h4 className="text-lg font-bold text-gray-900 leading-tight">{q.q}</h4>
                      </div>
                      <div className="group relative">
                        <Info size={18} className={`text-gray-400 hover:${theme.accent} cursor-help`} />
                        <div className="absolute right-0 bottom-full mb-2 w-64 p-3 bg-gray-900 text-white text-xs rounded-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 shadow-xl">
                          <p className="font-bold mb-1">Why this question?</p>
                          <p className="text-gray-400 leading-relaxed italic">"{q.why}"</p>
                        </div>
                      </div>
                    </div>

                    {q.options && q.options.length > 0 && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {q.options.map((opt: string, optIdx: number) => (
                          <div key={optIdx} className="px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 shadow-sm flex items-center gap-3">
                            <div className="w-4 h-4 border-2 border-gray-200 rounded-full shrink-0" />
                            {opt}
                          </div>
                        ))}
                      </div>
                    )}

                    {q.type === 'Open Text' && (
                      <div className="h-24 bg-white border border-gray-200 rounded-xl border-dashed flex items-center justify-center text-gray-400 text-sm italic">
                        User response field...
                      </div>
                    )}

                    {q.type === 'Rating 1-5' && (
                      <div className="flex gap-4">
                        {[1, 2, 3, 4, 5].map((num) => (
                          <div key={num} className="w-10 h-10 bg-white border border-gray-200 rounded-xl flex items-center justify-center text-sm font-bold text-gray-400">
                            {num}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Research Quality Check */}
      <div className="p-10 bg-gray-900 rounded-[2.5rem] text-white space-y-8">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <CheckCircle2 size={20} className="text-emerald-400" />
          Research Quality Standards
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <h4 className="font-bold text-emerald-400">No Leading Language</h4>
            <p className="text-sm text-gray-400 leading-relaxed">Questions are neutral and objective, avoiding bias towards positive responses.</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-emerald-400">Single-Barreled</h4>
            <p className="text-sm text-gray-400 leading-relaxed">Each question addresses exactly one insight to ensure clarity and data integrity.</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-emerald-400">Actionable Insights</h4>
            <p className="text-sm text-gray-400 leading-relaxed">Every question is mapped to a specific design or product decision.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
