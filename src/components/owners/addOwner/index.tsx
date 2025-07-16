// components/owners/AddOwnerForm.tsx
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

export default function AddOwnerForm({
  onSubmit,
  register,
  handleSubmit,
  errors,
  isSubmitting,
}: any) {
  return (
    <Card className="w-full bg-white shadow-md">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium">
                Name<span className="text-red-500">*</span>
              </label>
              <input
                {...register("name")}
                id="name"
                type="text"
                placeholder="Owner's name"
                className="mt-1 block w-full border rounded px-3 py-2"
              />
              {errors.name && (
                <p className="text-sm text-red-500">{errors.name.message}</p>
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
                placeholder="Owner's email"
                className="mt-1 block w-full border rounded px-3 py-2"
              />
              {errors.email && (
                <p className="text-sm text-red-500">{errors.email.message}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-sm font-medium">
                Phone<span className="text-red-500">*</span>
              </label>
              <input
                {...register("phone")}
                id="phone"
                type="text"
                placeholder="Phone number"
                className="mt-1 block w-full border rounded px-3 py-2"
              />
              {errors.phone && (
                <p className="text-sm text-red-500">{errors.phone.message}</p>
              )}
            </div>

            {/* Address - spans full row on small screens */}
            <div className="md:col-span-3">
              <label htmlFor="address" className="block text-sm font-medium">
                Address<span className="text-red-500">*</span>
              </label>
              <input
                {...register("address")}
                id="address"
                type="text"
                placeholder="Address"
                className="mt-1 block w-full border rounded px-3 py-2"
              />
              {errors.address && (
                <p className="text-sm text-red-500">{errors.address.message}</p>
              )}
            </div>
          </div>
        </CardContent>

        <CardFooter>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Adding..." : "Add Owner"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
