import React from "react";
import CreatePolicyForm from "./create";
import { PolicyFormValues, ResourceGroup } from "@/interfaces/policies";

type PolicyProps = {
  isCreate?: boolean;
  policies?: any;
  groupedResources: ResourceGroup[];
  accessPolicy?: PolicyFormValues[];
};

const PolicyManagementComp = ({
  isCreate,
  policies,
  groupedResources,
  accessPolicy,
}: PolicyProps) => {
  return (
    <div>
      <h2 className="text-h6 text-b4 mb-4">
        {isCreate ? "Create New Policy" : "Edit Policy"}
      </h2>
      <CreatePolicyForm
        isCreate={isCreate}
        policies={policies}
        groupedResources={groupedResources}
        accessPolicy={accessPolicy}
      />
    </div>
  );
};

export default PolicyManagementComp;
