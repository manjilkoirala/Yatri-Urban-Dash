"use client";
import HeaderWrapper from "@/components/headerWrapper";
import RouteDetailsPage from "@/components/routes/details";
import { Spinner } from "@/components/spinLoader";
import { getRouteById } from "@/lib/api/api";
import { Action } from "@/lib/utils/enums/actionEnum";
import { Resource } from "@/lib/utils/enums/resourceEnum";
import { hasAccess, selectAccessRules } from "@/lib/utils/permissions/selector";
import { notFound, useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const RouteDetails = () => {
  const params = useParams();
  const routeId = params?.id as string;
  const [routeData, setRouteData] = useState<any>([]);
  const [loading, setLoading] = useState(true);

  const accessRules = useSelector(selectAccessRules);
  const canViewRoutes = hasAccess(accessRules, Resource.routes, Action.read);

  useEffect(() => {
    const fetchRoutes = async () => {
      if (canViewRoutes) {
        try {
          const response = await getRouteById(routeId);
          console.log("res", response);
          setRouteData(response?.data);
          setLoading(false);
        } catch (error) {
          console.log(error);
        } finally {
          setLoading(false);
        }
      }
      setLoading(false);
    };
    fetchRoutes();
  }, [routeId, canViewRoutes]);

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
    <HeaderWrapper title="Route Details">
      <RouteDetailsPage route={routeData} />
    </HeaderWrapper>
  );
};

export default RouteDetails;
