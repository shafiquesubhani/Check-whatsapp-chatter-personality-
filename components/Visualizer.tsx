
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  PieChart, Pie, Cell
} from 'recharts';
import { AnalysisResult } from '../types';

interface VisualizerProps {
  data: AnalysisResult;
}

const COLORS = ['#8b5cf6', '#ec4899', '#f43f5e', '#f59e0b', '#10b981', '#3b82f6'];

const Visualizer: React.FC<VisualizerProps> = ({ data }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
      {/* Emotion Breakdown */}
      <div className="glass-morphism p-6 rounded-2xl">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <span className="text-pink-500">🎭</span> Emotion Spectrum
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.emotions}>
              <XAxis dataKey="emotion" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }}
                itemStyle={{ color: '#f8fafc' }}
              />
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {data.emotions.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Personality Traits Radar */}
      <div className="glass-morphism p-6 rounded-2xl">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <span className="text-purple-500">🧠</span> Personality Matrix
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data.traits}>
              <PolarGrid stroke="#334155" />
              <PolarAngleAxis dataKey="trait" stroke="#94a3b8" fontSize={10} />
              <Radar
                name="Score"
                dataKey="score"
                stroke="#a855f7"
                fill="#a855f7"
                fillOpacity={0.6}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }}
                itemStyle={{ color: '#f8fafc' }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Gauges */}
      <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="glass-morphism p-6 rounded-2xl flex flex-col items-center justify-center">
          <span className="text-gray-400 text-sm font-semibold uppercase tracking-wider mb-2">Confidence Level</span>
          <div className="text-5xl font-black text-emerald-400">{data.confidenceScore}%</div>
          <div className="w-full bg-slate-700 h-2 rounded-full mt-4 overflow-hidden">
            <div 
              className="h-full bg-emerald-500 transition-all duration-1000 ease-out" 
              style={{ width: `${data.confidenceScore}%` }}
            />
          </div>
        </div>
        <div className="glass-morphism p-6 rounded-2xl flex flex-col items-center justify-center">
          <span className="text-gray-400 text-sm font-semibold uppercase tracking-wider mb-2">Stress Indicator</span>
          <div className="text-5xl font-black text-rose-500">{data.stressScore}%</div>
          <div className="w-full bg-slate-700 h-2 rounded-full mt-4 overflow-hidden">
            <div 
              className="h-full bg-rose-600 transition-all duration-1000 ease-out" 
              style={{ width: `${data.stressScore}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Visualizer;
