import { Route, Routes } from "react-router-dom";
import Analytics from "@/pages/Analytics.tsx";
import AnalyticsDetail from "@/pages/AnalyticsDetail.tsx";
import DateRangePicker from "@/components/analytics/DateRangePicker.tsx";

function App() {
  return (
    <div className="mx-auto w-full max-w-(--breakpoint-xl) px-4 sm:px-6 lg:px-8">
      <DateRangePicker />

      <Routes>
        <Route path="/" element={<Analytics />} />
        <Route path="/analytics/:id" element={<AnalyticsDetail />} />
      </Routes>
    </div>
  );
}

export default App;
