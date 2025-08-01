"use client";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { MapPin } from "lucide-react";

interface Stop {
  gps: string;
  name: string;
}

function parseGPS(gps: string) {
  const [lat, lng] = gps.split(",");
  return { lat: parseFloat(lat), lng: parseFloat(lng) };
}

export function RouteStops({ stops }: { stops: Stop[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="w-5 h-5" />
          Route Stops
        </CardTitle>
        <CardDescription>
          {stops?.length} stops along this route
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {stops?.map((stop, index) => {
            const { lat, lng } = parseGPS(stop.gps);
            return (
              <div
                key={index}
                className="flex items-start gap-3 p-3 rounded-lg border"
              >
                <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <h3 className="font-medium">{stop.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    GPS: {lat.toFixed(4)}, {lng.toFixed(4)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
