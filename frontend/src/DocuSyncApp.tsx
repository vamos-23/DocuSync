import { BrowserRouter, Routes, Route } from "react-router";
import { BenchmarkArena } from "./pages/BenchmarkArena";
import { PipelineMetrics } from "./pages/PipelineMetrics";
import { BatchHistory } from "./pages/BatchHistory";
import { ArchitecturalSpecs } from "./pages/ArchitecturalSpecs";
import { DashboardLayout } from "./layouts/DashboardLayout";
import { ThemeInitializer } from "./components/ThemeInitializer";

function DocuSyncApp() {
  return (
    <>
      <ThemeInitializer />
      <BrowserRouter>
        <Routes>
          <Route element={<DashboardLayout />}>
            <Route path="/arena" element={<BenchmarkArena />} />
            <Route path="/metrics" element={<PipelineMetrics />} />
            <Route path="/history" element={<BatchHistory />} />
            <Route path="/specs" element={<ArchitecturalSpecs />} />
            <Route path="*" element={<BenchmarkArena />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default DocuSyncApp;
