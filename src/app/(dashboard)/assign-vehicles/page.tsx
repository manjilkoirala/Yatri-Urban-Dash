"use client";

import AssignOwnersToVehicle from "@/components/assignVehicles";
import HeaderWrapper from "@/components/headerWrapper";
import { Owner } from "@/interfaces/owners";
import { Vehicle } from "@/interfaces/vehicles";

const AssignVehiclesPage = () => {
  const owners: Owner[] = [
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
      id: "1",
      make: "Toyota",
      model: "Camry",
      year: 2022,
      vin: "1HGBH41JXMN109186",
      licensePlate: "ABC-1234",
      color: "Silver",
      mileage: 15000,
    },
    {
      id: "2",
      make: "Honda",
      model: "Civic",
      year: 2023,
      vin: "2HGFC2F59NH123456",
      licensePlate: "XYZ-5678",
      color: "Blue",
      mileage: 8500,
    },
    {
      id: "3",
      make: "Ford",
      model: "F-150",
      year: 2021,
      vin: "1FTFW1ET5DFC12345",
      licensePlate: "DEF-9012",
      color: "Red",
      mileage: 25000,
    },
  ];

  return (
    <HeaderWrapper title="Assign Vehicle to Multiple Owners">
      <AssignOwnersToVehicle owners={owners} vehicles={vehicles} />
    </HeaderWrapper>
  );
};

export default AssignVehiclesPage;
