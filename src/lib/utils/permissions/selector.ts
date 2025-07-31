import { Action } from "../enums/actionEnum";
import { matchesResourceActionEffect } from "../matchResource";
import Cookies from "js-cookie";

export const hasAccess = (
  resource: string,
  actions: Action,
  accessRulesCookie?: string,
): boolean => {
  let storedAccessRules: any;

  try {
    // server side middleware passes cookie value
    if (accessRulesCookie) {
      storedAccessRules = JSON.parse(accessRulesCookie);
    }
    // client side read cookie using js-cookie
    else if (typeof window !== "undefined") {
      const cookie = Cookies.get("accessRules");
      if (!cookie) return false;
      storedAccessRules = JSON.parse(cookie);
    } else {
      return false;
    }
  } catch {
    return false;
  }

  return matchesResourceActionEffect(storedAccessRules, resource, actions);
};
