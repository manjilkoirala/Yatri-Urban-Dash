"use client";

import HeaderWrapper from "@/components/headerWrapper";
import { Spinner } from "@/components/spinLoader";
import VehicleDetailsComponent from "@/components/vehicles/details";
import { getVehicleById } from "@/lib/api/api";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import VehicleTripsComponent from "@/components/vehicles/details/vehicleTripsComponent";

const VehicleDetails = () => {
  const params = useParams();
  const vehicleId = params?.id as string;

  const [vehicleData, setVehicleData] = useState<any | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!vehicleId) return;

    const fetchVehicleDetails = async () => {
      setLoading(true);
      try {
        const response = await getVehicleById(vehicleId);
        console.log("res", response);
        setVehicleData(response?.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchVehicleDetails();
  }, [vehicleId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center mt-4">
        <Spinner size="medium" className="text-gray-500" />
      </div>
    );
  }

  if (!vehicleData || vehicleData?.id?.toString() !== vehicleId) {
    return (
      <div className="text-xl font-medium text-gray-500 flex justify-center items-center mt-6">
        No vehicle found with this Id.
      </div>
    );
  }

  return (
    <HeaderWrapper title="Vehicle Details">
      <Tabs defaultValue="details" className="w-full mt-6">
        <TabsList
          className="flex flex-wrap w-full bg-[#F9F9FB] border-[0.6px] border-[#D5D5D5]"
          style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}
        >
          <TabsTrigger
            value="details"
            className="flex-1 py-6 text-base font-medium text-gray-800 data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary border-r-[0.6px] border-[#D5D5D5]"
          >
            Details
          </TabsTrigger>
          <TabsTrigger
            value="trips"
            className="flex-1 py-6 text-base font-medium text-gray-800 data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary"
          >
            Trips
          </TabsTrigger>
        </TabsList>

        <TabsContent value="details">
          <div className="pt-4">
            <VehicleDetailsComponent vehicle={vehicleData} />
          </div>
        </TabsContent>

        <TabsContent value="trips">
          <div className="pt-4 text-gray-600">
            <VehicleTripsComponent param={vehicleId} paramName="vehicleId" />
          </div>
        </TabsContent>
      </Tabs>
    </HeaderWrapper>
  );
};

export default VehicleDetails;
