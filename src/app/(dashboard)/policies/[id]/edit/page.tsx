"use client";
import HeaderWrapper from "@/components/headerWrapper";
import PolicyManagementComp from "@/components/policyManagement";
import { Spinner } from "@/components/spinLoader";
import { PolicyFormValues, ResourceGroup } from "@/interfaces/policies";
import {
  getAccessPolicyById,
  getPolicyById,
  getResourcesActions,
} from "@/lib/api/api";
import { groupPermissions } from "@/lib/utils";
import { Action } from "@/lib/utils/enums/actionEnum";
import { Resource } from "@/lib/utils/enums/resourceEnum";
import { hasAccess, selectAccessRules } from "@/lib/utils/permissions/selector";
import { notFound, useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const EditPolicy = () => {
  const accessRules = useSelector(selectAccessRules);
  const canEditPolicy = hasAccess(
    accessRules,
    Resource.accessManagement,
    Action.update,
  );

  const params = useParams();
  const policyId = params?.id as string;
  const [policies, setPolicies] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [groupedResources, setGroupedResources] = useState<ResourceGroup[]>([]);
  const [accessPolicy, setAccessPolicy] = useState<PolicyFormValues[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const policyRes = await getAccessPolicyById(policyId);
        const response = await getPolicyById(policyId);
        const res = await getResourcesActions();
        const grouped = groupPermissions(res?.data?.items || []);

        setGroupedResources(grouped);
        console.log("access res", policyRes?.data);
        setPolicies(response?.data);
        setAccessPolicy(policyRes?.data);
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [policyId]);

  if (!canEditPolicy) {
    return notFound();
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center mt-4">
        <Spinner size={"medium"} className="text-gray-500" />
      </div>
    );
  }
  return (
    <HeaderWrapper title={"Policy Management"}>
      <PolicyManagementComp
        policies={policies}
        groupedResources={groupedResources}
        accessPolicy={accessPolicy}
      />
    </HeaderWrapper>
  );
};

export default EditPolicy;
