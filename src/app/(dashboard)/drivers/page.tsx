"use client";
import HeaderWrapper from "@/components/headerWrapper";
import DriversComponent from "@/components/drivers";
import { useEffect, useState } from "react";
import { getDrivers } from "@/lib/api/api";
import { Spinner } from "@/components/spinLoader";
import { useSelector } from "react-redux";
import { hasAccess, selectAccessRules } from "@/lib/utils/permissions/selector";
import { Resource } from "@/lib/utils/enums/resourceEnum";
import { Action } from "@/lib/utils/enums/actionEnum";
import { notFound } from "next/navigation";

const Drivers = () => {
  const [driver, setDriver] = useState([]);
  const [loading, setLoading] = useState<boolean>(true);

  const accessRules = useSelector(selectAccessRules);
  const canViewDrivers = hasAccess(accessRules, Resource.driver, Action.read);
  const canCreateDrivers = hasAccess(
    accessRules,
    Resource.driver,
    Action.create,
  );

  useEffect(() => {
    const fetchOwners = async () => {
      if (canViewDrivers) {
        try {
          const response = await getDrivers();
          setDriver(response?.data?.items);
        } catch (error) {
          console.error("Failed to fetch owners:", error);
        } finally {
          setLoading(false);
        }
      }
      return setLoading(false);
    };

    fetchOwners();
  }, [canViewDrivers]);

  if (!canViewDrivers) {
    return notFound();
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center mt-4">
        <Spinner size={"medium"} className="text-gray-500" />
      </div>
    );
  }

  return (
    <HeaderWrapper
      title="Drivers"
      buttonTitle={canCreateDrivers ? "Add Driver" : undefined}
      link={canCreateDrivers ? "/drivers/add-driver" : undefined}
    >
      <DriversComponent driver={driver} />
    </HeaderWrapper>
  );
};

export default Drivers;
