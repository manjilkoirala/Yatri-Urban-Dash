import { Badge } from "@/components/ui/badge";
import { FareMatrix } from "@/components/ui/face-matrix";
import { RouteStops } from "@/components/ui/route-stops";
import { RouteSummary } from "@/components/ui/route-summary";
import { Clock } from "lucide-react";

interface Stop {
  gps: string;
  name: string;
}

interface RouteData {
  id: number;
  name: string;
  stops: Stop[];
  fares: number[][];
  createdAt: string;
  updatedAt: string;
}

async function getRouteData(id: string): Promise<RouteData> {
  console.log(id);

  const mockData: RouteData = {
    id: 1,
    name: "Route A",
    stops: [
      { gps: "27.7172,85.3240", name: "Stop 1" },
      { gps: "27.7000,85.3333", name: "Stop 2" },
      { gps: "27.6900,85.3500", name: "Stop 3" },
    ],
    fares: [
      [0, 20, 30],
      [20, 0, 25],
      [30, 25, 0],
    ],
    createdAt: "2025-07-24T12:09:33.829Z",
    updatedAt: "2025-07-24T12:09:33.829Z",
  };
  return mockData;
}

export default async function RouteDetailsPage({
  params,
}: {
  params: { id: string };
}) {
  const route = await getRouteData(params.id);

  const formatDate = (date: string) =>
    new Date(date).toLocaleString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  return (
    <div className="container mx-auto px-4 max-w-4xl">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <h1 className="text-3xl font-bold">{route.name}</h1>
          <Badge variant="secondary">Route #{route.id}</Badge>
        </div>
        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>Created: {formatDate(route.createdAt)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>Updated: {formatDate(route.updatedAt)}</span>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        <RouteStops stops={route.stops} />
        <FareMatrix stops={route.stops} fares={route.fares} />
      </div>

      <RouteSummary totalStops={route.stops.length} fares={route.fares} />
    </div>
  );
}
