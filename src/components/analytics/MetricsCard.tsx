import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card.tsx";
import type { MetricsCardProps } from "@/types/analytics.types.ts";
import LoadingState from "@/components/common/LoadingState.tsx";

function MetricsCard({
  title,
  value,
  change,
  period,
  icon,
  loading,
}: MetricsCardProps) {
  if (loading) {
    return <LoadingState />;
  }

  return (
    <Card className="w-full">
      <CardHeader className="flex items-center gap-4 text-lg">
        {icon ? icon : null}
        <CardTitle>{title}</CardTitle>
      </CardHeader>

      <CardContent className="text-2xl font-semibold">{value}</CardContent>
      {change !== undefined ? (
        <CardContent className="text-sm text-muted-foreground">
          {change} vs last {period} days
        </CardContent>
      ) : null}
    </Card>
  );
  //Так же сюда надо пихнуьб процентное изменение по сравнению с прошлым периодом
}

export default MetricsCard;
