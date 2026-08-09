import AnalyticsDetail from "@/pages/AnalyticsDetail.tsx";
import DateRangePicker from "@/components/analytics/DateRangePicker.tsx";
import TrendChart from "@/components/analytics/TrendChart.tsx";
import TopPagesTable from "@/components/analytics/TopPagesTable.tsx";

const chartData = [
  { date: "2024-04-01", value: 222, mobile: 150 },
  { date: "2024-04-02", value: 97, mobile: 180 },
  { date: "2024-04-03", value: 167, mobile: 120 },
  { date: "2024-04-04", value: 242, mobile: 260 },
  { date: "2024-04-05", value: 373, mobile: 290 },
  { date: "2024-04-06", value: 301, mobile: 340 },
  { date: "2024-04-07", value: 245, mobile: 180 },
  { date: "2024-04-08", value: 409, mobile: 320 },
  { date: "2024-04-09", value: 59, mobile: 110 },
  { date: "2024-04-10", value: 261, mobile: 190 },
  { date: "2024-04-11", value: 327, mobile: 350 },
];

function Analytics() {
  return (
    <div className="flex flex-col gap-6 py-6 sm:gap-8 sm:py-8">
      <div className="flex justify-start"></div>

      <AnalyticsDetail />

      <TrendChart
        title="Views over time"
        data={chartData}
        defaultGranularity="day"
      />

      <TopPagesTable />
    </div>
  );
}

export default Analytics;
