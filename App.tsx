
import React, { useState, useCallback } from 'react';
import { generateCompetitiveAnalysis } from './services/geminiService';
import { AppState, AnalysisReport } from './types';
import ComparisonChart from './components/ComparisonChart';
import MetricCard from './components/MetricCard';

// Icons
const ChartIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>;
const SpeedIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>;
const UserIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
const AlertIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>;
const RevenueIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>;

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    userUrl: '',
    competitorUrls: ['', '', ''],
    loading: false,
    loadingStep: '',
    report: null,
    error: null,
  });

  const handleUrlChange = (index: number, value: string) => {
    const newCompetitors = [...state.competitorUrls];
    newCompetitors[index] = value;
    setState(prev => ({ ...prev, competitorUrls: newCompetitors }));
  };

  const runAnalysis = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!state.userUrl) {
      setState(prev => ({ ...prev, error: 'Please enter your website URL' }));
      return;
    }

    const validCompetitors = state.competitorUrls.filter(u => u.trim() !== '');
    if (validCompetitors.length === 0) {
      setState(prev => ({ ...prev, error: 'Please enter at least one competitor URL' }));
      return;
    }

    setState(prev => ({ 
      ...prev, 
      loading: true, 
      error: null, 
      loadingStep: 'Initiating Deep Search...' 
    }));

    const steps = [
      'Scanning PageSpeed and tech stacks...',
      'Analyzing SEO metrics & backlinks...',
      'Crawling Google Reviews & sentiment...',
      'Benchmarking pricing & ad patterns...',
      'Synthesizing revenue opportunities...'
    ];

    let stepIdx = 0;
    const interval = setInterval(() => {
      if (stepIdx < steps.length) {
        setState(prev => ({ ...prev, loadingStep: steps[stepIdx] }));
        stepIdx++;
      }
    }, 2500);

    try {
      const report = await generateCompetitiveAnalysis(state.userUrl, validCompetitors);
      setState(prev => ({ ...prev, report, loading: false }));
    } catch (err: any) {
      setState(prev => ({ ...prev, error: err.message, loading: false }));
    } finally {
      clearInterval(interval);
    }
  };

  const resetAnalysis = () => {
    setState({
      userUrl: '',
      competitorUrls: ['', '', ''],
      loading: false,
      loadingStep: '',
      report: null,
      error: null,
    });
  };

  return (
    <div className="min-h-screen pb-20">
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={resetAnalysis}>
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">C</div>
            <span className="text-xl font-bold tracking-tight text-slate-800">Competitive<span className="text-blue-600">Edge</span></span>
          </div>
          <div className="text-xs font-semibold uppercase tracking-widest text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
            AI-Powered Analysis
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 pt-10">
        {!state.report && !state.loading && (
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
              Uncover your competitors' <span className="text-blue-600">hidden advantage</span>.
            </h1>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed">
              Enter your website and up to 3 competitors. Our AI pulls real-time PageSpeed data, 
              SEO metrics, sentiment, and ad activity to find where you're losing revenue.
            </p>

            <form onSubmit={runAnalysis} className="bg-white p-8 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 text-left">
              <div className="mb-8">
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Your Website</label>
                <input 
                  type="text" 
                  placeholder="example.com"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                  value={state.userUrl}
                  onChange={(e) => setState(prev => ({ ...prev, userUrl: e.target.value }))}
                />
              </div>

              <div className="mb-8">
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Competitors (Up to 3)</label>
                <div className="space-y-3">
                  {state.competitorUrls.map((url, i) => (
                    <input 
                      key={i}
                      type="text" 
                      placeholder={`Competitor ${i + 1} URL`}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                      value={url}
                      onChange={(e) => handleUrlChange(i, e.target.value)}
                    />
                  ))}
                </div>
              </div>

              {state.error && (
                <div className="mb-6 p-4 bg-rose-50 border border-rose-100 text-rose-600 rounded-xl text-sm flex items-center gap-3">
                  <AlertIcon /> {state.error}
                </div>
              )}

              <button 
                type="submit"
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-xl shadow-lg shadow-slate-900/20 transition-all flex items-center justify-center gap-2 group"
              >
                Analyze Market Position
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </form>
          </div>
        )}

        {state.loading && (
          <div className="max-w-2xl mx-auto flex flex-col items-center justify-center py-20 text-center">
            <div className="relative mb-8">
              <div className="w-24 h-24 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center animate-pulse">
                  <ChartIcon />
                </div>
              </div>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Analyzing the Landscape</h2>
            <p className="text-slate-500 animate-pulse">{state.loadingStep}</p>
          </div>
        )}

        {state.report && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h1 className="text-3xl font-extrabold text-slate-900">Intelligence Report</h1>
                <p className="text-slate-500">Benchmark for {state.userUrl}</p>
              </div>
              <button 
                onClick={resetAnalysis}
                className="px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-600 font-medium transition-colors"
              >
                Start New Analysis
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricCard 
                label="Your PageSpeed" 
                value={state.report.userSite?.metrics?.pageSpeed ?? 'N/A'} 
                description="Estimated score"
                icon={<SpeedIcon />}
                color="blue"
              />
              <MetricCard 
                label="SEO Score" 
                value={state.report.userSite?.metrics?.seoScore ?? 'N/A'} 
                description="Visibility rank"
                icon={<ChartIcon />}
                color="green"
              />
              <MetricCard 
                label="Sentiment Score" 
                value={state.report.userSite?.sentiment?.score !== undefined ? `${state.report.userSite.sentiment.score}/5.0` : 'N/A'} 
                description="Public trust rating"
                icon={<UserIcon />}
                color="amber"
              />
              <MetricCard 
                label="Revenue Gap Est." 
                value={state.report.insights?.revenueGapEstimation?.split(' ')[0] ?? 'N/A'} 
                description="Potential annual gain"
                icon={<RevenueIcon />}
                color="rose"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <ComparisonChart report={state.report} />
                
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                  <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <span className="w-1.5 h-6 bg-blue-600 rounded-full"></span>
                    Market Insights
                  </h3>
                  
                  <div className="space-y-8">
                    <section>
                      <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Traffic Loss Sources</h4>
                      <p className="text-slate-700 leading-relaxed text-lg">
                        {state.report.insights?.trafficLossReason}
                      </p>
                    </section>

                    <section>
                      <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Competitor Advantage</h4>
                      <p className="text-slate-700 leading-relaxed text-lg">
                        {state.report.insights?.competitorOutperformance}
                      </p>
                    </section>

                    <section>
                      <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Revenue Gap Analysis</h4>
                      <div className="p-6 bg-rose-50 rounded-xl border border-rose-100">
                        <p className="text-rose-900 font-medium text-lg italic">
                           &quot;{state.report.insights?.revenueGapEstimation}&quot;
                        </p>
                      </div>
                    </section>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-xl">
                  <h3 className="text-xl font-bold mb-4">Strategic Roadmap</h3>
                  <ul className="space-y-4">
                    {state.report.insights?.recommendedActions?.map((action, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 flex items-center justify-center text-xs font-bold">
                          {i + 1}
                        </span>
                        <span className="text-slate-300 text-sm leading-snug">
                          {action}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <button className="w-full mt-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition-colors">
                    Export Full Strategy
                  </button>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <h3 className="text-sm font-bold text-slate-900 mb-4 uppercase">Pricing & Sentiment</h3>
                  <div className="space-y-4">
                    <div className="pb-4 border-b border-slate-50">
                      <div className="text-xs font-bold text-blue-600 mb-1">Your Business</div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-semibold">{state.report.userSite?.pricing?.positioning ?? 'Unknown'}</span>
                        <span className="text-sm text-slate-400">{state.report.userSite?.sentiment?.score ?? '?'}/5</span>
                      </div>
                      <div className="text-xs text-slate-500">{state.report.userSite?.pricing?.summary}</div>
                    </div>

                    {(state.report.competitors || []).map((comp, i) => (
                      <div key={i} className="pb-4 last:pb-0 border-b last:border-0 border-slate-50">
                        <div className="text-xs font-bold text-slate-400 mb-1">{comp?.url}</div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-semibold">{comp?.pricing?.positioning ?? 'Unknown'}</span>
                          <span className="text-sm text-slate-400">{comp?.sentiment?.score ?? '?'}/5</span>
                        </div>
                        <div className="text-xs text-slate-500 line-clamp-2">{comp?.pricing?.summary}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <h3 className="text-sm font-bold text-slate-900 mb-4 uppercase">Ad Activity</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-500">Channels</span>
                      <span className="text-xs text-slate-500">Activity Level</span>
                    </div>
                    {([state.report.userSite, ...state.report.competitors]).filter(Boolean).map((site, i) => (
                      <div key={i} className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-1 max-w-[120px]">
                          {site?.ads?.platforms?.length > 0 ? site.ads.platforms.map((p, idx) => (
                            <span key={idx} className="px-2 py-0.5 bg-slate-100 text-[10px] rounded font-medium text-slate-600">{p}</span>
                          )) : <span className="text-[10px] text-slate-300 italic">None detected</span>}
                        </div>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          site?.ads?.activity === 'High' ? 'bg-rose-50 text-rose-600' :
                          site?.ads?.activity === 'Moderate' ? 'bg-amber-50 text-amber-600' :
                          'bg-slate-50 text-slate-400'
                        }`}>
                          {site?.ads?.activity || 'N/A'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
