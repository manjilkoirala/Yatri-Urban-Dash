import { Badge } from "@/components/ui/badge";
import { FareMatrix } from "@/components/ui/face-matrix";
import { RouteStops } from "@/components/ui/route-stops";
import { RouteSummary } from "@/components/ui/route-summary";
import { Clock } from "lucide-react";
import RouteMap from "./routeMap";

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
  routeCoordinates?: {
    route: [number, number][];
    coordinates: [number, number][];
  };
}

export default function RouteDetailsPage({ route }: { route: RouteData }) {
  const formatDate = (date: string) =>
    new Date(date).toLocaleString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  if (!route || !route.stops || !route.fares) {
    return (
      <div className="text-center text-muted-foreground mt-8">
        Unable to load route details.
      </div>
    );
  }

  return (
    <div className="container mx-auto ">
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
      <RouteMap
        stops={route.stops}
        routeLine={route.routeCoordinates?.route || []}
      />
      <RouteStops stops={route.stops} />
      <FareMatrix stops={route.stops} fares={route.fares} />
      <RouteSummary totalStops={route.stops.length} fares={route.fares} />
    </div>
  );
}
