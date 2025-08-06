import { PolicyFormValues } from "@/interfaces/policies";
import { AddDriverInput } from "../utils/validations/driverSchema";
import { ForgotPasswordSchemaType } from "../utils/validations/forgotPasswordSchema";
import { LoginSchemaType } from "../utils/validations/loginSchema";
import { OtpVerifySchemaType } from "../utils/validations/otpVerifySchema";
import { AddOwnerInput } from "../utils/validations/ownerSchema";
import { ResetPasswordApiType } from "../utils/validations/resetPasswordSchema";
import { AddRouteInput } from "../utils/validations/routeSchema";
import { AddVehicleInput } from "../utils/validations/vehicleSchema";
import apiClient from "./apiHelper";

export const createOwner = async (data: AddOwnerInput) => {
  try {
    const response = await apiClient.post("/owner", data);
    return response.data;
  } catch (error) {
    console.error("Error creating owner:", error);
    throw error; // Re-throw the error for further handling
  }
};

export const createDriver = async (data: AddDriverInput) => {
  try {
    const response = await apiClient.post("/driver", data);
    return response.data;
  } catch (error) {
    console.error("Error creating driver:", error);
    throw error; // Re-throw the error for further handling
  }
};

export const createVehicle = async (data: AddVehicleInput) => {
  try {
    const response = await apiClient.post("/vehicle", data);
    return response.data;
  } catch (error) {
    throw error; // Re-throw the error for further handling
  }
};

export const requestResetPasswordOtp = async (
  data: ForgotPasswordSchemaType,
) => {
  try {
    const response = await apiClient.post(
      "/auth/request-reset-password-otp",
      data,
    );
    return response.data;
  } catch (error) {
    console.error("Error requesting reset password OTP:", error);
    throw error; // Re-throw the error for further handling
  }
};

export const verifyPasswordResetOtp = async (data: OtpVerifySchemaType) => {
  try {
    const response = await apiClient.post(
      "/auth/verify-password-reset-otp",
      data,
    );
    return response.data;
  } catch (error) {
    console.error("Error verifying password reset OTP:", error);
    throw error; // Re-throw the error for further handling
  }
};

export const resetPassword = async (data: ResetPasswordApiType) => {
  try {
    const response = await apiClient.post("/auth/reset-password", data);
    return response.data;
  } catch (error) {
    console.error("Error resetting password:", error);
    throw error; // Re-throw the error for further handling
  }
};

export const login = async (data: LoginSchemaType) => {
  console.log("bse url", process.env.NEXT_PUBLIC_DESTINATION_URL);
  try {
    const response = await apiClient.post("/auth/login", data);
    return response.data;
  } catch (error) {
    console.error("Error logging in:", error);
    throw error; // Re-throw the error for further handling
  }
};

export const getOwners = async (
  params: Record<string, string | number | undefined> = {},
) => {
  try {
    const response = await apiClient.get("/owner", params);
    return response.data;
  } catch (error) {
    console.error("Error fetching owners:", error);
    throw error; // Re-throw the error for further handling
  }
};

export const getDrivers = async (
  params: Record<string, string | number | undefined> = {},
) => {
  try {
    const response = await apiClient.get("/driver", params);
    return response.data;
  } catch (error) {
    console.error("Error fetching drivers:", error);
    throw error; // Re-throw the error for further handling
  }
};

export const getVehicles = async (
  params: Record<string, string | number | undefined> = {},
) => {
  console.log("Fetching vehicles with params:", params);
  try {
    const response = await apiClient.get("/vehicle", params);

    return response.data;
  } catch (error) {
    console.error("Error fetching vehicles:", error);
    throw error; // Re-throw the error for further handling
  }
};

export const createRoute = async (data: AddRouteInput) => {
  try {
    const response = await apiClient.post("/route", data);
    return response.data;
  } catch (error) {
    console.error("Error creating route:", error);
    throw error;
  }
};

export const getRoutes = async (
  params: Record<string, string | number | undefined> = {},
) => {
  try {
    const response = await apiClient.get("/route", params);
    return response.data;
  } catch (error) {
    console.error("Error fetching routes:", error);
    throw error; // Re-throw the error for further handling
  }
};

// assign vehicle to owner (http://localhost:3000/vehicle/assign-owner)
export const assignVehicles = async (data: {
  vehicleId: number;
  ownerId: number;
}) => {
  try {
    const response = await apiClient.patch("/vehicle/assign-owner", data);
    return response.data;
  } catch (error) {
    console.error("Error creating driver:", error);
    throw error; // Re-throw the error for further handling
  }
};

// assign vehicle to driver (http://localhost:3000/vehicle/assign-owner)
export const assignDrivers = async (data: {
  vehicleId: number;
  driverId: number;
}) => {
  try {
    const response = await apiClient.patch("/vehicle/assign-driver", data);
    return response.data;
  } catch (error) {
    console.error("Error creating driver:", error);
    throw error; // Re-throw the error for further handling
  }
};

