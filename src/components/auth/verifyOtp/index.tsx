"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { OtpVerifySchemaType } from "@/lib/utils/validations/otpVerifySchema";
import {
  FieldErrors,
  UseFormHandleSubmit,
  UseFormRegister,
} from "react-hook-form";

interface OtpVerifyFormProps {
  onSubmit: (data: OtpVerifySchemaType) => void;
  register: UseFormRegister<OtpVerifySchemaType>;
  handleSubmit: UseFormHandleSubmit<OtpVerifySchemaType>;
  isSubmitting?: boolean;
  errors?: FieldErrors<OtpVerifySchemaType>;
  identifier: string;
  role: string;
}

export default function OtpVerifyForm({
  onSubmit,
  register,
  handleSubmit,
  isSubmitting = false,
  errors = {},
  identifier,
  role,
}: OtpVerifyFormProps) {
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Hidden fields for identifier and role */}
      <input type="hidden" {...register("identifier")} value={identifier} />
      <input type="hidden" {...register("role")} value={role} />

      <div className="space-y-2">
        <Label htmlFor="otp">Enter OTP</Label>
        <Input
          id="otp"
          type="text"
          placeholder="Enter 4-6 digit OTP"
          maxLength={6}
          {...register("otp")}
          className={errors.otp ? "border-red-500" : ""}
        />
        {errors.otp && (
          <p className="text-sm text-red-500">{errors.otp.message}</p>
        )}
      </div>

      <div className="text-sm text-gray-600 text-center">
        <p>We&apos;ve sent a verification code to:</p>
        <p className="font-medium">{identifier}</p>
        <p className="mt-2">
          Role: <span className="font-medium capitalize">{role}</span>
        </p>
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? "Verifying..." : "Verify OTP"}
      </Button>

      <div className="text-center">
        <button
          type="button"
          className="text-sm text-blue-600 hover:text-blue-800 underline"
          disabled={isSubmitting}
        >
          Resend OTP
        </button>
      </div>
    </form>
  );
}
