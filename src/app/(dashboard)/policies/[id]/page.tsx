"use client";

import { Action } from "@/lib/utils/enums/actionEnum";
import { Resource } from "@/lib/utils/enums/resourceEnum";
import { hasAccess } from "@/lib/utils/permissions/selector";
import { notFound } from "next/navigation";
import React from "react";

const PolicyDetails = () => {
  const canViewPolicies = hasAccess(Resource.accessManagement, Action.read);

  if (!canViewPolicies) {
    return notFound();
  }
  return <div>PolicyDetails</div>;
};

export default PolicyDetails;
