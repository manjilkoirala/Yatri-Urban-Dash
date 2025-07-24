"use client";

import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { ChevronDownIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AssignmentCardProps } from "@/interfaces/assignment";

interface Option {
  id: string;
}

export function AssignmentCard<
  TPrimary extends Option,
  TSecondary extends Option,
>({
  title,
  primaryLabel,
  secondaryLabel,
  primaryOptions,
  secondaryOptions,
  getPrimaryDisplay,
  getSecondaryDisplay,
  primaryInfoComponent,
  secondaryInfoComponent,
  AssignmentStatusComponent,
}: AssignmentCardProps<TPrimary, TSecondary>) {
  const [selectedPrimaryId, setSelectedPrimaryId] = useState("");
  const [selectedSecondaryId, setSelectedSecondaryId] = useState("");

  const selectedPrimary =
    primaryOptions.find((item) => item.id === selectedPrimaryId) || null;
  const selectedSecondary =
    secondaryOptions.find((item) => item.id === selectedSecondaryId) || null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 ">
      {/* Assignment Form */}
      <div className="space-y-6">
        <Card>
          <CardContent className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-800">{title}</h2>

            {/* Primary Dropdown */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {primaryLabel}
                <span className="text-red-500">*</span>
              </label>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-between pl-2 pr-2"
                  >
                    {selectedPrimary
                      ? getPrimaryDisplay(selectedPrimary)
                      : `Choose ${primaryLabel.toLowerCase()}...`}
                    <ChevronDownIcon className="ml-2 h-4 w-4 text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-full">
                  {primaryOptions.map((option) => (
                    <DropdownMenuItem
                      key={option.id}
                      onSelect={() => setSelectedPrimaryId(option.id)}
                    >
                      {getPrimaryDisplay(option)}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Secondary Dropdown */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {secondaryLabel}
                <span className="text-red-500">*</span>
              </label>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-between pl-2 pr-2"
                  >
                    {selectedSecondary
                      ? getSecondaryDisplay(selectedSecondary)
                      : `Choose ${secondaryLabel.toLowerCase()}...`}
                    <ChevronDownIcon className="ml-2 h-4 w-4 text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-full">
                  {secondaryOptions.map((option) => (
                    <DropdownMenuItem
                      key={option.id}
                      onSelect={() => setSelectedSecondaryId(option.id)}
                    >
                      {getSecondaryDisplay(option)}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            {/* Assignment Status */}
            {AssignmentStatusComponent && (
              <div>
                {AssignmentStatusComponent({
                  selectedPrimary,
                  selectedSecondary,
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Info Display */}
      <div className="space-y-6">
        <Card>
          <CardContent className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-800">
              Information Display
            </h2>

            {selectedPrimary ? (
              primaryInfoComponent(selectedPrimary)
            ) : (
              <p className="text-center text-muted-foreground">
                No {primaryLabel.toLowerCase()} selected
              </p>
            )}

            <hr className="border-t border-gray-200" />

            {selectedSecondary ? (
              secondaryInfoComponent(selectedSecondary)
            ) : (
              <p className="text-center text-muted-foreground">
                No {secondaryLabel.toLowerCase()} selected
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
