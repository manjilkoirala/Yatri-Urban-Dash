"use client";
import HeaderWrapper from "@/components/headerWrapper";
import PolicyManagementComp from "@/components/policyManagement";
import { Action } from "@/lib/utils/enums/actionEnum";
import { Resource } from "@/lib/utils/enums/resourceEnum";
import { hasAccess, selectAccessRules } from "@/lib/utils/permissions/selector";
import { notFound } from "next/navigation";
import React from "react";
import { useSelector } from "react-redux";

const PolicyManagement = () => {
  const accessRules = useSelector(selectAccessRules);
  const canCreatePolicies = hasAccess(
    accessRules,
    Resource.accessManagement,
    Action.create,
  );

  if (!canCreatePolicies) {
    return notFound();
  }
  return (
    <HeaderWrapper title={"Policy Management"}>
      <PolicyManagementComp isCreate={true} />
    </HeaderWrapper>
  );
};

export default PolicyManagement;
