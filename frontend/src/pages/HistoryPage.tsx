import { useEffect, useState } from "react";
import { Search, Trash2 } from "lucide-react";

import { api } from "../services/api";
import RiskBadge from "../components/RiskBadge";

import type { HistoryItem, QueryLabel } from "../types";

interface HistoryState {
  key: string;
  items: HistoryItem[];
  error: string;
}

export default function HistoryPage() {
  const [search, setSearch] = useState("");

  const [label, setLabel] = useState<QueryLabel | "">("");

  const [revision, setRevision] = useState(0);

  const [state, setState] = useState<HistoryState | null>(null);

  const [clearing, setClearing] = useState(false);

  const [actionError, setActionError] = useState("");

  const requestKey = JSON.stringify([search, label, revision]);

  const currentState = state?.key === requestKey ? state : null;

  const history = currentState?.items ?? [];

  useEffect(() => {
    let active = true;

    const timer = window.setTimeout(() => {
      api
        .getHistory(search, label || undefined)
        .then((items) => {
          if (active) {
            setState({
              key: requestKey,
              items,
              error: "",
            });
          }
        })
        .catch(() => {
          if (active) {
            setState({
              key: requestKey,
              items: [],
              error: "Analiz geçmişi alınamadı.",
            });
          }
        });
    }, 250);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [search, label, revision, requestKey]);

  async function handleClear() {
    const confirmed = window.confirm(
      "Tüm analiz geçmişini silmek istediğinizden emin misiniz?",
    );

    if (!confirmed) return;

    setClearing(true);
    setActionError("");

    try {
      await api.clearHistory();

      setRevision((previous) => previous + 1);
    } catch {
      setActionError("Geçmiş temizlenemedi.");
    } finally {
      setClearing(false);
    }
  }

  return (
    <section>
      <h1>Analiz Geçmişi</h1>

      <p className="muted">Daha önce gerçekleştirilen sorgu analizleri</p>

      <div className="panel">
        <div className="history-toolbar">
          <div className="search-input">
            <Search size={20} />

            <input
              type="text"
              placeholder="Sorgularda ara..."
              aria-label="Sorgularda ara"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            className="filter-select"
            aria-label="Sınıfa göre filtrele"
            value={label}
            onChange={(event) =>
              setLabel(event.target.value as QueryLabel | "")
            }
          >
            <option value="">Tüm Sorgular</option>
            <option value="Normal">Normal Sorgular</option>
            <option value="Malicious">Zararlı Sorgular</option>
          </select>

          <button
            className="danger-button"
            onClick={handleClear}
            disabled={clearing}
          >
            <Trash2 size={18} />

            {clearing ? "Temizleniyor..." : "Geçmişi Temizle"}
          </button>
        </div>

        {actionError && <p className="error-message">{actionError}</p>}

        {!currentState ? (
          <p>Geçmiş yükleniyor...</p>
        ) : currentState.error ? (
          <p className="error-message">{currentState.error}</p>
        ) : history.length === 0 ? (
          <div className="empty-state">
            <Search size={36} />
            <h3>Kayıt bulunamadı</h3>

            <p className="muted">
              Analiz geçmişi boş veya filtrelerinizle eşleşen sorgu bulunmuyor.
            </p>
          </div>
        ) : (
          <>
            <p className="muted">{history.length} analiz bulundu.</p>

            <div className="table-container">
              <table className="data-table history-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Sorgu</th>
                    <th>Sonuç</th>
                    <th>Güven Skoru</th>
                    <th>Risk</th>
                    <th>Tarih</th>
                  </tr>
                </thead>

                <tbody>
                  {history.map((item) => (
                    <tr key={item.id}>
                      <td>#{item.id}</td>

                      <td>
                        <code className="history-query">{item.query}</code>
                      </td>

                      <td>
                        <span
                          className={
                            item.is_attack ? "label-malicious" : "label-normal"
                          }
                        >
                          {item.is_attack ? "Zararlı" : "Normal"}
                        </span>
                      </td>

                      <td>%{(item.confidence * 100).toFixed(2)}</td>

                      <td>
                        <RiskBadge level={item.risk_level} />
                      </td>

                      <td>
                        {new Date(item.created_at).toLocaleString("tr-TR")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
