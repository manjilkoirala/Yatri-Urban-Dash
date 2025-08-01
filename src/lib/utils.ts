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
  policyItems: any,
  groupedResources: ResourceGroup[],
) => {
  const selectedResources: number[] = [];
  const selectedRules: Record<number, string[]> = {};
  const selectedEffects: Record<number, PolicyEffect> = {};
  const selectedConditions: Record<number, number[]> = {};

  const effectMap = {
    allow: PolicyEffect.Allow,
    deny: PolicyEffect.Deny,
  };

  (Object.keys(policyItems) as ("allow" | "deny")[]).forEach((effectKey) => {
    const effectData = policyItems[effectKey];

    Object.keys(effectData).forEach((resourceKey) => {
      const resource = groupedResources.find(
        (res) => res.resourceName.toLowerCase() === resourceKey.toLowerCase(),
      );

      if (!resource) return;

      if (!selectedResources.includes(resource.resourceId)) {
        selectedResources.push(resource.resourceId);
      }
      selectedEffects[resource.resourceId] = effectMap[effectKey];

      const actionsData = effectData[resourceKey].actions;
      Object.keys(actionsData).forEach((actionKey) => {
        const action = resource.actions.find(
          (a) => a.name.toLowerCase() === actionKey.toLowerCase(),
        );
        if (!action) return;

        // Add action to selectedRules
        if (!selectedRules[resource.resourceId]) {
          selectedRules[resource.resourceId] = [];
        }
        selectedRules[resource.resourceId].push(action.name);

        // Map conditions if any
        const actionCondition = actionsData[actionKey].actionCondition;
        if (actionCondition) {
          const matchingCondition = action.actionCondition.find(
            (cond) => cond.label === actionCondition.label,
          );
          if (matchingCondition) {
            if (!selectedConditions[action.id]) {
              selectedConditions[action.id] = [];
            }
            selectedConditions[action.id].push(matchingCondition.id ?? 0);
          }
        }
      });
    });
  });

  return {
    selectedResources,
    selectedRules,
    selectedEffects,
    selectedConditions,
  };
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
