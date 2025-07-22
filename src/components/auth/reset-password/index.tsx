"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ResetPasswordSchemaType } from "@/lib/utils/validations/resetPasswordSchema";
import {
  FieldErrors,
  UseFormHandleSubmit,
  UseFormRegister,
} from "react-hook-form";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

interface ResetPasswordFormProps {
  onSubmit: (data: ResetPasswordSchemaType) => void;
  register: UseFormRegister<ResetPasswordSchemaType>;
  handleSubmit: UseFormHandleSubmit<ResetPasswordSchemaType>;
  isSubmitting?: boolean;
  errors?: FieldErrors<ResetPasswordSchemaType>;
  token: string;
  identifier: string;
  role: string;
}

export default function ResetPasswordForm({
  onSubmit,
  register,
  handleSubmit,
  isSubmitting = false,
  errors = {},
  token,
  identifier,
  role,
}: ResetPasswordFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Hidden fields for token, identifier and role */}
      <input type="hidden" {...register("resetToken")} value={token} />
      <input type="hidden" {...register("identifier")} value={identifier} />
      <input type="hidden" {...register("role")} value={role} />

      <div className="text-sm text-gray-600 text-center mb-6">
        <p>Reset password for:</p>
        <p className="font-medium">{identifier}</p>
        <p className="mt-1">
          Role: <span className="font-medium capitalize">{role}</span>
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">New Password</Label>
        <div className="relative">
          <Input
            id="newPassword"
            type={showPassword ? "text" : "password"}
            placeholder="Enter new password"
            {...register("newPassword")}
            className={errors.newPassword ? "border-red-500 pr-10" : "pr-10"}
          />
          <button
            type="button"
            className="absolute inset-y-0 right-0 pr-3 flex items-center"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4 text-gray-400" />
            ) : (
              <Eye className="h-4 w-4 text-gray-400" />
            )}
          </button>
        </div>
        {errors.newPassword && (
          <p className="text-sm text-red-500">{errors.newPassword.message}</p>
        )}
        <div className="text-xs text-gray-500 mt-1">
          Password must contain at least 8 characters with uppercase, lowercase,
          number & symbol
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="confirmPassword">Confirm Password</Label>
        <div className="relative">
          <Input
            id="confirmPassword"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm new password"
            {...register("confirmPassword")}
            className={
              errors.confirmPassword ? "border-red-500 pr-10" : "pr-10"
            }
          />
          <button
            type="button"
            className="absolute inset-y-0 right-0 pr-3 flex items-center"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          >
            {showConfirmPassword ? (
              <EyeOff className="h-4 w-4 text-gray-400" />
            ) : (
              <Eye className="h-4 w-4 text-gray-400" />
            )}
          </button>
        </div>
        {errors.confirmPassword && (
          <p className="text-sm text-red-500">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? "Resetting Password..." : "Reset Password"}
      </Button>
    </form>
  );
}
