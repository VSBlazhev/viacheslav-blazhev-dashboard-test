import MetricsCard from "@/components/analytics/MetricsCard.tsx";
import type { MetricKeys } from "@/types/analytics.types.ts";
import { EyeIcon, PencilIcon, UsersIcon } from "lucide-react";

const METRIC_ICONS: Record<MetricKeys, React.ReactNode> = {
  views: <EyeIcon className="h-4 w-4" />,
  edits: <PencilIcon className="h-4 w-4" />,
  uniqueVisitors: <UsersIcon className="h-4 w-4" />,
};

const METRIC_TITLES: Record<MetricKeys, string> = {
  views: "Views",
  edits: "Edits",
  uniqueVisitors: "Unique Visitors",
};

function AnalyticsDetail() {

  // тут парсим id страницы и пихарим в хук
  // берем период из контекста

  function useAnalyticsPseudoHook() {
    const data: Record<
      MetricKeys,
      { value: number; change?: number; period?: string }
    > = {
      edits: { value: 1, change: 0.1, period: "last week" },
      views: { value: 2, change: 1, period: "last week" },
      uniqueVisitors: { value: 3 },
    };
    return { data, loading: true, error: false };
  }
  const { data } = useAnalyticsPseudoHook();
  // useAnalyticsDetails(id или url страницы и dateRange который допустим изначально в неделю
  // за его изменение будет отвечать DateRangePicker)
  // эта штука возвращает на данные в таком виде return {edits, views, uniqevisitors}

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <MetricsCard
        title={METRIC_TITLES.edits}
        value={data.edits.value}
        change={data.edits.change}
        period={data.edits.period}
        icon={METRIC_ICONS.edits}
      />
      <MetricsCard
        title={METRIC_TITLES.views}
        value={data.views.value}
        change={data.views.change}
        period={data.views.period}
        icon={METRIC_ICONS.views}
      />
      <MetricsCard
        title={METRIC_TITLES.uniqueVisitors}
        value={data.uniqueVisitors.value}
        change={data.uniqueVisitors.change}
        period={data.uniqueVisitors.period}
        icon={METRIC_ICONS.uniqueVisitors}
      />
    </div>
  );
}

export default AnalyticsDetail;
