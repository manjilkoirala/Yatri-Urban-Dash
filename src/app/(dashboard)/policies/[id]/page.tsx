"use client";

import { Action } from "@/lib/utils/enums/actionEnum";
import { Resource } from "@/lib/utils/enums/resourceEnum";
import { hasAccess, selectAccessRules } from "@/lib/utils/permissions/selector";
import { notFound } from "next/navigation";
import React from "react";
import { useSelector } from "react-redux";

const PolicyDetails = () => {
  const accessRules = useSelector(selectAccessRules);
  const canViewPolicies = hasAccess(
    accessRules,
    Resource.accessManagement,
    Action.read,
  );

  if (!canViewPolicies) {
    return notFound();
  }
  return <div>PolicyDetails</div>;
};

export default PolicyDetails;
