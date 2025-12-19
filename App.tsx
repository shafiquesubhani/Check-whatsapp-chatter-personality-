
import React, { useState, useCallback } from 'react';
import { 
  BrainCircuit, 
  MessageSquareText, 
  Share2, 
  Sparkles, 
  ArrowRight, 
  Zap, 
  Trash2, 
  Loader2,
  AlertCircle
} from 'lucide-react';
import { analyzeTextPersonality } from './services/geminiService';
import { AnalysisResult, AppState } from './types';
import Visualizer from './components/Visualizer';
import ImageEditor from './components/ImageEditor';

const App: React.FC = () => {
  const [chatText, setChatText] = useState('');
  const [appState, setAppState] = useState<AppState>(AppState.LANDING);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!chatText.trim()) return;
    
    setAppState(AppState.ANALYZING);
    setError(null);
    
    try {
      const data = await analyzeTextPersonality(chatText);
      setResult(data);
      setAppState(AppState.RESULTS);
    } catch (err) {
      console.error(err);
      setError("Failed to analyze text. Please try a longer chat snippet.");
      setAppState(AppState.LANDING);
    }
  };

  const reset = () => {
    setChatText('');
    setResult(null);
    setAppState(AppState.LANDING);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 selection:bg-purple-500/30">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-pink-600 rounded-full blur-[120px]" />
      </div>

      <header className="sticky top-0 z-50 glass-morphism border-b border-slate-800 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={reset}>
            <div className="bg-gradient-to-tr from-purple-600 to-pink-500 p-2 rounded-xl">
              <BrainCircuit size={24} className="text-white" />
            </div>
            <h1 className="text-2xl font-black tracking-tighter bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              PSYCHELENS
            </h1>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
            <span className="hover:text-purple-400 transition-colors cursor-pointer">How it works</span>
            <span className="hover:text-purple-400 transition-colors cursor-pointer">Security</span>
            <button className="bg-white text-black px-4 py-2 rounded-full font-bold text-xs hover:bg-slate-200 transition-all">
              GO VIRAL
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12 relative z-10">
        {appState === AppState.LANDING && (
          <div className="flex flex-col items-center text-center space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="max-w-3xl space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-bold uppercase tracking-widest">
                <Zap size={14} /> Powered by Gemini 3 Pro
              </div>
              <h2 className="text-5xl md:text-7xl font-black leading-[1.1] tracking-tight">
                Your chats reveal your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-rose-400 neon-text-purple">
                  Real Personality.
                </span>
              </h2>
              <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto">
                Paste your WhatsApp, Instagram, or Discord chats. Our AI decodes the hidden patterns, emotions, and traits you didn't know you had.
              </p>
            </div>

            <div className="w-full max-w-4xl space-y-6">
              <div className="glass-morphism rounded-3xl p-2 focus-within:ring-2 ring-purple-500/50 transition-all">
                <textarea 
                  value={chatText}
                  onChange={(e) => setChatText(e.target.value)}
                  placeholder="Paste chat log here... (e.g., [12:30] Me: Hey, are we still on?)"
                  className="w-full h-64 bg-slate-900/50 rounded-2xl p-6 text-lg focus:outline-none resize-none placeholder:text-slate-600"
                />
                <div className="flex items-center justify-between p-4">
                  <div className="flex gap-4">
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <AlertCircle size={14} /> Privacy: No data is stored. Analysis happens in real-time.
                    </span>
                  </div>
                  <button 
                    onClick={handleAnalyze}
                    disabled={!chatText.trim() || chatText.length < 50}
                    className="group bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-600 px-8 py-4 rounded-2xl font-bold flex items-center gap-3 transition-all transform active:scale-95 shadow-2xl shadow-purple-500/20"
                  >
                    Analyze My Psyche
                    <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
              {error && (
                <div className="text-rose-400 flex items-center justify-center gap-2 font-medium">
                  <AlertCircle size={18} /> {error}
                </div>
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full pt-12">
              {[
                { icon: <MessageSquareText />, title: "Deep Analysis", desc: "Advanced NLP finds nuances in your tone and vocabulary." },
                { icon: <Zap />, title: "Real-time Processing", desc: "Get comprehensive personality results in seconds." },
                { icon: <Share2 />, title: "Viral Ready", desc: "Beautiful shareable cards designed for IG and X." }
              ].map((feature, i) => (
                <div key={i} className="glass-morphism p-8 rounded-3xl text-left border-l-2 border-purple-500/30">
                  <div className="text-purple-400 mb-4">{feature.icon}</div>
                  <h4 className="font-bold text-xl mb-2">{feature.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {appState === AppState.ANALYZING && (
          <div className="flex flex-col items-center justify-center py-32 space-y-8">
            <div className="relative">
              <div className="w-24 h-24 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <BrainCircuit className="text-purple-400 animate-pulse" size={32} />
              </div>
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-2">Reading Between the Lines...</h3>
              <p className="text-slate-400 animate-pulse">Our AI is currently mapping your emotional architecture.</p>
            </div>
          </div>
        )}

        {appState === AppState.RESULTS && result && (
          <div className="space-y-12 animate-in fade-in zoom-in-95 duration-500">
            {/* Hero Result Section */}
            <div className="text-center space-y-4">
              <h2 className="text-slate-400 font-bold uppercase tracking-widest text-sm">Your Analysis Result</h2>
              <h1 className="text-5xl md:text-7xl font-black bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent italic">
                {result.viralTagline}
              </h1>
            </div>

            {/* Main Visualizer */}
            <Visualizer data={result} />

            {/* Funny Roast Card */}
            <div className="relative group max-w-2xl mx-auto">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative glass-morphism p-10 rounded-3xl text-center space-y-6">
                <div className="text-4xl">🍿</div>
                <p className="text-2xl font-medium leading-relaxed italic text-slate-200">
                  "{result.funnySummary}"
                </p>
                <div className="flex justify-center gap-4 pt-4">
                  <button className="bg-white text-black px-6 py-3 rounded-xl font-black flex items-center gap-2 hover:scale-105 transition-transform">
                    <Share2 size={20} /> SHARE ON INSTA
                  </button>
                  <button 
                    onClick={reset}
                    className="bg-slate-800 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-700 transition-colors"
                  >
                    <Trash2 size={20} /> CLEAR
                  </button>
                </div>
              </div>
            </div>

            {/* Trait Descriptions */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {result.traits.map((trait, i) => (
                <div key={i} className="glass-morphism p-6 rounded-2xl hover:border-purple-500/50 transition-colors">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="font-bold text-lg">{trait.trait}</h4>
                    <span className="bg-purple-500/20 text-purple-400 px-2 py-1 rounded text-xs font-bold">{trait.score}%</span>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">{trait.description}</p>
                </div>
              ))}
            </div>

            {/* Image Editing Feature */}
            <ImageEditor />

          </div>
        )}
      </main>

      <footer className="border-t border-slate-900 py-12 px-6 mt-20">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 opacity-50">
            <BrainCircuit size={20} />
            <span className="font-bold tracking-tighter">PSYCHELENS</span>
          </div>
          <div className="flex gap-8 text-slate-500 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          <p className="text-slate-600 text-sm">© 2024 PsycheLens AI Lab. Built for the curious.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
