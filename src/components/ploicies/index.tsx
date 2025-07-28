import React from "react";
import { DataTable } from "../dataTable";
import { PolicyColumns, PolicyLists } from "./policyTable/policiesColumn";

const PolicyComp = () => {
  const dummyData: PolicyLists[] = [
    {
      id: "1",
      title: "Privacy Policy",
      description:
        "Our Privacy Policy outlines how we collect, use, and protect your personal information.",
    },
    {
      id: "2",
      title: "Terms of Service",
      description:
        "These terms govern the use of our services, detailing the rights and responsibilities of both users and the company.",
    },
    {
      id: "3",
      title: "Cookie Policy",
      description:
        "This policy explains how we use cookies and similar technologies to enhance user experience and analyze site usage.",
    },
    {
      id: "4",
      title: "Data Retention Policy",
      description:
        "Our Data Retention Policy specifies how long we retain user data and the procedures for deletion.",
    },
    {
      id: "5",
      title: "User Agreement",
      description:
        "This is a user agreement between the service provider and the user, setting forth the terms for account use and behavior.",
    },
  ];

  return (
    <>
      <DataTable columns={PolicyColumns} data={dummyData} />
    </>
  );
};

export default PolicyComp;
