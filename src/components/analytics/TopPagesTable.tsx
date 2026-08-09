import { Link } from "react-router-dom";
import { ArrowUpDown } from "lucide-react";
import { Line, LineChart } from "recharts";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card.tsx";
import { Button } from "@/components/ui/button.tsx";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table.tsx";
import type { TopPage } from "@/types/analytics.types.ts";

const MOCK_TOP_PAGES: TopPage[] = [
  {
    id: "getting-started",
    title: "Getting Started",
    views: 18420,
    uniqueVisitors: 12310,
    edits: 42,
    trend: [820, 910, 875, 960, 1040, 990, 1120].map((value) => ({ value })),
  },
  {
    id: "api-reference",
    title: "API Reference",
    views: 15230,
    uniqueVisitors: 9870,
    edits: 87,
    trend: [640, 700, 690, 720, 680, 760, 810].map((value) => ({ value })),
  },
  {
    id: "authentication",
    title: "Authentication",
    views: 12980,
    uniqueVisitors: 8420,
    edits: 23,
    trend: [510, 530, 560, 540, 590, 610, 605].map((value) => ({ value })),
  },
  {
    id: "webhooks",
    title: "Webhooks",
    views: 10540,
    uniqueVisitors: 7120,
    edits: 15,
    trend: [420, 450, 470, 440, 460, 480, 495].map((value) => ({ value })),
  },
  {
    id: "rate-limits",
    title: "Rate Limits",
    views: 9110,
    uniqueVisitors: 6230,
    edits: 9,
    trend: [380, 360, 400, 410, 390, 420, 430].map((value) => ({ value })),
  },
  {
    id: "sdks",
    title: "SDKs",
    views: 7860,
    uniqueVisitors: 5340,
    edits: 31,
    trend: [300, 320, 310, 340, 335, 350, 365].map((value) => ({ value })),
  },
  {
    id: "changelog",
    title: "Changelog",
    views: 6420,
    uniqueVisitors: 4980,
    edits: 118,
    trend: [260, 280, 250, 270, 300, 290, 310].map((value) => ({ value })),
  },
  {
    id: "billing",
    title: "Billing",
    views: 5230,
    uniqueVisitors: 3610,
    edits: 6,
    trend: [210, 220, 230, 215, 240, 235, 250].map((value) => ({ value })),
  },
  {
    id: "faq",
    title: "FAQ",
    views: 4180,
    uniqueVisitors: 3050,
    edits: 12,
    trend: [170, 180, 175, 190, 185, 200, 195].map((value) => ({ value })),
  },
  {
    id: "migration-guide",
    title: "Migration Guide",
    views: 3390,
    uniqueVisitors: 2470,
    edits: 27,
    trend: [140, 130, 150, 145, 160, 155, 170].map((value) => ({ value })),
  },
];

function TopPagesTable() {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Top Pages</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>
                <Button variant="ghost" size="sm" className="-ml-2.5">
                  Page
                  <ArrowUpDown className="h-3 w-3" />
                </Button>
              </TableHead>
              <TableHead className="text-right">
                <Button variant="ghost" size="sm">
                  Views
                  <ArrowUpDown className="h-3 w-3" />
                </Button>
              </TableHead>
              <TableHead className="text-right">
                <Button variant="ghost" size="sm">
                  Unique Visitors
                  <ArrowUpDown className="h-3 w-3" />
                </Button>
              </TableHead>
              <TableHead className="text-right">
                <Button variant="ghost" size="sm">
                  Edits
                  <ArrowUpDown className="h-3 w-3" />
                </Button>
              </TableHead>
              <TableHead className="text-right">Trend</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {MOCK_TOP_PAGES.map((page) => (
              <TableRow key={page.id}>
                <TableCell>
                  <Link
                    to={`/analytics/${page.id}`}
                    className="font-medium text-foreground underline-offset-4 hover:underline"
                  >
                    {page.title}
                  </Link>
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {page.views.toLocaleString()}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {page.uniqueVisitors.toLocaleString()}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {page.edits.toLocaleString()}
                </TableCell>
                <TableCell className="text-right">
                  <LineChart
                    width={80}
                    height={28}
                    data={page.trend}
                    className="ml-auto"
                  >
                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke="var(--color-chart-2)"
                      strokeWidth={1.5}
                      dot={false}
                    />
                  </LineChart>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

export default TopPagesTable;
