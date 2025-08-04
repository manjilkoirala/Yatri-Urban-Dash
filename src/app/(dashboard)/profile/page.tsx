/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable no-unused-vars */
// page.tsx
"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ownerSchema,
  driverSchema,
  commonSchema,
} from "@/lib/utils/validations/profileSchema";
import ProfileComp from "@/components/profile";
import HeaderWrapper from "@/components/headerWrapper";
import { getUserDetails, updateUserDetails } from "@/lib/api/api";
import { toast } from "sonner";
import Cookies from "js-cookie";

const ProfilePage = () => {
  const [role, setRole] = React.useState<string>("");
  const accessRulesCookie = Cookies.get("accessRules");

  // Safely parse the cookie value or default to an empty object
  const storedAccessRules = accessRulesCookie
    ? JSON.parse(accessRulesCookie)
    : {};

  console.log("stored access rules", storedAccessRules);

  const form = useForm({
    resolver: zodResolver(
      role === "owner"
        ? ownerSchema
        : role === "driver"
          ? driverSchema
          : commonSchema,
    ),
    defaultValues: {},
  });

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const res = await getUserDetails();
        const data = res.data;

        setRole(data.role);

        form.reset({
          firstName: data.firstName || "",
          lastName: data.lastName || "",
          email: data.email || "",
          phoneNumber: data.phoneNumber || "",
          bankName: data.bankName || "",
          bankAccountNumber: data.bankAccountNumber || "",
          licenseNumber: data.licenseNumber || "",
        } as any);
      } catch (error) {
        console.log(error);
      }
    };
    fetchUserDetails();
  }, [form]);

  const onSubmit = async (data: any) => {
    try {
      const { email, phoneNumber, ...payload } = data;
      await updateUserDetails({ data: payload, role });
      toast.success("Profile updated successfully!");
    } catch (error: any) {
      console.error(error);
      const errorMessage =
        error?.response?.data?.message || "Failed to update profile.";
      toast.error(errorMessage);
    }
  };

  return (
    <HeaderWrapper title="Profile">
      <ProfileComp
        form={form}
        role={role}
        onSubmit={form.handleSubmit(onSubmit)}
      />
    </HeaderWrapper>
  );
};

export default ProfilePage;
