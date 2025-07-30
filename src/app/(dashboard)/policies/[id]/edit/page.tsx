"use client";
import HeaderWrapper from "@/components/headerWrapper";
import PolicyManagementComp from "@/components/policyManagement";
import { getPolicyById } from "@/lib/api/api";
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

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getPolicyById(policyId);
        console.log("policy res", response?.data);
        setPolicies(response?.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, [policyId]);

  if (!canEditPolicy) {
    return notFound();
  }
  return (
    <HeaderWrapper title={"Policy Management"}>
      <PolicyManagementComp policies={policies} />
    </HeaderWrapper>
  );
};

export default EditPolicy;
