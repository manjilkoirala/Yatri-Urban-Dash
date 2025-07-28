"use client";
import HeaderWrapper from "@/components/headerWrapper";
import PolicyManagementComp from "@/components/policyManagement";
import React from "react";

const PolicyManagement = () => {
  return (
    <HeaderWrapper title={"Policy Management"}>
      <PolicyManagementComp isCreate={true} />
    </HeaderWrapper>
  );
};

export default PolicyManagement;
