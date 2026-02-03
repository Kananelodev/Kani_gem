export interface AnalysisResult {
    intent: string;
    interpretation: string;
    misalignment_points: string[];
    suggested_clarification: string;
    alignment_score?: number;
}
