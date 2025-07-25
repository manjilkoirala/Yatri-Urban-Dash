"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  forgotPasswordSchema,
  ForgotPasswordSchemaType,
} from "@/lib/utils/validations/forgotPasswordSchema";
import ForgotPasswordForm from "@/components/auth/forgotPassword";
import { requestResetPasswordOtp } from "@/lib/api/api";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordSchemaType>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const handleForgotPassword = async (data: ForgotPasswordSchemaType) => {
    try {
      const response = await requestResetPasswordOtp(data);
      console.log("Reset password OTP response:", response);
      toast.success(
        "Reset code sent successfully! Please check your email/phone.",
      );
      router.push(
        `/verify-otp?role=${encodeURIComponent(data.role)}&identifier=${encodeURIComponent(data.identifier)}`,
      );
    } catch (error: any) {
      console.error("Error requesting reset password OTP:", error);
      const errorMessage =
        error?.response?.data?.message ||
        "Failed to send reset code. Please try again.";
      toast.error(errorMessage);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-200">
      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-6 text-center">Reset Password</h1>
        <p className="text-sm text-gray-600 mb-6 text-center">
          Enter your email or phone number and select your role to receive a
          reset code.
        </p>
        <ForgotPasswordForm
          onSubmit={handleForgotPassword}
          register={register}
          handleSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          errors={errors}
        />
      </div>
    </div>
  );
}
