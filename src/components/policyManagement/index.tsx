import React from "react";
import CreatePolicyForm from "./create";

type PolicyProps = {
  isCreate?: boolean;
};

const PolicyManagementComp = ({ isCreate }: PolicyProps) => {
  return (
    <div>
      <h2 className="text-h6 text-b4 mb-4">
        {isCreate ? "Create New Policy" : "Edit Policy"}
      </h2>
      <CreatePolicyForm />
    </div>
  );
};

export default PolicyManagementComp;
