"use client";

import * as React from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { getVehicles } from "@/lib/api/api";
import { Vehicle } from "@/interfaces/vehicles";

interface VehicleComboboxProps {
  selectedVehicle: Vehicle | null;
  setSelectedVehicle: (vehicle: Vehicle | null) => void;
}

export function VehicleCombobox({
  selectedVehicle,
  setSelectedVehicle,
}: VehicleComboboxProps) {
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");
  const [vehicles, setVehicles] = React.useState<Vehicle[]>([]);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    const handler = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await getVehicles({ q: search });
        setVehicles(res?.data?.items ?? []);
      } catch (error) {
        console.error("Failed to fetch vehicles:", error);
        setVehicles([]);
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(handler);
  }, [search]);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between pl-2 pr-2"
        >
          {selectedVehicle
            ? selectedVehicle.chassisNumber
            : "Select vehicle..."}
          <ChevronsUpDown className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-[var(--radix-popover-trigger-width)] p-0"
        align="start"
      >
        <Command shouldFilter={false}>
          <CommandInput
            placeholder="Search vehicles..."
            className="h-9"
            value={search}
            onValueChange={setSearch}
          />
          <CommandList>
            {loading ? (
              <p className="p-2 text-sm text-muted-foreground">Loading...</p>
            ) : (
              <>
                <CommandEmpty>No vehicles found.</CommandEmpty>
                <CommandGroup>
                  {vehicles.map((vehicle) => (
                    <CommandItem
                      key={vehicle.id}
                      value={vehicle.chassisNumber}
                      onSelect={() => {
                        setSelectedVehicle(vehicle);
                        setOpen(false);
                      }}
                    >
                      {vehicle.chassisNumber}
                      <Check
                        className={cn(
                          "ml-auto",
                          selectedVehicle?.id === vehicle.id
                            ? "opacity-100"
                            : "opacity-0",
                        )}
                      />
                    </CommandItem>
                  ))}
                </CommandGroup>
              </>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
