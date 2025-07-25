"use client";

import AssignDriverToVehicle from "@/components/assignDrivers";
import HeaderWrapper from "@/components/headerWrapper";
import { Owner } from "@/interfaces/owners";
import { Vehicle } from "@/interfaces/vehicles";

const AssignDriversPage = () => {
  const drivers: Owner[] = [
    {
      id: 1,
      firstName: "John",
      lastName: "Smith",
      email: "john.smith@email.com",
      phoneNumber: "+1 (555) 123-4567",
      bankName: "Bank of America",
      createdAt: "2024-01-01",
    },
    {
      id: 2,
      firstName: "Sarah",
      lastName: "Johnson",
      email: "sarah.johnson@email.com",
      phoneNumber: "+1 (555) 987-6543",
      bankName: "Chase Bank",
      createdAt: "2024-01-02",
    },
    {
      id: 3,
      firstName: "Michael",
      lastName: "Brown",
      email: "michael.brown@email.com",
      phoneNumber: "+1 (555) 456-7890",
      bankName: "Wells Fargo",
      createdAt: "2024-01-03",
    },
  ];

  const vehicles: Vehicle[] = [
    {
      id: 1,
      chassisNumber: "JH4KA8260MC000001",
      registrationNumber: "BA 2 KHA 1234",
      createdAt: "2025-07-20T10:15:30.000Z",
    },
    {
      id: 2,
      chassisNumber: "1HGCM82633A004352",
      registrationNumber: "GA 1 PA 5678",
      createdAt: "2025-07-21T14:22:10.000Z",
    },
    {
      id: 3,
      chassisNumber: "WDBUF56X88B304123",
      registrationNumber: "LU 5 KA 9876",
      createdAt: "2025-07-22T08:47:50.000Z",
    },
    {
      id: 4,
      chassisNumber: "3FAFP31391R123456",
      registrationNumber: "KO 3 MA 4444",
      createdAt: "2025-07-23T12:00:00.000Z",
    },
  ];

  return (
    <HeaderWrapper title="Driver Assignment">
      <AssignDriverToVehicle drivers={drivers} vehicles={vehicles} />
    </HeaderWrapper>
  );
};

export default AssignDriversPage;
