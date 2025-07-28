"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export function RouteSummary({
  totalStops,
  fares,
}: {
  totalStops: number;
  fares: number[][];
}) {
  const fareValues = fares.flat().filter((f) => f > 0);
  const max = Math.max(...fareValues);
  const min = Math.min(...fareValues);
  const avg = fareValues.reduce((a, b) => a + b, 0) / fareValues.length;

  return (
    <Card className="mt-6">
      <CardHeader>
        <CardTitle>Route Summary</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <SummaryCard title="Total Stops" value={totalStops} />
          <SummaryCard title="Max Fare" value={`Rs.${max}`} />
          <SummaryCard title="Min Fare" value={`Rs.${min}`} />
          <SummaryCard title="Avg Fare" value={`Rs.${avg.toFixed(0)}`} />
        </div>
      </CardContent>
    </Card>
  );
}

function SummaryCard({
  title,
  value,
}: {
  title: string;
  value: string | number;
}) {
  return (
    <div className="text-center p-4 bg-muted rounded-lg">
      <div className="text-2xl font-bold text-primary">{value}</div>
      <div className="text-sm text-muted-foreground">{title}</div>
    </div>
  );
}
