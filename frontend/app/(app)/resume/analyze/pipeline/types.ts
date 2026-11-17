export type PipelineStageId =
  | "extract"
  | "validate"
  | "engine"
  | "recruiter"
  | "insights";

export type StageStatus = "pending" | "running" | "done" | "failed";

export interface Detection {
  id: string;
  section: "Contact" | "Summary" | "Experience" | "Education" | "Skills" | "Projects";
  label: string;
  topPct: number; // Top position % on page
  leftPct: number; // Left position % on page
  widthPct: number; // Width %
  heightPct: number; // Height %
  status: "detecting" | "verified";
}

export interface PipelineStageInfo {
  id: PipelineStageId;
  number: number;
  title: string;
  shortDesc: string;
  status: StageStatus;
  elapsedMs: number;
  metric?: string;
}

export interface TechLogEntry {
  id: string;
  timestamp: string;
  stage: PipelineStageId;
  level: "info" | "success" | "warn" | "error";
  message: string;
}

export interface PipelineState {
  currentStageIndex: number;
  stages: PipelineStageInfo[];
  elapsedSeconds: number;
  status: "running" | "done" | "failed" | "cancelled";
  detections: Detection[];
  activeDetectionId: string | null;
  score: {
    overall: number;
    verdict: string;
  };
  analysisId?: string;
  errorMessage?: string;
}

