export interface MetricsCardProps {
  title: string;
  value: number | string;
  change?: number;
  period?: string;
  icon?: React.ReactNode;
  loading?: boolean;
}

export type MetricKeys = "views" | "edits" | "uniqueVisitors";

export type RangeShape = "day" | "week" | "month" | "year" | "previous period";

export interface TrendChartDataPoint {
  /** ISO date string, e.g. "2024-04-06" */
  date: string;
  value: number;
}

export type TrendGranularity = "day" | "week" | "month";

export interface TrendChartProps {
  title?: string;
  description?: string;
  label?: string;
  data: TrendChartDataPoint[];
  defaultGranularity?: TrendGranularity;
  loading?: boolean;
}

export interface PageMetric {
  views: number;
  uniqueVisitors: number;
  edits: number;
}

export interface TopPage extends PageMetric {
  id: string;
  title: string;
  trend: { value: number }[];
}
export interface PageData {
  date: string;
  views: number;
  edits: number;
  uniqueVisitors: number;
}
export interface MockDataStructure {
  id: string;
  title: string;
  data: PageData[];
}
