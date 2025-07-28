import { Action } from "@/lib/utils/enums/actionEnum";
import { hasAccess, selectAccessRules } from "@/lib/utils/permissions/selector";
import { useSelector } from "react-redux";

export const useAccess = () => {
  const rules = useSelector(selectAccessRules);

  return (resource: string, actions: Action[]) =>
    hasAccess(rules, resource, actions);
};
