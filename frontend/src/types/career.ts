export interface CareerMilestone {
  title: string;
  timeframe: string;
  description: string;
  requiredSkills: string[];
}

export interface CareerPrediction {
  roadmap: CareerMilestone[];
  targetSalary: number;
  marketDemand: string;
}
