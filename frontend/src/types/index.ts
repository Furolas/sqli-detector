export type RiskLevel = "LOW" | "MEDIUM" | "HIGH";

export type QueryLabel = "Normal" | "Malicious";

export interface PreviewResponse {
  prediction: number;
  label: QueryLabel;
  is_attack: boolean;
  confidence: number;
  attack_probability: number;
  risk_level: RiskLevel;
}

export interface AnalysisResponse extends PreviewResponse {
  query: string;
  suspicious_elements: string[];
}

export interface HistoryItem extends AnalysisResponse {
  id: number;
  created_at: string;
}

export interface PerformanceMetrics {
  Accuracy: number;
  Precision: number;
  Recall: number;
  "F1-Score": number;
  "ROC-AUC": number;
}

export interface ModelMetrics extends PerformanceMetrics {
  Model: string;
  "Training Time (s)": number;
  "Prediction Time (s)": number;
}

export interface MetricsResponse {
  best_model: string;
  selection_criteria: string;
  validation_results: ModelMetrics[];
  test_results: PerformanceMetrics;
  test_confusion_matrix: number[][];
  dataset_size: number;
  train_size: number;
  validation_size: number;
  test_size: number;
  sklearn_version: string;
}