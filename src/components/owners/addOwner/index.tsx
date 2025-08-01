// components/owners/AddOwnerForm.tsx
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

export default function AddOwnerForm({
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
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* First Name */}
            <div>
              <label htmlFor="firstName" className="block text-sm font-medium">
                First Name<span className="text-red-500">*</span>
              </label>
              <input
                {...register("firstName")}
                id="firstName"
                type="text"
                placeholder="First name"
                className="mt-1 block w-full border rounded px-3 py-2"
              />
              {errors.firstName && (
                <p className="text-sm text-red-500">
                  {errors.firstName.message}
                </p>
              )}
            </div>

            {/* Last Name */}
            <div>
              <label htmlFor="lastName" className="block text-sm font-medium">
                Last Name<span className="text-red-500">*</span>
              </label>
              <input
                {...register("lastName")}
                id="lastName"
                type="text"
                placeholder="Last name"
                className="mt-1 block w-full border rounded px-3 py-2"
              />
              {errors.lastName && (
                <p className="text-sm text-red-500">
                  {errors.lastName.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium">
                Email<span className="text-red-500">*</span>
              </label>
              <input
                {...register("email")}
                id="email"
                type="email"
                placeholder="Email address"
                className="mt-1 block w-full border rounded px-3 py-2"
              />
              {errors.email && (
                <p className="text-sm text-red-500">{errors.email.message}</p>
              )}
            </div>

            {/* Phone Number */}
            <div>
              <label
                htmlFor="phoneNumber"
                className="block text-sm font-medium"
              >
                Phone Number<span className="text-red-500">*</span>
              </label>
              <input
                {...register("phoneNumber")}
                id="phoneNumber"
                type="tel"
                placeholder="Phone number"
                className="mt-1 block w-full border rounded px-3 py-2"
              />
              {errors.phoneNumber && (
                <p className="text-sm text-red-500">
                  {errors.phoneNumber.message}
                </p>
              )}
            </div>

            {/* Bank Name */}
            <div>
              <label htmlFor="bankName" className="block text-sm font-medium">
                Bank Name<span className="text-red-500">*</span>
              </label>
              <input
                {...register("bankName")}
                id="bankName"
                type="text"
                placeholder="Bank name"
                className="mt-1 block w-full border rounded px-3 py-2"
              />
              {errors.bankName && (
                <p className="text-sm text-red-500">
                  {errors.bankName.message}
                </p>
              )}
            </div>

            {/* Account Number */}
            <div>
              <label
                htmlFor="bankAccountNumber"
                className="block text-sm font-medium"
              >
                Account Number<span className="text-red-500">*</span>
              </label>
              <input
                {...register("bankAccountNumber")}
                id="bankAccountNumber"
                type="text"
                placeholder="Account number"
                className="mt-1 block w-full border rounded px-3 py-2"
              />
              {errors.bankAccountNumber && (
                <p className="text-sm text-red-500">
                  {errors.bankAccountNumber.message}
                </p>
              )}
            </div>
          </div>
        </CardContent>

        <CardFooter>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting
              ? isEditMode
                ? "Updating..."
                : "Adding..."
              : isEditMode
                ? "Update Owner"
                : "Add Owner"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
