"use client";
import LoginForm from "@/components/auth/login";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  loginSchema,
  LoginSchemaType,
} from "@/lib/utils/validations/loginSchema";
import { login } from "@/lib/api/api";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { useDispatch } from "react-redux";
import { AllowDenyPolicy } from "@/interfaces/policies";
import { Action } from "@/lib/utils/enums/actionEnum";
import { setAccessRules } from "@/lib/slices/permissionSlice";
import { PolicyEffect } from "@/lib/utils/enums/policyEffect";

export default function LoginPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginSchemaType>({
    resolver: zodResolver(loginSchema),
  });

  // fetch all rules, resources and store in redux
  const dispatch = useDispatch();

  const sampleRules: AllowDenyPolicy = {
    allow: {
      "*": {
        actions: {
          [Action.all]: {},
        },
        effect: PolicyEffect.Allow,
      },
      routes: {
        actions: {
          [Action.read]: {},
          [Action.create]: {},
        },
      },
    },
    deny: {
      owner: {
        actions: {
          [Action.read]: {},
          [Action.create]: {},
        },
        effect: PolicyEffect.Deny,
      },
      // accessManagement: {
      //   actions: {
      //     // [Action.read]: {},
      //     // [Action.update]: {},
      //   },
      //   effect: PolicyEffect.Deny,
      // },
    },
  };

  console.log("sample rules", sampleRules);

  const handleLogin = async (data: LoginSchemaType) => {
    try {
      const response = await login(data);

      const accessRules = response?.data?.accessRules?.items;
      console.log("Login response:", response.data);

      // Store the token if it exists in the response
      if (response?.data?.accessToken) {
        Cookies.set("token", response?.data?.accessToken, {
          expires: 7, // Set cookie to expire in 7 days
        });

        // save in cookie
        Cookies.set("accessRules", JSON.stringify(accessRules), {
          expires: 7, // cookie expiry in days
          secure: true, // use HTTPS
          sameSite: "strict",
        });
      }

      toast.success("Login successful!");

      dispatch(setAccessRules(response?.data?.accessRules?.items));

      // Redirect to dashboard or home page
      router.push("/vehicles");
    } catch (error: any) {
      console.error("Login error:", error);
      const errorMessage =
        error?.response?.data?.message || "Login failed. Please try again.";
      toast.error(errorMessage);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-200">
      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-6 text-center">Login</h1>
        <LoginForm
          onSubmit={handleLogin}
          register={register}
          handleSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          errors={errors}
        />
      </div>
    </div>
  );
}