// get owner by id
export const getOwnerById = async (ownerId: string) => {
  try {
    const response = await apiClient.get(`/owner/${ownerId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching owners:", error);
    throw error; // Re-throw the error for further handling
  }
};

// get driver by id
export const getDriverById = async (driverId: string) => {
  try {
    const response = await apiClient.get(`/driver/${driverId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching owners:", error);
    throw error; // Re-throw the error for further handling
  }
};

// get driver by id
export const getRouteById = async (routeId: string) => {
  try {
    const response = await apiClient.get(`/route/${routeId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching owners:", error);
    throw error; // Re-throw the error for further handling
  }
};

// /access-rules/resources/actions
export const getResourcesActions = async () => {
  try {
    const response = await apiClient.get(`/access-rules/resources/actions`);
    return response.data;
  } catch (error) {
    console.error("Error fetching owners:", error);
    throw error; // Re-throw the error for further handling
  }
};

// create new policy /access-policy
export const createPolicy = async (data: PolicyFormValues) => {
  try {
    const response = await apiClient.post("/access-policy", data);
    return response.data;
  } catch (error) {
    console.error("Error creating driver:", error);
    throw error; // Re-throw the error for further handling
  }
};

// attach permissions to policy  /access-rules/1234
export const attachPolicyRules = async (data: any) => {
  try {
    const response = await apiClient.post(`/access-rules`, data);
    return response.data;
  } catch (error) {
    console.error("Error creating driver:", error);
    throw error; // Re-throw the error for further handling
  }
};

export const assignRoutes = async (data: {
  vehicleId: number;
  routeId: number;
}) => {
  try {
    const response = await apiClient.patch("/vehicle/assign-route", data);
    return response.data;
  } catch (error) {
    console.error("Error assigning route:", error);
    throw error; // Re-throw the error for further handling
  }
};

//get vehicle by id
export const getVehicleById = async (vehicleId: string) => {
  try {
    const response = await apiClient.get(`/vehicle/${vehicleId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching vehicle:", error);
    throw error; // Re-throw the error for further handling
  }
};

// get all policies
export const getPolicies = async (
  params: Record<string, string | number | undefined> = {},
) => {
  try {
    const response = await apiClient.get("/access-policy", params);
    return response.data;
  } catch (error) {
    console.error("Error fetching drivers:", error);
    throw error; // Re-throw the error for further handling
  }
};

// get acces policy by id access-policy/1
export const getAccessPolicyById = async (policyId: string) => {
  try {
    const response = await apiClient.get(`/access-policy/${policyId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching vehicle:", error);
    throw error; // Re-throw the error for further handling
  }
};

//get policy by id
export const getPolicyById = async (policyId: string) => {
  try {
    const response = await apiClient.get(`/access-policy/rules/${policyId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching vehicle:", error);
    throw error; // Re-throw the error for further handling
  }
};

// update policy. access-policy/122
export const updatePolicy = async (
  policyId: string,
  data: PolicyFormValues,
) => {
  try {
    const response = await apiClient.patch(`access-policy/${policyId}`, data);
    return response.data;
  } catch (error) {
    console.error("Error assigning route:", error);
    throw error; // Re-throw the error for further handling
  }
};

// patch rules to policy. access-rules/234
export const patchPolicyRules = async (policyId: string, data: any) => {
  try {
    const response = await apiClient.patch(`access-rules/${policyId}`, data);
    return response.data;
  } catch (error) {
    console.error("Error assigning route:", error);
    throw error; // Re-throw the error for further handling
  }
};

// get user details
export const getUserDetails = async () => {
  try {
    const response = await apiClient.get("/auth/me");
    console.log("User Details:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching user details:", error);
    throw error; // Re-throw the error for further handling
  }
};

//update user details
export const updateUserDetails = async ({ data, role }: any) => {
  try {
    const response = await apiClient.patch(`/${role}/self-update`, data);
    return response.data;
  } catch (error) {
    console.error("Error updating user details:", error);
    throw error; // Re-throw the error for further handling
  }
};

//update route
export const updateRoute = async (routeId: string, data: AddRouteInput) => {
  try {
    const response = await apiClient.patch(`/route/${routeId}`, data);
    return response.data;
  } catch (error) {
    console.error("Error updating route:", error);
    throw error; // Re-throw the error for further handling
  }
};

//update driver
export const updateDriver = async (driverId: string, data: AddDriverInput) => {
  try {
    const response = await apiClient.patch(`/driver/${driverId}`, data);
    return response.data;
  } catch (error) {
    console.error("Error updating driver:", error);
    throw error; // Re-throw the error for further handling
  }
};

//update owner
export const updateOwner = async (ownerId: string, data: AddOwnerInput) => {
  try {
    const response = await apiClient.patch(`/owner/${ownerId}`, data);
    return response.data;
  } catch (error) {
    console.error("Error updating owner:", error);
    throw error; // Re-throw the error for further handling
  }
};

//update vehicle
export const updateVehicle = async (
  vehicleId: string,
  data: AddVehicleInput,
) => {
  try {
    const response = await apiClient.patch(`/vehicle/${vehicleId}`, data);
    return response.data;
  } catch (error) {
    console.error("Error updating vehicle:", error);
    throw error; // Re-throw the error for further handling
  }
};

//get trips by params
export const getVehicleTrips = async (
  params: Record<string, string | number | undefined> = {},
) => {
  try {
    const response = await apiClient.get(`/trips`, params);
    return response.data;
  } catch (error) {
    console.error("Error fetching vehicle trips:", error);
    throw error; // Re-throw the error for further handling
  }
};
