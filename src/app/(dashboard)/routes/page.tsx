"use client";
import HeaderWrapper from "@/components/headerWrapper";
import RoutesComponent from "@/components/routes";
import { Spinner } from "@/components/spinLoader";
import { getRoutes } from "@/lib/api/api";
import { useEffect, useState } from "react";

const Routes = () => {
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRoutes = async () => {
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
    };

    fetchRoutes();
  }, []);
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
      buttonTitle="Add Route"
      link="/routes/add-route"
    >
      <RoutesComponent routes={routes} />
    </HeaderWrapper>
  );
};

export default Routes;
