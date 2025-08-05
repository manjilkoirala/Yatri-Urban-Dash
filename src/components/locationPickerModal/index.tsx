"use client";

import * as React from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAP_BOX_ACCESS_TOKEN!;

type Props = {
  open: boolean;
  onClose: () => void;
  onSelect: (gps: string) => void;
  initialGps?: string | null;
};

export default function LocationPickerModal({
  open,
  onClose,
  onSelect,
  initialGps = null,
}: Props) {
  const mapContainerRef = React.useRef<HTMLDivElement | null>(null);
  const mapRef = React.useRef<mapboxgl.Map | null>(null);
  const markerRef = React.useRef<mapboxgl.Marker | null>(null);

  const [selectedCoords, setSelectedCoords] = React.useState<
    [number, number] | null
  >(null);

  React.useEffect(() => {
    if (!open) return;

    if (mapRef.current) {
      mapRef.current.remove();
      mapRef.current = null;
    }

    markerRef.current = null;
    setSelectedCoords(null);

    const timer = setTimeout(() => {
      if (!mapContainerRef.current) return;

      let center: [number, number] = [85.324, 27.7172]; // Kathmandu

      if (initialGps) {
        const [lat, lng] = initialGps.split(",").map(Number);
        if (!isNaN(lat) && !isNaN(lng)) {
          center = [lng, lat];
          setSelectedCoords([lng, lat]);
        }
      }

      const map = new mapboxgl.Map({
        container: mapContainerRef.current,
        style: "mapbox://styles/mapbox/streets-v11",
        center,
        zoom: 13,
      });

      mapRef.current = map;

      if (initialGps) {
        const [lat, lng] = initialGps.split(",").map(Number);
        if (!isNaN(lat) && !isNaN(lng)) {
          const editMarker = new mapboxgl.Marker({ draggable: true })
            .setLngLat([lng, lat])
            .addTo(map);

          editMarker.on("dragend", () => {
            const lngLat = editMarker.getLngLat();
            setSelectedCoords([lngLat.lng, lngLat.lat]);
          });

          markerRef.current = editMarker;
        }
      }

      map.on("click", (e) => {
        const coords: [number, number] = [e.lngLat.lng, e.lngLat.lat];
        setSelectedCoords(coords);

        if (markerRef.current) {
          markerRef.current.setLngLat(coords);
        } else {
          const newMarker = new mapboxgl.Marker({ draggable: true })
            .setLngLat(coords)
            .addTo(map);

          newMarker.on("dragend", () => {
            const lngLat = newMarker.getLngLat();
            setSelectedCoords([lngLat.lng, lngLat.lat]);
          });

          markerRef.current = newMarker;
        }
      });

      // Resize map when container size changes
      const resizeObserver = new ResizeObserver(() => {
        map.resize();
      });

      if (mapContainerRef.current) {
        resizeObserver.observe(mapContainerRef.current);
      }

      return () => {
        resizeObserver.disconnect();
      };
    }, 100);

    return () => clearTimeout(timer);
  }, [open, initialGps]);

  const handleConfirm = () => {
    if (selectedCoords) {
      const gps = `${selectedCoords[1].toFixed(6)},${selectedCoords[0].toFixed(6)}`;
      onSelect(gps);
      onClose();
    }
  };

  return (
    <Dialog open={open} onOpenChange={(val) => !val && onClose()}>
      <DialogContent
        className="w-[95vw] max-w-none sm:w-[90vw] sm:max-w-4xl md:max-w-5xl lg:max-w-6xl xl:max-w-7xl 
                   h-[90vh] max-h-[95vh] p-0 rounded-lg overflow-hidden flex flex-col"
      >
        <DialogHeader className="flex-shrink-0 px-4 sm:px-6 pt-4 pb-2">
          <DialogTitle className="text-lg sm:text-xl md:text-2xl">
            Select Location
          </DialogTitle>
        </DialogHeader>

        {/* Map Container - Takes remaining space */}
        <div className="flex-1 min-h-0 mx-4 sm:mx-6 mb-4">
          <div
            ref={mapContainerRef}
            className="w-full h-full rounded-md border"
          />
        </div>

        <DialogFooter className="flex-shrink-0 flex flex-col sm:flex-row justify-end gap-2 px-4 sm:px-6 py-3 border-t bg-background">
          <Button
            variant="outline"
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-2 order-2 sm:order-1"
          >
            Cancel
          </Button>
          <Button
            disabled={!selectedCoords}
            onClick={handleConfirm}
            className="w-full sm:w-auto gap-2 order-1 sm:order-2"
          >
            <MapPin className="w-4 h-4" />
            Use this location
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
