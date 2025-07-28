"use client";
import HeaderWrapper from "@/components/headerWrapper";
import PolicyComp from "@/components/ploicies";
import React from "react";

const PolicyPage = () => {
  return (
    <HeaderWrapper
      title={"Policies"}
      buttonTitle="Add Policies"
      link="/policies/create"
    >
      <PolicyComp />
    </HeaderWrapper>
  );
};

export default PolicyPage;
