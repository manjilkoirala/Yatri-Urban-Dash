"use client";
import HeaderWrapper from "@/components/headerWrapper";
import RoutesComponent from "@/components/routes";
import { getRoutes } from "@/lib/api/api";
import { useEffect, useState } from "react";

const Routes = () => {
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRoutes = async () => {
      try {
        const response = await getRoutes();
        setRoutes(response);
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
  return (
    <HeaderWrapper
      title="Routes"
      buttonTitle="Add Route"
      link="/routes/add-route"
    >
      {loading ? (
        <div className="text-center text-gray-500">Loading routes...</div>
      ) : (
        <RoutesComponent routes={routes} />
      )}
    </HeaderWrapper>
  );
};

export default Routes;
