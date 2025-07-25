"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { profileSchema } from "@/lib/utils/validations/profileSchema";
import ProfileComp from "@/components/profile";
import HeaderWrapper from "@/components/headerWrapper";

const ProfilePage = () => {
  type ProfileInput = z.infer<typeof profileSchema>;

  const {
    register,
    formState: { errors },
  } = useForm<ProfileInput>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: "Manjil Koirala",
      email: "manjil@example.com",
      phone_number: "9800000000",
      current_password: "",
      password: "",
    },
  });

  return (
    <HeaderWrapper title="Profile">
      <ProfileComp register={register} errors={errors} />
    </HeaderWrapper>
  );
};

export default ProfilePage;
