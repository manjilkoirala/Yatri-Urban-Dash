import { Resource } from "../enums/resourceEnum";
import { Action } from "../enums/actionEnum";

export const resourceConfig: Record<
  string,
  { resource: Resource; actions: Action[] }
> = {
  owners: {
    resource: Resource.owner,
    actions: [Action.read, Action.create, Action.update],
  },
  drivers: {
    resource: Resource.driver,
    actions: [Action.read, Action.create, Action.update],
  },
  vehicles: {
    resource: Resource.vehicle,
    actions: [Action.read, Action.create, Action.update],
  },
  routes: {
    resource: Resource.routes,
    actions: [Action.read, Action.create, Action.update],
  },
  policies: {
    resource: Resource.accessManagement,
    actions: [Action.read, Action.create, Action.update],
  },
};
