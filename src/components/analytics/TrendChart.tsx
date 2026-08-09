import * as React from "react";
import { format, parseISO, startOfMonth, startOfWeek } from "date-fns";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";

import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card.tsx";
import { Button } from "@/components/ui/button.tsx";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart.tsx";
import LoadingState from "@/components/common/LoadingState.tsx";
import type {
  TrendChartDataPoint,
  TrendChartProps,
  TrendGranularity,
} from "@/types/analytics.types.ts";

const GRANULARITIES: { value: TrendGranularity; label: string }[] = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
];

const DATE_FORMAT: Record<TrendGranularity, string> = {
  day: "MMM d",
  week: "MMM d",
  month: "MMM yyyy",
};

const BUCKET_START: Record<"week" | "month", (date: Date) => Date> = {
  week: (date) => startOfWeek(date, { weekStartsOn: 1 }),
  month: startOfMonth,
};

function aggregateByGranularity(
  data: TrendChartDataPoint[],
  granularity: TrendGranularity,
): TrendChartDataPoint[] {
  if (granularity === "day") {
    return [...data].sort((a, b) => a.date.localeCompare(b.date));
  }

  const bucketStart = BUCKET_START[granularity];
  const buckets = new Map<string, number>();

  for (const point of data) {
    const key = format(bucketStart(parseISO(point.date)), "yyyy-MM-dd");
    buckets.set(key, (buckets.get(key) ?? 0) + point.value);
  }

  return Array.from(buckets.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, value]) => ({ date, value }));
}

function TrendChart({
  title = "Trend",
  description,
  label = "Value",
  data,
  defaultGranularity = "day",
  loading,
}: TrendChartProps) {
  const [granularity, setGranularity] =
    React.useState<TrendGranularity>(defaultGranularity);

  const chartConfig = {
    value: {
      label,
      color: "var(--color-chart-1)",
    },
  } satisfies ChartConfig;

  const chartData = React.useMemo(
    () => aggregateByGranularity(data, granularity),
    [data, granularity],
  );

  const formatDate = (iso: string) =>
    format(parseISO(iso), DATE_FORMAT[granularity]);

  if (loading) {
    return <LoadingState />;
  }

  return (
    <Card className="w-full ">
      <CardHeader className="flex-wrap gap-2">
        <CardTitle>{title}</CardTitle>
        {description ? (
          <p className="text-sm text-muted-foreground">{description}</p>
        ) : null}
        <CardAction className="flex flex-wrap gap-1">
          {GRANULARITIES.map((option) => (
            <Button
              key={option.value}
              variant={granularity === option.value ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setGranularity(option.value)}
            >
              {option.label}
            </Button>
          ))}
        </CardAction>
      </CardHeader>

      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >
          <LineChart data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={formatDate}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              width={32}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelFormatter={(_, payload) =>
                    payload?.[0]?.payload?.date
                      ? formatDate(payload[0].payload.date)
                      : ""
                  }
                />
              }
            />
            <Line
              dataKey="value"
              type="monotone"
              stroke="var(--color-value)"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

export default TrendChart;
