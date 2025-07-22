"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  resetPasswordSchema,
  ResetPasswordSchemaType,
} from "@/lib/utils/validations/resetPasswordSchema";

import { toast } from "sonner";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import ResetPasswordForm from "@/components/auth/reset-password";
import { resetPassword } from "@/lib/api/api";

export default function ResetPasswordClientPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const token = searchParams.get("token") || "";
  const role = searchParams.get("role") || "";
  const identifier = searchParams.get("identifier") || "";

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordSchemaType>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      resetToken: token,
      role: role as any,
      identifier: identifier,
      newPassword: "",
      confirmPassword: "",
    },
  });

  // Set form values when component mounts or params change
  useEffect(() => {
    if (token && role && identifier) {
      setValue("resetToken", token as never);
      setValue("role", role as never);
      setValue("identifier", identifier as never);
    }
  }, [token, role, identifier, setValue]);

  // Redirect if required params are missing
  useEffect(() => {
    if (!token || !role || !identifier) {
      toast.error("Invalid reset link. Please try again.");
      router.push("/forgot-password");
    }
  }, [token, role, identifier, router]);

  const handleResetPassword = async (data: ResetPasswordSchemaType) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars, no-unused-vars
    const { confirmPassword, ...apiData } = data;
    try {
      const response = await resetPassword(apiData);
      console.log("Reset password response:", response);
      toast.success(
        "Password reset successfully! You can now login with your new password.",
      );

      // Navigate to login page
      router.push("/login");
    } catch (error: any) {
      console.error("Error resetting password:", error);
      const errorMessage =
        error?.response?.data?.message ||
        "Failed to reset password. Please try again.";
      toast.error(errorMessage);
    }
  };

  if (!token || !role || !identifier) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-slate-200">
        <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-md text-center">
          <h1 className="text-2xl font-bold mb-4">Invalid Link</h1>
          <p className="text-gray-600 mb-4">
            This reset link is invalid or has expired.
          </p>
          <button
            onClick={() => router.push("/forgot-password")}
            className="text-blue-600 hover:text-blue-800 underline"
          >
            Request a new reset link
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-200">
      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-6 text-center">Reset Password</h1>
        <p className="text-sm text-gray-600 mb-6 text-center">
          Please enter your new password below.
        </p>
        <ResetPasswordForm
          onSubmit={handleResetPassword}
          register={register}
          handleSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          errors={errors}
          token={token}
          identifier={identifier}
          role={role}
        />
        <div className="mt-4 text-center">
          <button
            onClick={() => router.push("/login")}
            className="text-sm text-gray-600 hover:text-gray-800 underline"
          >
            Back to Login
          </button>
        </div>
      </div>
    </div>
  );
}
