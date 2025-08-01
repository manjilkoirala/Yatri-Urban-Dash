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
import { getDrivers } from "@/lib/api/api";
import { Driver } from "@/interfaces/drivers";

interface DriverComboboxProps {
  selectedDriver: Driver | null;
  setSelectedDriver: (driver: Driver | null) => void;
}

export function DriverCombobox({
  selectedDriver,
  setSelectedDriver,
}: DriverComboboxProps) {
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");
  const [drivers, setDrivers] = React.useState<Driver[]>([]);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    const handler = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await getDrivers({ q: search });
        setDrivers(res?.data?.items ?? []);
      } catch (error) {
        console.error("Failed to fetch drivers:", error);
        setDrivers([]);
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
          {selectedDriver
            ? `${selectedDriver.firstName} ${selectedDriver.lastName}`
            : "Select driver..."}
          <ChevronsUpDown className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-[var(--radix-popover-trigger-width)] p-0"
        align="start"
      >
        <Command shouldFilter={false}>
          <CommandInput
            placeholder="Search drivers..."
            className="h-9"
            value={search}
            onValueChange={setSearch}
          />
          <CommandList>
            {loading ? (
              <p className="p-2 text-sm text-muted-foreground">Loading...</p>
            ) : (
              <>
                <CommandEmpty>No drivers found.</CommandEmpty>
                <CommandGroup>
                  {drivers.map((driver) => (
                    <CommandItem
                      key={driver.id}
                      value={`${driver.firstName} ${driver.lastName}`}
                      onSelect={() => {
                        setSelectedDriver(driver);
                        setOpen(false);
                      }}
                    >
                      {`${driver.firstName} ${driver.lastName}`}
                      <Check
                        className={cn(
                          "ml-auto",
                          selectedDriver?.id === driver.id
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
