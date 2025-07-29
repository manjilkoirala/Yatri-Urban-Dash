"use client";
import HeaderWrapper from "@/components/headerWrapper";
import RoutesComponent from "@/components/routes";
import { Spinner } from "@/components/spinLoader";
import { getRoutes } from "@/lib/api/api";
import { Action } from "@/lib/utils/enums/actionEnum";
import { Resource } from "@/lib/utils/enums/resourceEnum";
import { hasAccess, selectAccessRules } from "@/lib/utils/permissions/selector";
import { notFound } from "next/navigation";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const Routes = () => {
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(true);

  const accessRules = useSelector(selectAccessRules);
  const canViewRoutes = hasAccess(accessRules, Resource.routes, Action.read);
  const canCreateRoutes = hasAccess(
    accessRules,
    Resource.routes,
    Action.create,
  );

  useEffect(() => {
    const fetchRoutes = async () => {
      if (canViewRoutes) {
        try {
          const response = await getRoutes();
          setRoutes(response?.data?.items);
          console.log("Fetched routes:", response);
        } catch (err) {
          setRoutes([]);
          console.error(err);
        } finally {
          setLoading(false);
        }
      }
      return setLoading(false);
    };

    fetchRoutes();
  }, [canViewRoutes]);

  if (!canViewRoutes) {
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
      title="Routes"
      buttonTitle={canCreateRoutes ? "Add Route" : undefined}
      link={canCreateRoutes ? "/routes/add-route" : undefined}
    >
      <RoutesComponent routes={routes} />
    </HeaderWrapper>
  );
};

export default Routes;
