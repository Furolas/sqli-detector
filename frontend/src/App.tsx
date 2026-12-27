import { useState, lazy, Suspense } from "react";

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import AnalysisPage from "./pages/AnalysisPage";
import ResultPage from "./pages/ResultPage";
import HistoryPage from "./pages/HistoryPage";

import type { AnalysisResponse } from "./types";
const ModelsPage = lazy(() => import("./pages/ModelsPage"));

export default function App() {
  const [result, setResult] = useState<AnalysisResponse | null>(null);

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<AnalysisPage onAnalyzed={setResult} />} />

          <Route path="/result" element={<ResultPage result={result} />} />

          <Route
            path="/models"
            element={
              <Suspense fallback={<p>Modeller yükleniyor...</p>}>
                <ModelsPage />
              </Suspense>
            }
          />

          <Route path="/history" element={<HistoryPage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
