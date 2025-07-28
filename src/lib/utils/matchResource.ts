import { AllowDenyPolicy } from "@/interfaces/policies";
import { Action } from "./enums/actionEnum";

export const matchesResourceActionEffect = (
  rules: AllowDenyPolicy,
  resource: string,
  actions: Action[],
): boolean => {
  const deny = rules?.deny ?? {};
  const allow = rules?.allow ?? {};

  const denyActions = [
    ...(deny["*"]?.actions ?? []),
    ...(deny[resource]?.actions ?? []),
  ];

  const isDenied = denyActions.length
    ? actions.some(
        (action) =>
          denyActions.includes(action) || denyActions.includes(Action.all),
      )
    : false;

  if (isDenied) return false;

  const allowActions = [
    ...(allow["*"]?.actions ?? []),
    ...(allow[resource]?.actions ?? []),
  ];

  const isAllowed = allowActions.length
    ? actions.every(
        (action) =>
          allowActions.includes(action) || allowActions.includes(Action.all),
      )
    : false;

  return isAllowed;
};
