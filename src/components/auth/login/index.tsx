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
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full max-w-md space-y-4"
    >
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

      <div>
        <label htmlFor="password" className="block text-sm font-medium">
          Password
        </label>
        <input
          {...register("password")}
          id="password"
          type="password"
          placeholder="Enter your password"
          className="mt-1 block w-full border rounded px-3 py-2"
        />
        {errors.password && (
          <p className="text-sm text-red-500">{errors.password.message}</p>
        )}
      </div>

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

      <div className="flex justify-end">
        <a
          href="/forgot-password"
          className="text-sm text-blue-600 hover:underline"
        >
          Forgot password?
        </a>
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? "Logging in..." : "Login"}
      </Button>
    </form>
  );
}
