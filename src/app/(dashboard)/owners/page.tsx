"use client";
import HeaderWrapper from "@/components/headerWrapper";
import OwnersComponent from "@/components/owners";
import { Spinner } from "@/components/spinLoader";
import { getOwners } from "@/lib/api/api";
import { Action } from "@/lib/utils/enums/actionEnum";
import { Resource } from "@/lib/utils/enums/resourceEnum";
import { hasAccess, selectAccessRules } from "@/lib/utils/permissions/selector";
import { notFound } from "next/navigation";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const Owners = () => {
  const [owners, setOwners] = useState([]);
  const [loading, setLoading] = useState<boolean>(true);

  const accessRules = useSelector(selectAccessRules);
  const canViewOwners = hasAccess(accessRules, Resource.owner, Action.read);
  const canCreateOwners = hasAccess(accessRules, Resource.owner, Action.create);

  useEffect(() => {
    const fetchOwners = async () => {
      setLoading(true);
      if (canViewOwners) {
        try {
          const response = await getOwners();
          setOwners(response?.data?.items);
        } catch (error) {
          console.error("Failed to fetch owners:", error);
        } finally {
          setLoading(false);
        }
      }
      return setLoading(false);
    };

    fetchOwners();
  }, [canViewOwners]);

  if (loading) {
    return (
      <div className="flex justify-center items-center mt-4">
        <Spinner size={"medium"} className="text-gray-500" />
      </div>
    );
  }

  if (!canViewOwners) {
    return notFound();
  }
  return (
    <HeaderWrapper
      title="Vehicles"
      buttonTitle={canCreateOwners ? "Add Owner" : undefined}
      link={canCreateOwners ? "/owners/add-owner" : undefined}
    >
      <OwnersComponent owners={owners} />
    </HeaderWrapper>
  );
};

export default Owners;
