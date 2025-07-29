"use client";
import HeaderWrapper from "@/components/headerWrapper";
import PolicyComp from "@/components/ploicies";
import { Action } from "@/lib/utils/enums/actionEnum";
import { Resource } from "@/lib/utils/enums/resourceEnum";
import { hasAccess, selectAccessRules } from "@/lib/utils/permissions/selector";
import { notFound } from "next/navigation";
import React from "react";
import { useSelector } from "react-redux";

const PolicyPage = () => {
  const accessRules = useSelector(selectAccessRules);
  const canViewPolicies = hasAccess(
    accessRules,
    Resource.accessManagement,
    Action.read,
  );
  const canCreatePolicies = hasAccess(
    accessRules,
    Resource.accessManagement,
    Action.create,
  );

  if (!canViewPolicies) {
    return notFound();
  }
  return (
    <HeaderWrapper
      title={"Policies"}
      buttonTitle={canCreatePolicies ? "Add Policies" : undefined}
      link={canCreatePolicies ? "/policies/create" : undefined}
    >
      <PolicyComp />
    </HeaderWrapper>
  );
};

export default PolicyPage;
