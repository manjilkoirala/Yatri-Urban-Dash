"use client";
import HeaderWrapper from "@/components/headerWrapper";
import PolicyManagementComp from "@/components/policyManagement";
import { ResourceGroup } from "@/interfaces/policies";
import { getResourcesActions } from "@/lib/api/api";
import { groupPermissions } from "@/lib/utils";
import React, { useEffect, useState } from "react";

const PolicyManagement = () => {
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
