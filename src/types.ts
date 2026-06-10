export interface FarmProfile {
  id?: string;
  name: string;
  location: string;
  cropType: string;
  soilType: string;
  farmingPractices: string;
  waterSource: string;
  observedProblems: string;
  fertilizerUsage: string;
  pesticideUsage: string;
  environmentalConcerns: string;
  sustainabilityGoals: string;
  createdAt?: string;
}

export interface SoilHealthData {
  score: number;
  organicMatter: number; // %
  fertilityLevel: 'Low' | 'Medium' | 'High';
  degradationRisk: 'Low' | 'Moderate' | 'High' | 'Critical';
  keyIssues: string[];
  recommendations: string[];
  rawAnalysis: string;
}

export interface WaterSustainabilityData {
  score: number;
  usageLevel: 'Low' | 'Optimal' | 'Excessive';
  conservationPotential: 'Low' | 'Medium' | 'High';
  keyIssues: string[];
  recommendations: string[];
  rawAnalysis: string;
}

export interface BiodiversityData {
  score: number;
  pollinatorActivity: 'Critical' | 'Low' | 'Fair' | 'Abundant';
  ecosystemResilience: 'Low' | 'Moderate' | 'High';
  keyIssues: string[];
  recommendations: string[];
  rawAnalysis: string;
}

export interface ClimateRiskData {
  score: number; // vulnerability score (higher is worse, or we can make it climate resilience score)
  resilienceScore: number; // 0-100 (higher is better)
  droughtRisk: 'Low' | 'Moderate' | 'High' | 'Severe';
  floodRisk: 'Low' | 'Moderate' | 'High' | 'Severe';
  heatStressRisk: 'Low' | 'Moderate' | 'High' | 'Severe';
  rawAnalysis: string;
}

export interface ActionItem {
  id: string;
  title: string;
  description: string;
  category: 'Soil' | 'Water' | 'Biodiversity' | 'Climate' | 'IPM' | 'Carbon';
  impact: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  approved: boolean; // Human-In-The-Loop gate check
}

export interface ActionRoadmap {
  day30: ActionItem[];
  day60: ActionItem[];
  day90: ActionItem[];
}

export interface ReportingData {
  executiveSummary: string;
  farmerFriendlyReport: string;
  scientificSustainabilityReport: string;
  fiftyYearImpactForecast: string;
}

export interface SustainAssessmentResult {
  id: string;
  farmProfile: FarmProfile;
  assessmentTimestamp: string;
  assessmentText: string; // From Agent 1
  soilData: SoilHealthData; // From Agent 2
  waterData: WaterSustainabilityData; // From Agent 3
  biodiversityData: BiodiversityData; // From Agent 4
  climateData: ClimateRiskData; // From Agent 5
  overallIndex: number; // From Agent 6 (0-100)
  overallReasoning: string; // From Agent 6
  roadmap: ActionRoadmap; // From Agent 7
  reports: ReportingData; // From Agent 8
}

export interface AgentLog {
  id: string;
  agentId: string;
  agentName: string;
  role: string;
  status: 'pending' | 'thinking' | 'success' | 'failed' | 'human_approval_pending' | 'human_approved';
  message: string;
  output?: string;
  timestamp: string;
}

export interface GraphState {
  currentNode: string;
  logs: AgentLog[];
  stateVariables: {
    farmProfile?: FarmProfile;
    assessmentResult?: SustainAssessmentResult;
  };
}
