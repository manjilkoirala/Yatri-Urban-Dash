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
import { getRoutes } from "@/lib/api/api";
import { Route } from "@/interfaces/routes";

interface RouteComboboxProps {
  selectedRoute: Route | null;
  setSelectedRoute: (route: Route | null) => void;
}

export function RouteCombobox({
  selectedRoute,
  setSelectedRoute,
}: RouteComboboxProps) {
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");
  const [routes, setRoutes] = React.useState<Route[]>([]);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    const handler = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await getRoutes({ q: search });
        setRoutes(res?.data?.items ?? []);
      } catch (error) {
        console.error("Failed to fetch routes:", error);
        setRoutes([]);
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
          {selectedRoute ? selectedRoute.name : "Select route..."}
          <ChevronsUpDown className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-[var(--radix-popover-trigger-width)] p-0"
        align="start"
      >
        <Command shouldFilter={false}>
          <CommandInput
            placeholder="Search routes..."
            className="h-9"
            value={search}
            onValueChange={setSearch}
          />
          <CommandList>
            {loading ? (
              <p className="p-2 text-sm text-muted-foreground">Loading...</p>
            ) : (
              <>
                <CommandEmpty>No routes found.</CommandEmpty>
                <CommandGroup>
                  {routes.map((route) => (
                    <CommandItem
                      key={route.id}
                      value={route.name}
                      onSelect={() => {
                        setSelectedRoute(route);
                        setOpen(false);
                      }}
                    >
                      {route.name}
                      <Check
                        className={cn(
                          "ml-auto",
                          selectedRoute?.id === route.id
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
