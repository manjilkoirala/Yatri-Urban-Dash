import { Action } from "@/lib/utils/enums/actionEnum";

export type ResourcePolicy = {
  actions: Action[];
  effect?: "allow" | "deny";
};

export type AllowDenyPolicy = {
  allow: {
    [resource: string]: ResourcePolicy;
  };
  deny: {
    [resource: string]: ResourcePolicy;
  };
};

export interface ActionCondition {
  id?: number;
  label: string;
}

export interface ActionItem {
  id: number;
  name: string;
  actionCondition: ActionCondition[];
}

export interface ResourceGroup {
  resourceId: number;
  resourceName: string;
  actions: ActionItem[];
}

export interface PolicyFormValues {
  title: string;
  description: string;
}
