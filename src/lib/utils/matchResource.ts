import { AllowDenyPolicy } from "@/interfaces/policies";
import { Action } from "./enums/actionEnum";

export const matchesResourceActionEffect = (
  rules: AllowDenyPolicy,
  resource: string,
  actions: Action,
): boolean => {
  const denyActions = {
    ...(rules?.deny?.["*"]?.actions ?? {}),
    ...(rules?.deny?.[resource]?.actions ?? {}),
  };

  if (denyActions[actions] || denyActions["*"]) {
    return false;
  }

  const allowActions = {
    ...(rules?.allow?.["*"]?.actions ?? {}),
    ...(rules?.allow?.[resource]?.actions ?? {}),
  };

  const allowDef = allowActions[actions] ?? allowActions["*"];
  if (!allowDef) {
    return false;
  }

  return true;
};
