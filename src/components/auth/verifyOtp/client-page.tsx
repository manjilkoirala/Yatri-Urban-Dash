"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  otpVerifySchema,
  OtpVerifySchemaType,
} from "@/lib/utils/validations/otpVerifySchema";
import { verifyPasswordResetOtp } from "@/lib/api/api";
import { toast } from "sonner";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import OtpVerifyForm from "@/components/auth/verifyOtp";

export default function OtpVerifyClientPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const role = searchParams.get("role") || "";
  const identifier = searchParams.get("identifier") || "";

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<OtpVerifySchemaType>({
    resolver: zodResolver(otpVerifySchema),
    defaultValues: {
      role: role as any,
      identifier: identifier,
      otp: "",
    },
  });

  // Set form values when component mounts or params change
  useEffect(() => {
    if (role && identifier) {
      setValue("role", role as never);
      setValue("identifier", identifier as never);
    }
  }, [role, identifier, setValue]);

  // Redirect if required params are missing
  useEffect(() => {
    if (!role || !identifier) {
      toast.error("Missing required information. Please try again.");
      router.push("/forgot-password");
    }
  }, [role, identifier, router]);

  const handleOtpVerify = async (data: OtpVerifySchemaType) => {
    try {
      const response = await verifyPasswordResetOtp(data);
      console.log("OTP verification response:", response);
      toast.success("OTP verified successfully!");

      console.log("reset token", response.data.resetToken);

      // Navigate to reset password page with verification token or identifier
      router.push(
        `/reset-password?token=${encodeURIComponent(response?.data?.token || response?.data?.resetToken || "")}&role=${encodeURIComponent(data.role)}&identifier=${encodeURIComponent(data.identifier)}`,
      );
    } catch (error: any) {
      console.error("Error verifying OTP:", error);
      const errorMessage =
        error?.response?.data?.message || "Invalid OTP. Please try again.";
      toast.error(errorMessage);
    }
  };

  //   const handleResendOtp = async () => {
  //     try {
  //       // You might want to import requestResetPasswordOtp here
  //       // const { requestResetPasswordOtp } = await import("@/lib/api/api");
  //       // await requestResetPasswordOtp({ identifier, role: role as any });
  //       toast.success("OTP resent successfully!");
  //     } catch (error) {
  //       toast.error("Failed to resend OTP. Please try again.");
  //         console.error("Error resending OTP:", error);
  //     }
  //   };

  if (!role || !identifier) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-slate-200">
        <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-md text-center">
          <h1 className="text-2xl font-bold mb-4">Loading...</h1>
          <p>Redirecting...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-200">
      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-6 text-center">Verify OTP</h1>
        <p className="text-sm text-gray-600 mb-6 text-center">
          Please enter the verification code sent to your email or phone.
        </p>
        <OtpVerifyForm
          onSubmit={handleOtpVerify}
          register={register}
          handleSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          errors={errors}
          identifier={identifier}
          role={role}
        />
        <div className="mt-4 text-center">
          <button
            onClick={() => router.push("/forgot-password")}
            className="text-sm text-gray-600 hover:text-gray-800 underline"
          >
            Back to Forgot Password
          </button>
        </div>
      </div>
    </div>
  );
}
