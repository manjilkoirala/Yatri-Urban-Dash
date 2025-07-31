import { ResourceGroup } from "@/interfaces/policies";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { PolicyEffect } from "./utils/enums/policyEffect";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatText = (input: string): string => {
  if (input === "*") return "All";

  // Replace underscores/dashes with space, then split camelCase, then capitalize
  return input
    .replace(/[_-]/g, " ") // snake_case or kebab-case to space
    .replace(/([a-z])([A-Z])/g, "$1 $2") // camelCase to space
    .replace(/\s+/g, " ") // collapse extra spaces
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase()); // Capitalize first letter of each word
};

export const normalizeEditData = (
  editData: any,
  availableResources?: ResourceGroup[],
) => {
  const allow = editData?.allow || {};
  const deny = editData?.deny || {};

  const selectedResources: number[] = [];
  const selectedRules: Record<number, string[]> = {};
  const selectedEffects: Record<number, PolicyEffect> = {};

  // Helper to process allow/deny data
  const processEffect = (effectData: any, effectType: PolicyEffect) => {
    Object.entries(effectData).forEach(([resourceName, resourceValue]: any) => {
      const resource = availableResources?.find(
        (r) => r.resourceName === resourceName,
      );
      if (!resource) return;

      selectedResources.push(resource.resourceId);
      selectedEffects[resource.resourceId] = effectType;

      const actions = Object.keys(resourceValue.actions || {});
      selectedRules[resource.resourceId] = actions;
    });
  };

  processEffect(allow, PolicyEffect.Allow);
  processEffect(deny, PolicyEffect.Deny);

  return { selectedResources, selectedRules, selectedEffects };
};

export const groupPermissions = (items: any[]): ResourceGroup[] => {
  const map: Record<string, ResourceGroup> = {};

  items.forEach((item) => {
    const key = item.resource.name;

    if (!map[key]) {
      map[key] = {
        resourceId: item.resourceId,
        resourceName: item.resource.name,
        actions: [],
      };
    }

    map[key].actions.push({
      id: item.id,
      name: item.name,
      actionCondition: item.actionCondition || [],
    });
  });

  return Object.values(map);
};
