import React from "react";
import { DataTable } from "../dataTable";
import { columns, VehicleList } from "./table/vehicleColumn";

export const vehicleData: VehicleList[] = [
  {
    id: "veh001",
    model: "Toyota Corolla",
    chassis_number: "CHS1234567890",
    engine_number: "ENG9876543210",
    license_plate: "ABC-1234",
    purchase_date: "2024-03-15",
    is_internal: true,
    manufacturing_date: "2023-10-05",
    is_enabled: true,
    vehicle_type: "Sedan",
    color: "White",
    fuel_type: "Petrol",
  },
  {
    id: "veh002",
    model: "Ford Ranger",
    chassis_number: "CHS0987654321",
    engine_number: "ENG1122334455",
    license_plate: "XYZ-5678",
    purchase_date: null,
    is_internal: false,
    manufacturing_date: "2022-07-12",
    is_enabled: false,
    vehicle_type: "Truck",
    color: "Black",
    fuel_type: "Diesel",
  },
  {
    id: "veh003",
    model: "Honda Civic",
    chassis_number: "CHS1122334455",
    engine_number: "ENG5566778899",
    license_plate: "LMN-9012",
    purchase_date: "2023-01-10",
    is_internal: true,
    manufacturing_date: "2022-03-28",
    is_enabled: true,
    vehicle_type: "Sedan",
    color: "Red",
    fuel_type: "Hybrid",
  },
  {
    id: "veh004",
    model: "Tesla Model Y",
    chassis_number: "CHS9988776655",
    engine_number: "ENG4433221100",
    license_plate: "TES-0011",
    purchase_date: null,
    is_internal: false,
    manufacturing_date: "2024-05-19",
    is_enabled: true,
    vehicle_type: "SUV",
    color: "Blue",
    fuel_type: "Electric",
  },
  {
    id: "veh005",
    model: "Nissan Patrol",
    chassis_number: "CHS5566778899",
    engine_number: "ENG0011223344",
    license_plate: "NPX-4321",
    purchase_date: "2022-11-30",
    is_internal: true,
    manufacturing_date: "2021-09-10",
    is_enabled: false,
    vehicle_type: "SUV",
    color: "Silver",
    fuel_type: "Diesel",
  },
];

const VehiclesComponent = () => {
  return (
    <div>
      <DataTable columns={columns} data={vehicleData} />
    </div>
  );
};

export default VehiclesComponent;
