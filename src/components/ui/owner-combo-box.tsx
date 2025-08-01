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
import { getOwners } from "@/lib/api/api";
import { Owner } from "@/interfaces/owners";

interface OwnerComboboxProps {
  selectedOwner: Owner | null;
  setSelectedOwner: (owner: Owner | null) => void;
}

export function OwnerCombobox({
  selectedOwner,
  setSelectedOwner,
}: OwnerComboboxProps) {
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");
  const [owners, setOwners] = React.useState<Owner[]>([]);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    const handler = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await getOwners({ q: search });
        setOwners(res?.data?.items ?? []);
      } catch (error) {
        console.error("Failed to fetch owners:", error);
        setOwners([]);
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
          {selectedOwner
            ? `${selectedOwner.firstName} ${selectedOwner.lastName}`
            : "Select owner..."}
          <ChevronsUpDown className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-[var(--radix-popover-trigger-width)] p-0"
        align="start"
      >
        <Command shouldFilter={false}>
          <CommandInput
            placeholder="Search owners..."
            className="h-9"
            value={search}
            onValueChange={setSearch}
          />
          <CommandList>
            {loading ? (
              <p className="p-2 text-sm text-muted-foreground">Loading...</p>
            ) : (
              <>
                <CommandEmpty>No owners found.</CommandEmpty>
                <CommandGroup>
                  {owners.map((owner) => (
                    <CommandItem
                      key={owner.id}
                      value={`${owner.firstName} ${owner.lastName}`}
                      onSelect={() => {
                        setSelectedOwner(owner);
                        setOpen(false);
                      }}
                    >
                      {owner.firstName} {owner.lastName}
                      <Check
                        className={cn(
                          "ml-auto",
                          selectedOwner?.id === owner.id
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
