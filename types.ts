
export interface CompetitorData {
  url: string;
  metrics: {
    pageSpeed: number;
    seoScore: number;
    backlinks: string;
    keywords: number;
  };
  sentiment: {
    score: number;
    summary: string;
  };
  pricing: {
    positioning: 'Premium' | 'Mid-range' | 'Value' | 'Aggressive';
    summary: string;
  };
  ads: {
    activity: 'High' | 'Moderate' | 'Low' | 'None';
    platforms: string[];
  };
}

export interface AnalysisReport {
  userSite: CompetitorData;
  competitors: CompetitorData[];
  insights: {
    trafficLossReason: string;
    competitorOutperformance: string;
    revenueGapEstimation: string;
    recommendedActions: string[];
  };
}

export interface AppState {
  userUrl: string;
  competitorUrls: string[];
  loading: boolean;
  loadingStep: string;
  report: AnalysisReport | null;
  error: string | null;
}
