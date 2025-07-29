"use client";

import HeaderWrapper from "@/components/headerWrapper";
import DetailsComponent from "@/components/owners/details";
import { Spinner } from "@/components/spinLoader";
import { getOwnerById } from "@/lib/api/api";
import { Action } from "@/lib/utils/enums/actionEnum";
import { Resource } from "@/lib/utils/enums/resourceEnum";
import { hasAccess, selectAccessRules } from "@/lib/utils/permissions/selector";
import { notFound, useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const OwnerDetails = () => {
  const params = useParams();
  const ownerId = params?.id as string;

  const [ownerData, setOwnerData] = useState<any | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const accessRules = useSelector(selectAccessRules);
  const canViewOwners = hasAccess(accessRules, Resource.owner, Action.read);

  useEffect(() => {
    if (!ownerId) return;

    const fetchOwnerLists = async () => {
      setLoading(true);
      if (canViewOwners) {
        try {
          const response = await getOwnerById(ownerId);
          console.log("res", response);

          setOwnerData(response?.data);
        } catch (err) {
          console.error(err);
        } finally {
          setLoading(false);
        }
      }
      return setLoading(false);
    };

    fetchOwnerLists();
  }, [ownerId, canViewOwners]);

  if (!canViewOwners) {
    return notFound();
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center mt-4">
        <Spinner size={"medium"} className="text-gray-500" />
      </div>
    );
  }

  if (!ownerData || ownerData?.id?.toString() !== ownerId) {
    return (
      <div className="text-xl font-medium text-gray-500 flex justify-center items-center mt-6">
        No owner found with this Id.
      </div>
    );
  }

  return (
    <HeaderWrapper title="Owner Details">
      <DetailsComponent owners={[ownerData]} />
    </HeaderWrapper>
  );
};

export default OwnerDetails;
