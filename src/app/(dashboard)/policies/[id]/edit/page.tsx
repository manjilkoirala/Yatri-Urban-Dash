"use client";
import HeaderWrapper from "@/components/headerWrapper";
import PolicyManagementComp from "@/components/policyManagement";
import React from "react";

const EditPolicy = () => {
  return (
    <HeaderWrapper title={"Policy Management"}>
      <PolicyManagementComp />
    </HeaderWrapper>
  );
};

export default EditPolicy;
