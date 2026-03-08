import React from 'react';
import { 
  User, 
  MapPin, 
  Quote, 
  Target, 
  AlertCircle, 
  Zap, 
  Monitor, 
  Smartphone, 
  Laptop,
  CheckCircle2
} from 'lucide-react';
import { Theme } from '../../constants';

export const UserPersona = ({ data, theme }: { data: any, theme: Theme }) => {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className={`w-32 h-32 rounded-3xl flex items-center justify-center shrink-0 ${theme.secondary} ${theme.accent}`}>
          <User size={64} />
        </div>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <h2 className="text-4xl font-extrabold tracking-tight text-gray-900">{data.name}</h2>
            <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm font-bold">{data.age} years old</span>
          </div>
          <div className="flex flex-wrap gap-4 text-gray-500 font-medium">
            <div className="flex items-center gap-2">
              <Zap size={16} className={theme.accent} />
              {data.role}
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={16} className={theme.accent} />
              {data.location}
            </div>
          </div>
          <div className={`relative p-6 rounded-2xl italic font-medium ${theme.bg} ${theme.text}`}>
            <Quote size={24} className={`absolute -top-3 -left-3 opacity-20 ${theme.accent}`} />
            "{data.quote}"
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Column */}
        <div className="space-y-10">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <Target size={20} className={theme.accent} />
              Goals & Objectives
            </h3>
            <div className="grid grid-cols-1 gap-3">
              {data.goals.map((goal: any, i: number) => (
                <div key={i} className={`p-4 rounded-xl border flex items-center justify-between ${
                  goal.type === 'primary' ? `bg-white border-opacity-50 shadow-sm ${theme.border}` : 'bg-gray-50 border-gray-100'
                }`}>
                  <span className="font-medium text-gray-800">{goal.label}</span>
                  <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded ${
                    goal.type === 'primary' ? `${theme.primary} text-white` : 'bg-gray-200 text-gray-500'
                  }`}>
                    {goal.type}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <AlertCircle size={20} className="text-red-500" />
              Frustrations & Pain Points
            </h3>
            <ul className="space-y-3">
              {data.frustrations.map((f: string, i: number) => (
                <li key={i} className="flex gap-3 text-gray-600 leading-relaxed">
                  <span className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2.5 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-10">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <Zap size={20} className={theme.accent} />
              Motivations
            </h3>
            <div className="space-y-6">
              {data.motivations.map((m: any, i: number) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-sm font-bold text-gray-700">
                    <span>{m.driver}</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full w-3/4 ${theme.primary}`} />
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed">{m.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 bg-gray-900 rounded-3xl text-white space-y-4">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <Monitor size={20} className={theme.accent.replace('text-', 'text-opacity-70 text-')} />
              Tech Profile
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Fluency</span>
                <span className={`font-bold ${theme.accent}`}>{data.techProfile.fluency}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {data.techProfile.devices.map((d: string, i: number) => (
                  <span key={i} className="px-3 py-1 bg-white/10 rounded-lg text-xs font-medium flex items-center gap-2">
                    {d.toLowerCase().includes('phone') ? <Smartphone size={12} /> : <Laptop size={12} />}
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8 bg-white border border-gray-100 rounded-3xl shadow-sm space-y-6">
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-gray-900">A Day in Their Life</h3>
          <p className="text-gray-600 leading-relaxed italic">"{data.dayinlife}"</p>
        </div>
        <hr className="border-gray-50" />
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <CheckCircle2 size={20} className="text-emerald-500" />
            Success Looks Like
          </h3>
          <p className="text-gray-800 font-medium leading-relaxed">"{data.successLooksLike}"</p>
        </div>
      </div>
    </div>
  );
};
