import type {
  AnalysisResponse,
  PreviewResponse,
  HistoryItem,
  MetricsResponse,
  QueryLabel,
} from "../types";

const API_URL =
  import.meta.env.VITE_API_URL ??
  "http://127.0.0.1:8000/api";

async function request<T>(
  path: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(
    `${API_URL}${path}`,
    options
  );

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export const api = {
  analyze(query: string) {
    return request<AnalysisResponse>("/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query }),
    });
  },

  preview(query: string, signal?: AbortSignal) {
    return request<PreviewResponse>("/preview", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query }),
      signal,
    });
  },

  getMetrics() {
    return request<MetricsResponse>("/models/metrics");
  },

  getHistory(search?: string, label?: QueryLabel) {
    const params = new URLSearchParams();

    if (search) params.set("search", search);
    if (label) params.set("label", label);

    return request<HistoryItem[]>(
      `/history?${params.toString()}`
    );
  },

  clearHistory() {
    return request<{
      message: string;
      deleted_count: number;
    }>("/history", {
      method: "DELETE",
    });
  },
};