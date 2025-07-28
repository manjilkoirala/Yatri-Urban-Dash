import { RootState } from "@/lib/store/store";
import { Action } from "../enums/actionEnum";
import { matchesResourceActionEffect } from "../matchResource";

export const selectAccessRules = (state: RootState) =>
  state?.permissions?.rules;

export const hasAccess = (
  rules: ReturnType<typeof selectAccessRules>,
  resource: string,
  actions: Action[],
): boolean => {
  if (!rules) return false;
  return matchesResourceActionEffect(rules, resource, actions);
};
