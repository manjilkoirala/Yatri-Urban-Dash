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
  initialGps?: string | null; // Optional initial coordinates for edit mode
};

export default function LocationPickerModal({
  open,
  onClose,
  onSelect,
  initialGps = null,
}: Props) {
  const mapContainerRef = React.useRef<HTMLDivElement | null>(null);
  const mapRef = React.useRef<mapboxgl.Map | null>(null);
  const markerRef = React.useRef<mapboxgl.Marker | null>(null); // Use ref for marker

  const [selectedCoords, setSelectedCoords] = React.useState<
    [number, number] | null
  >(null);

  React.useEffect(() => {
    if (!open) return;

    // Cleanup existing map & marker on modal open
    if (mapRef.current) {
      mapRef.current.remove();
      mapRef.current = null;
    }
    markerRef.current = null;
    setSelectedCoords(null);

    // Delay to let modal render first
    const timer = setTimeout(() => {
      if (!mapContainerRef.current) return;

      // Default center Kathmandu
      let center: [number, number] = [85.324, 27.7172];

      // If initial GPS provided, parse and use as center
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

      // Show initial marker if editing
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

      // Click to place or move the marker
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
    }, 0);

    return () => clearTimeout(timer);
  }, [open, initialGps]);

  const handleConfirm = () => {
    if (selectedCoords) {
      // Format as "lat,lng"
      const gps = `${selectedCoords[1].toFixed(6)},${selectedCoords[0].toFixed(6)}`;
      onSelect(gps);
      onClose();
    }
  };

  return (
    <Dialog open={open} onOpenChange={(val) => !val && onClose()}>
      <DialogContent className="max-w-3xl p-0">
        <DialogHeader className="px-6 pt-4">
          <DialogTitle>Select Location</DialogTitle>
        </DialogHeader>
        <div className="h-[400px] w-full" ref={mapContainerRef} />
        <DialogFooter className="flex justify-end gap-2 px-6 py-4 border-t">
          <Button variant="destructive" onClick={onClose} className="px-4 py-2">
            Cancel
          </Button>
          <Button
            disabled={!selectedCoords}
            onClick={handleConfirm}
            className="gap-2"
          >
            <MapPin className="w-4 h-4" />
            Use this location
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
