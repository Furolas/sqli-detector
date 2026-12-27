import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ScanSearch, ShieldAlert, Terminal } from "lucide-react";

import { api } from "../services/api";
import RiskBadge from "../components/RiskBadge";

import type {
  AnalysisResponse,
  PreviewResponse,
} from "../types";

interface AnalysisPageProps {
  onAnalyzed: (result: AnalysisResponse) => void;
}

export default function AnalysisPage({
  onAnalyzed,
}: AnalysisPageProps) {
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [preview, setPreview] = useState<{
    query: string;
    data: PreviewResponse;
  } | null>(null);

  const [previewError, setPreviewError] = useState<{
    query: string;
    message: string;
  } | null>(null);

  const currentPreview =
    preview?.query === query ? preview.data : null;

  const currentPreviewError =
    previewError?.query === query
      ? previewError.message
      : null;

  useEffect(() => {
    if (!query.trim()) return;

    const controller = new AbortController();

    const timer = window.setTimeout(async () => {
      try {
        const result = await api.preview(
          query,
          controller.signal
        );

        if (!controller.signal.aborted) {
          setPreview({ query, data: result });
          setPreviewError(null);
        }
      } catch {
        if (!controller.signal.aborted) {
          setPreview(null);

          setPreviewError({
            query,
            message: "Ön değerlendirme yapılamadı.",
          });
        }
      }
    }, 400);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  async function handleAnalyze() {
    if (!query.trim() || loading) return;

    setLoading(true);
    setError("");

    try {
      const result = await api.analyze(query);

      onAnalyzed(result);
      navigate("/result");
    } catch {
      setError("Analiz gerçekleştirilemedi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section>
      <h1>Sorgu Analizi</h1>

      <p className="muted">
        SQL sorgularını makine öğrenmesi ile analiz edin.
      </p>

      <div className="panel">
        <div className="panel-heading">
          <Terminal size={22} />
          <h2>SQL Sorgusu</h2>
        </div>

        <textarea
          className={`query-editor ${
            currentPreview?.risk_level === "HIGH"
              ? "query-danger"
              : ""
          }`}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setError("");
          }}
          placeholder="SQL sorgusunu buraya yazın..."
          maxLength={10000}
          disabled={loading}
          aria-label="SQL sorgusu"
        />

        <div className="editor-footer">
          <span className="muted">
            {query.length} / 10000 karakter
          </span>
        </div>

        <div className="preview-panel" aria-live="polite">
          {currentPreview ? (
            <>
              <RiskBadge level={currentPreview.risk_level} />

              <span>
                Saldırı skoru:{" "}
                {(currentPreview.attack_probability * 100)
                  .toFixed(1)}%
              </span>

              {currentPreview.risk_level === "HIGH" && (
                <ShieldAlert color="#ef4444" />
              )}
            </>
          ) : (
            <span className="muted">
              {currentPreviewError ??
                (query.trim()
                  ? "Ön değerlendirme yapılıyor..."
                  : "Analiz için bir sorgu girin.")}
            </span>
          )}
        </div>

        {error && (
          <p className="error-message">{error}</p>
        )}

        <button
          className="primary-button"
          onClick={handleAnalyze}
          disabled={!query.trim() || loading}
        >
          <ScanSearch size={20} />

          {loading ? "Analiz ediliyor..." : "Analiz Et"}
        </button>
      </div>
    </section>
  );
}