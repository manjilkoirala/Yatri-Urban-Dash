"use client";
import HeaderWrapper from "@/components/headerWrapper";
import PolicyManagementComp from "@/components/policyManagement";
import { ResourceGroup } from "@/interfaces/policies";
import { getResourcesActions } from "@/lib/api/api";
import { groupPermissions } from "@/lib/utils";
import { Action } from "@/lib/utils/enums/actionEnum";
import { Resource } from "@/lib/utils/enums/resourceEnum";
import { hasAccess, selectAccessRules } from "@/lib/utils/permissions/selector";
import { notFound } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const PolicyManagement = () => {
  const accessRules = useSelector(selectAccessRules);
  const canCreatePolicies = hasAccess(
    accessRules,
    Resource.accessManagement,
    Action.create,
  );

  const [groupedResources, setGroupedResources] = useState<ResourceGroup[]>([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await getResourcesActions();
        const grouped = groupPermissions(res?.data?.items || []);

        setGroupedResources(grouped);
      } catch (error) {
        console.log(error);
      }
    };

    loadData();
  }, []);

  if (!canCreatePolicies) {
    return notFound();
  }
  return (
    <HeaderWrapper title={"Policy Management"}>
      <PolicyManagementComp
        isCreate={true}
        groupedResources={groupedResources}
      />
    </HeaderWrapper>
  );
};

export default PolicyManagement;
