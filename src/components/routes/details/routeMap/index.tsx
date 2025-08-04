"use client";

import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { useEffect, useRef } from "react";

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAP_BOX_ACCESS_TOKEN!;

type Props = {
  stops: { name: string; gps: string }[];
  routeLine: [number, number][];
};

export default function RouteMap({ stops, routeLine }: Props) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);

  useEffect(() => {
    if (!routeLine || routeLine.length === 0) return;

    if (mapRef.current) {
      mapRef.current.remove();
      mapRef.current = null;
    }

    const map = new mapboxgl.Map({
      container: mapContainerRef.current!,
      style: "mapbox://styles/mapbox/streets-v11",
      center: routeLine[0],
      zoom: 13,
    });

    mapRef.current = map;

    map.on("load", () => {
      // Add route polyline
      map.addSource("route", {
        type: "geojson",
        data: {
          type: "Feature",
          properties: {},
          geometry: {
            type: "LineString",
            coordinates: routeLine,
          },
        },
      });

      map.addLayer({
        id: "route-line",
        type: "line",
        source: "route",
        layout: {
          "line-join": "round",
          "line-cap": "round",
        },
        paint: {
          "line-color": "#3b82f6",
          "line-width": 4,
        },
      });

      // Add stop markers
      stops.forEach((stop) => {
        const [lat, lng] = stop.gps.split(",").map(Number);
        const popup = new mapboxgl.Popup({ offset: 25 }).setText(stop.name);

        new mapboxgl.Marker({ color: "#ef4444" })
          .setLngLat([lng, lat])
          .setPopup(popup)
          .addTo(map);
      });
    });
  }, [routeLine, stops]);

  if (!routeLine || routeLine.length === 0) {
    return null; // ⛔️ return AFTER hooks
  }

  return (
    <div className="w-full h-[400px] rounded-lg border mb-8 overflow-hidden">
      <div ref={mapContainerRef} className="w-full h-full" />
    </div>
  );
}
