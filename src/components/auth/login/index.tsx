import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { UserRole } from "@/lib/utils/enums/userRoleEnum";
import { LoginSchemaType } from "@/lib/utils/validations/loginSchema";
import {
  FieldErrors,
  UseFormHandleSubmit,
  UseFormRegister,
} from "react-hook-form";

interface LoginFormProps {
  onSubmit: (data: LoginSchemaType) => void;
  register: UseFormRegister<LoginSchemaType>;
  handleSubmit: UseFormHandleSubmit<LoginSchemaType>;
  isSubmitting?: boolean;
  errors?: FieldErrors<LoginSchemaType>;
}

export default function LoginForm({
  onSubmit,
  register,
  handleSubmit,
  isSubmitting = false,
  errors = {},
}: LoginFormProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full max-w-md space-y-4"
    >
      {/* Identifier Field */}
      <div>
        <label htmlFor="identifier" className="block text-sm font-medium">
          Email or Phone Number
        </label>
        <input
          {...register("identifier")}
          id="identifier"
          type="text"
          placeholder="Enter your email or phone number"
          className="mt-1 block w-full border rounded px-3 py-2"
        />
        {errors.identifier && (
          <p className="text-sm text-red-500">{errors.identifier.message}</p>
        )}
      </div>

      {/* Password Field */}
      <div>
        <label htmlFor="password" className="block text-sm font-medium">
          Password
        </label>
        <div className="relative">
          <input
            {...register("password")}
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            className="mt-1 block w-full border rounded px-3 py-2 pr-10"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-600 hover:text-gray-800"
            tabIndex={-1}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {errors.password && (
          <p className="text-sm text-red-500 mt-1">{errors.password.message}</p>
        )}
      </div>

      {/* Role Select */}
      <div>
        <label htmlFor="role" className="block text-sm font-medium">
          Role
        </label>
        <select
          {...register("role")}
          id="role"
          className="mt-1 block w-full border rounded px-3 py-2"
        >
          <option value="">Select your role</option>
          {/* <option value={UserRole.passenger}>Passenger</option> */}
          <option value={UserRole.driver}>Driver</option>
          <option value={UserRole.owner}>Owner</option>
          {/* <option value={UserRole.admin}>Admin</option> */}
        </select>
        {errors.role && (
          <p className="text-sm text-red-500">{errors.role.message}</p>
        )}
      </div>

      {/* Forgot Password */}
      <div className="flex justify-end">
        <a
          href="/forgot-password"
          className="text-sm text-blue-600 hover:underline"
        >
          Forgot password?
        </a>
      </div>

      {/* Submit Button */}
      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? "Logging in..." : "Login"}
      </Button>
    </form>
  );
}
