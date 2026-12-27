import { Link } from "react-router-dom";
import { ShieldCheck, ShieldAlert } from "lucide-react";

import RiskBadge from "../components/RiskBadge";
import type { AnalysisResponse } from "../types";

interface ResultPageProps {
  result: AnalysisResponse | null;
}

export default function ResultPage({
  result,
}: ResultPageProps) {
  if (!result) {
    return (
      <section>
        <h1>Analiz Sonucu</h1>

        <div className="panel">
          <p>Henüz bir sorgu analiz edilmedi.</p>

          <Link to="/" className="primary-button">
            Sorgu Analiz Et
          </Link>
        </div>
      </section>
    );
  }

  const confidence = result.confidence * 100;

  return (
    <section>
      <h1>Analiz Sonucu</h1>

      <div className="panel">
        <div className="panel-heading">
          {result.is_attack ? (
            <ShieldAlert color="#ef4444" size={32} />
          ) : (
            <ShieldCheck color="#22c55e" size={32} />
          )}

          <h2>
            {result.is_attack
              ? "SQL Injection Tespit Edildi"
              : "SQL Injection Tespit Edilmedi"}
          </h2>
        </div>

        <div className="result-grid">
          <div className="metric-card">
            <span className="muted">Model Güven Skoru</span>
            <h2>%{confidence.toFixed(2)}</h2>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${confidence}%` }}
              />
            </div>
          </div>

          <div className="metric-card">
            <span className="muted">Risk Seviyesi</span>
            <div>
              <RiskBadge level={result.risk_level} />
            </div>
          </div>
        </div>
      </div>

      <div className="panel">
        <h2>Analiz Edilen Sorgu</h2>

        <pre className="query-output">{result.query}</pre>
      </div>

      <div className="panel">
        <h2>Şüpheli Unsurlar</h2>

        {result.suspicious_elements.length > 0 ? (
          <ul>
            {result.suspicious_elements.map((element) => (
              <li key={element}>{element}</li>
            ))}
          </ul>
        ) : (
          <p>Belirlenen kurallarla eşleşen unsur bulunmadı.</p>
        )}

        <p className="muted">
          Bu unsurlar tek başına saldırı kanıtı değildir.
        </p>
      </div>

      <Link to="/" className="primary-button">
        Yeni Analiz
      </Link>
    </section>
  );
}