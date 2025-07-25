"use client";

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ProfileCompProps {
  register: any;
  errors: any;
}

const ProfileComp = ({ register, errors }: ProfileCompProps) => {
  return (
    <Card className="w-full bg-white shadow-md">
      <form className="flex flex-col gap-4">
        <CardContent>
          {/* Header */}
          <div className="mb-6 space-y-1">
            <h2 className="text-lg font-semibold">Profile</h2>
            <span className="text-xs w-fit px-3 py-1 rounded-md bg-yellow-100 text-yellow-700">
              Admin
            </span>
          </div>

          {/* Profile Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium">
                Full Name
              </label>
              <input
                {...register("name")}
                id="name"
                type="text"
                disabled
                className="mt-1 block w-full border rounded px-3 py-2 bg-gray-100"
              />
              {errors.name && (
                <p className="text-sm text-red-500">{errors.name.message}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium">
                Email
              </label>
              <input
                {...register("email")}
                id="email"
                type="email"
                disabled
                className="mt-1 block w-full border rounded px-3 py-2 bg-gray-100"
              />
              {errors.email && (
                <p className="text-sm text-red-500">{errors.email.message}</p>
              )}
            </div>

            {/* Phone Number */}
            <div>
              <label
                htmlFor="phone_number"
                className="block text-sm font-medium"
              >
                Phone Number
              </label>
              <input
                {...register("phone_number")}
                id="phone_number"
                type="text"
                disabled
                className="mt-1 block w-full border rounded px-3 py-2 bg-gray-100"
              />
              {errors.phone_number && (
                <p className="text-sm text-red-500">
                  {errors.phone_number.message}
                </p>
              )}
            </div>
          </div>
        </CardContent>

        <CardFooter>
          <Button disabled>Save</Button>
        </CardFooter>

        <CardContent className="pt-0 border-t">
          <h2 className="text-lg font-semibold mb-4">Change Password</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Current Password */}
            <div>
              <label
                htmlFor="current_password"
                className="block text-sm font-medium"
              >
                Current Password
              </label>
              <input
                {...register("current_password")}
                id="current_password"
                type="password"
                disabled
                className="mt-1 block w-full border rounded px-3 py-2 bg-gray-100"
              />
              {errors.current_password && (
                <p className="text-sm text-red-500">
                  {errors.current_password.message}
                </p>
              )}
            </div>

            {/* New Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium">
                New Password
              </label>
              <input
                {...register("password")}
                id="password"
                type="password"
                disabled
                className="mt-1 block w-full border rounded px-3 py-2 bg-gray-100"
              />
              {errors.password && (
                <p className="text-sm text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>
          </div>
        </CardContent>

        <CardFooter>
          <Button disabled>Save</Button>
        </CardFooter>
      </form>
    </Card>
  );
};

export default ProfileComp;
