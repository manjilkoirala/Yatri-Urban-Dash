import HeaderWrapper from "@/components/headerWrapper";
import RouteDetailsPage from "@/components/routes/details";
import React from "react";

const RouteDetails = () => {
  return (
    <HeaderWrapper title="Route Details">
      <RouteDetailsPage params={{ id: "1" }} />
    </HeaderWrapper>
  );
};

export default RouteDetails;
