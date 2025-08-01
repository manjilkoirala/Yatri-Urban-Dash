"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

export default function AddDriverForm({
  onSubmit,
  register,
  handleSubmit,
  errors,
  isSubmitting,
  isEditMode = false,
}: any) {
  return (
    <Card className="w-full bg-white shadow-md">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* First Name */}
          <div>
            <label className="text-sm font-medium">
              First Name<span className="text-red-500">*</span>
            </label>
            <input
              {...register("firstName")}
              type="text"
              placeholder="First Name"
              className="mt-1 w-full border rounded px-3 py-2"
            />
            {errors.firstName && (
              <p className="text-sm text-red-500">{errors.firstName.message}</p>
            )}
          </div>

          {/* Last Name */}
          <div>
            <label className="text-sm font-medium">
              Last Name<span className="text-red-500">*</span>
            </label>
            <input
              {...register("lastName")}
              type="text"
              placeholder="Last Name"
              className="mt-1 w-full border rounded px-3 py-2"
            />
            {errors.lastName && (
              <p className="text-sm text-red-500">{errors.lastName.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="text-sm font-medium">
              Email<span className="text-red-500">*</span>
            </label>
            <input
              {...register("email")}
              type="email"
              placeholder="Email"
              className="mt-1 w-full border rounded px-3 py-2"
            />
            {errors.email && (
              <p className="text-sm text-red-500">{errors.email.message}</p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label className="text-sm font-medium">
              Phone Number<span className="text-red-500">*</span>
            </label>
            <input
              {...register("phoneNumber")}
              type="tel"
              placeholder="Phone Number"
              className="mt-1 w-full border rounded px-3 py-2"
            />
            {errors.phoneNumber && (
              <p className="text-sm text-red-500">
                {errors.phoneNumber.message}
              </p>
            )}
          </div>

          {/* License Number */}
          <div className="md:col-span-2">
            <label className="text-sm font-medium">
              License Number<span className="text-red-500">*</span>
            </label>
            <input
              {...register("licenseNumber")}
              type="text"
              placeholder="License Number"
              className="mt-1 w-full border rounded px-3 py-2"
            />
            {errors.licenseNumber && (
              <p className="text-sm text-red-500">
                {errors.licenseNumber.message}
              </p>
            )}
          </div>
        </CardContent>

        <CardFooter>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting
              ? isEditMode
                ? "Updating..."
                : "Adding..."
              : isEditMode
                ? "Update Driver"
                : "Add Driver"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
