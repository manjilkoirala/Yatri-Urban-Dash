"use client";
import HeaderWrapper from "@/components/headerWrapper";
import OwnersComponent from "@/components/owners";
import { getOwners } from "@/lib/api/api";
import { useEffect, useState } from "react";

const Owners = () => {
  const [owners, setOwners] = useState([]);

  useEffect(() => {
    const fetchOwners = async () => {
      try {
        const response = await getOwners();
        setOwners(response);
      } catch (error) {
        console.error("Failed to fetch owners:", error);
      }
    };

    fetchOwners();
  }, []);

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
