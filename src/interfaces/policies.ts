import { PolicyEffect } from "@/lib/utils/enums/policyEffect";

export type ActionDefinition = {
  actionCondition?: ResourceActionCondition;
};

type ResourceActionCondition = {
  label: string;
  condition: Record<string, unknown>;
};

type ResourcePolicy = {
  actions: Record<string, ActionDefinition>;
  effect?: PolicyEffect;
};

export type AllowDenyPolicy = {
  allow: Record<string, ResourcePolicy>;
  deny: Record<string, ResourcePolicy>;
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
