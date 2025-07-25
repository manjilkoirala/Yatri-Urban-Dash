"use client";
import HeaderWrapper from "@/components/headerWrapper";
import OwnersComponent from "@/components/owners";
import { Spinner } from "@/components/spinLoader";
import { getOwners } from "@/lib/api/api";
import { useEffect, useState } from "react";

const Owners = () => {
  const [owners, setOwners] = useState([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchOwners = async () => {
      setLoading(true);
      try {
        const response = await getOwners();
        setOwners(response?.data?.items);
      } catch (error) {
        console.error("Failed to fetch owners:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOwners();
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
      title="Owners"
      buttonTitle="Add Owner"
      link="/owners/add-owner"
    >
      <OwnersComponent owners={owners} />
    </HeaderWrapper>
  );
};

export default Owners;
