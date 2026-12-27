import { useEffect, useState } from "react";
import { Trophy } from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import { api } from "../services/api";
import type { MetricsResponse } from "../types";

function percent(value: number) {
  return `%${(value * 100).toFixed(4)}`;
}

export default function ModelsPage() {
  const [data, setData] = useState<MetricsResponse | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    api.getMetrics()
      .then((result) => {
        if (active) setData(result);
      })
      .catch(() => {
        if (active) {
          setError("Model performans bilgileri alınamadı.");
        }
      });

    return () => {
      active = false;
    };
  }, []);

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  if (!data) {
    return <p>Model performansları yükleniyor...</p>;
  }

  const chartData = data.validation_results.map((model) => ({
    name:
      model.Model === "Multinomial Naive Bayes"
        ? "Naive Bayes"
        : model.Model,
    Accuracy: model.Accuracy * 100,
    Recall: model.Recall * 100,
    F1: model["F1-Score"] * 100,
  }));

  const bestModel = data.validation_results.find(
    (model) => model.Model === data.best_model
  );

  return (
    <section>
      <h1>Model Performansı</h1>

      <p className="muted">
        Makine öğrenmesi algoritmalarının karşılaştırılması
      </p>

      <div className="panel winner-panel">
        <Trophy size={42} color="#fbbf24" />

        <div>
          <span className="muted">Seçilen Model</span>

          <h2>{data.best_model}</h2>

          <p>
            Seçim kriteri: {data.selection_criteria}
          </p>

          {bestModel && (
            <p>
              Doğrulama F1-Score:{" "}
              {percent(bestModel["F1-Score"])}
            </p>
          )}
        </div>
      </div>

      <div className="dataset-grid">
        {[
          ["Toplam Veri", data.dataset_size],
          ["Eğitim", data.train_size],
          ["Doğrulama", data.validation_size],
          ["Test", data.test_size],
        ].map(([label, value]) => (
          <div className="metric-card" key={label}>
            <span className="muted">{label}</span>
            <h2>{value.toLocaleString("tr-TR")}</h2>
          </div>
        ))}
      </div>

      <div className="panel">
        <h2>Modellerin Karşılaştırılması</h2>

        <div className="chart-container">
          <ResponsiveContainer width="100%" height={340}>
            <BarChart data={chartData}>
              <CartesianGrid
                stroke="#243247"
                strokeDasharray="3 3"
              />

              <XAxis
                dataKey="name"
                tick={{ fill: "#94a3b8" }}
              />

              <YAxis
                domain={[0, 100]}
                unit="%"
                tick={{ fill: "#94a3b8" }}
              />

              <Tooltip
                contentStyle={{
                  background: "#131e30",
                  border: "1px solid #243247",
                  borderRadius: 8,
                }}
                labelStyle={{ color: "#e2e8f0" }}
              />

              <Legend />

              <Bar
                dataKey="Accuracy"
                fill="#38bdf8"
                radius={[4, 4, 0, 0]}
              />

              <Bar
                dataKey="Recall"
                fill="#22c55e"
                radius={[4, 4, 0, 0]}
              />

              <Bar
                dataKey="F1"
                fill="#8b5cf6"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="panel">
        <h2>Doğrulama Performansı</h2>

        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Model</th>
                <th>Accuracy</th>
                <th>Precision</th>
                <th>Recall</th>
                <th>F1-Score</th>
                <th>ROC-AUC</th>
                <th>Eğitim (s)</th>
                <th>Tahmin (s)</th>
              </tr>
            </thead>

            <tbody>
              {data.validation_results.map((model) => (
                <tr
                  key={model.Model}
                  className={
                    model.Model === data.best_model
                      ? "best-model-row"
                      : ""
                  }
                >
                  <td>{model.Model}</td>
                  <td>{percent(model.Accuracy)}</td>
                  <td>{percent(model.Precision)}</td>
                  <td>{percent(model.Recall)}</td>
                  <td>{percent(model["F1-Score"])}</td>
                  <td>{percent(model["ROC-AUC"])}</td>

                  <td>
                    {model["Training Time (s)"].toFixed(4)}
                  </td>

                  <td>
                    {model["Prediction Time (s)"].toFixed(4)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="panel">
        <h2>{data.best_model} — Nihai Test Sonuçları</h2>

        <div className="test-metrics-grid">
          {Object.entries(data.test_results).map(
            ([label, value]) => (
              <div className="metric-card" key={label}>
                <span className="muted">{label}</span>
                <h2>{percent(value)}</h2>
              </div>
            )
          )}
        </div>
      </div>

      <div className="panel">
        <h2>Test Confusion Matrix</h2>

        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Gerçek / Tahmin</th>
                <th>Normal</th>
                <th>Malicious</th>
              </tr>
            </thead>

            <tbody>
              {data.test_confusion_matrix.map((row, index) => (
                <tr key={index}>
                  <th>
                    {index === 0 ? "Normal" : "Malicious"}
                  </th>

                  {row.map((value, column) => (
                    <td
                      key={column}
                      className={
                        index === column
                          ? "matrix-correct"
                          : "matrix-error"
                      }
                    >
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}