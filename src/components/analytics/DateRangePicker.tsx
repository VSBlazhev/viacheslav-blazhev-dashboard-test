import * as React from "react";
import type { DateRange } from "react-day-picker";
import { format, subDays } from "date-fns";
import { CalendarIcon } from "lucide-react";

import { Button } from "@/components/ui/button.tsx";
import { Calendar } from "@/components/ui/calendar.tsx";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover.tsx";
import { cn } from "@/lib/utils.ts";

const PRESETS = [
  { label: "7 days", days: 7 },
  { label: "30 days", days: 30 },
  { label: "60 days", days: 60 },
] as const;

function DateRangePicker() {
  const [range, setRange] = React.useState<DateRange | undefined>();
  const [open, setOpen] = React.useState(false);

  function handlePresetSelect(days: number) {
    const to = new Date();
    const from = subDays(to, days);
    setRange({ from, to });
  }

  function handleSubmit() {
    console.log(new Date(), "1");
    console.log(new Date().toISOString().substring(0, 10), "2");
    setOpen(!open);
  }

  const label = range?.from
    ? range.to
      ? `${format(range.from, "MMM d, yyyy")} - ${format(range.to, "MMM d, yyyy")}`
      : format(range.from, "MMM d, yyyy")
    : "Select date range";

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            variant="outline"
            className={cn(
              "w-full justify-start gap-2 text-left sm:w-auto",
              !range?.from && "text-muted-foreground",
            )}
          >
            <CalendarIcon className="h-4 w-4" />
            {label}
          </Button>
        }
      />
      <PopoverContent className="w-auto" align="start">
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((preset) => (
            <Button
              key={preset.days}
              variant="ghost"
              size="sm"
              onClick={() => handlePresetSelect(preset.days)}
            >
              {preset.label}
            </Button>
          ))}
        </div>

        <div className="max-w-[calc(100vw-3rem)] overflow-x-auto">
          <Calendar
            mode="range"
            selected={range}
            onSelect={setRange}
            numberOfMonths={2}
            defaultMonth={range?.from}
            disabled={{ after: new Date() }}
          />
        </div>

        <Button className="w-full" onClick={handleSubmit}>
          Apply
        </Button>
      </PopoverContent>
    </Popover>
  );
}

export default DateRangePicker;
