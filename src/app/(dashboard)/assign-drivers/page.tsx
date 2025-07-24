"use client";

import { AssignmentCard } from "@/components/assignVehicles";
import HeaderWrapper from "@/components/headerWrapper";
import { AssignmentStatus } from "@/components/ui/assignment-status";
import { OwnerInfo } from "@/components/ui/owner-info";
import { VehicleInfo } from "@/components/ui/vehicle-info";
import { Owner } from "@/interfaces/owners";
import { Vehicle } from "@/interfaces/vehicles";
import React from "react";

const AssignDriversPage = () => {
  const drivers: Owner[] = [
    {
      id: "1",
      name: "John Smith",
      email: "john.smith@email.com",
      phone: "+1 (555) 123-4567",
      address: "123 Main St, New York, NY 10001",
      licenseNumber: "DL123456789",
    },
    {
      id: "2",
      name: "Sarah Johnson",
      email: "sarah.johnson@email.com",
      phone: "+1 (555) 987-6543",
      address: "456 Oak Ave, Los Angeles, CA 90210",
      licenseNumber: "DL987654321",
    },
    {
      id: "3",
      name: "Michael Brown",
      email: "michael.brown@email.com",
      phone: "+1 (555) 456-7890",
      address: "789 Pine Rd, Chicago, IL 60601",
      licenseNumber: "DL456789123",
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
    <HeaderWrapper title="Assign Drivers">
      <AssignmentCard
        title="Assign Driver to Vehicle"
        primaryLabel="Driver"
        secondaryLabel="Vehicle"
        primaryOptions={drivers}
        secondaryOptions={vehicles}
        getPrimaryDisplay={(driver) => driver.name}
        getSecondaryDisplay={(vehicle) =>
          `${vehicle.year} ${vehicle.make} ${vehicle.model} (${vehicle.licensePlate})`
        }
        primaryInfoComponent={(driver) => (
          <OwnerInfo owner={driver} title="Driver" />
        )}
        secondaryInfoComponent={(vehicle) => <VehicleInfo vehicle={vehicle} />}
        AssignmentStatusComponent={({ selectedPrimary, selectedSecondary }) => (
          <AssignmentStatus
            selectedAssignee={selectedPrimary}
            selectedVehicle={selectedSecondary}
            assigneeLabel="Driver"
          />
        )}
      />
    </HeaderWrapper>
  );
};

export default AssignDriversPage;
