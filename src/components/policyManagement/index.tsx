import React from "react";
import CreatePolicyForm from "./create";

type PolicyProps = {
  isCreate?: boolean;
  policies?: any;
};

const PolicyManagementComp = ({ isCreate, policies }: PolicyProps) => {
  return (
    <div>
      <h2 className="text-h6 text-b4 mb-4">
        {isCreate ? "Create New Policy" : "Edit Policy"}
      </h2>
      <CreatePolicyForm policies={policies} />
    </div>
  );
};

export default PolicyManagementComp;
