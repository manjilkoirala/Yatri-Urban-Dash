import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AddOwnerForm({
  onSubmit,
  register,
  handleSubmit,
  errors,
  isSubmitting,
  isEditMode = false,
  setValue,
  watch,
  policies = [],
}: any) {
  const accessId = watch("accessId");

  return (
    <Card className="w-full bg-white shadow-md">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* First Name */}
            <div>
              <Label htmlFor="firstName">
                First Name <span className="text-red-500">*</span>
              </Label>
              <Input
                {...register("firstName")}
                id="firstName"
                placeholder="First name"
                className="mt-1"
              />
              {errors.firstName && (
                <p className="text-sm text-red-500">
                  {errors.firstName.message}
                </p>
              )}
            </div>

            {/* Last Name */}
            <div>
              <Label htmlFor="lastName">
                Last Name <span className="text-red-500">*</span>
              </Label>
              <Input
                {...register("lastName")}
                id="lastName"
                placeholder="Last name"
                className="mt-1"
              />
              {errors.lastName && (
                <p className="text-sm text-red-500">
                  {errors.lastName.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <Label htmlFor="email">
                Email <span className="text-red-500">*</span>
              </Label>
              <Input
                {...register("email")}
                id="email"
                placeholder="Email"
                className="mt-1"
              />
              {errors.email && (
                <p className="text-sm text-red-500">{errors.email.message}</p>
              )}
            </div>

            {/* Phone Number */}
            <div>
              <Label htmlFor="phoneNumber">
                Phone Number <span className="text-red-500">*</span>
              </Label>
              <Input
                {...register("phoneNumber")}
                id="phoneNumber"
                placeholder="Phone number"
                className="mt-1"
              />
              {errors.phoneNumber && (
                <p className="text-sm text-red-500">
                  {errors.phoneNumber.message}
                </p>
              )}
            </div>

            {/* Bank Name */}
            <div>
              <Label htmlFor="bankName">
                Bank Name <span className="text-red-500">*</span>
              </Label>
              <Input
                {...register("bankName")}
                id="bankName"
                placeholder="Bank name"
                className="mt-1"
              />
              {errors.bankName && (
                <p className="text-sm text-red-500">
                  {errors.bankName.message}
                </p>
              )}
            </div>

            {/* Branch Name */}
            <div>
              <Label htmlFor="branchName">
                Branch Name <span className="text-red-500">*</span>
              </Label>
              <Input
                {...register("branchName")}
                id="branchName"
                placeholder="Branch name"
                className="mt-1"
              />
              {errors.branchName && (
                <p className="text-sm text-red-500">
                  {errors.branchName.message}
                </p>
              )}
            </div>

            {/* Account Number */}
            <div>
              <Label htmlFor="bankAccountNumber">
                Account Number <span className="text-red-500">*</span>
              </Label>
              <Input
                {...register("bankAccountNumber")}
                id="bankAccountNumber"
                placeholder="Account number"
                className="mt-1"
              />
              {errors.bankAccountNumber && (
                <p className="text-sm text-red-500">
                  {errors.bankAccountNumber.message}
                </p>
              )}
            </div>

            {/* Policies Dropdown */}
            <div className="col-span-1 md:col-span-2">
              <Label htmlFor="accessId">
                Policy <span className="text-red-500">*</span>
              </Label>
              <select
                id="accessId"
                value={accessId ?? ""} // fallback for undefined
                onChange={(e) => setValue("accessId", Number(e.target.value))}
                className="mt-1 w-full border rounded px-3 py-2"
              >
                <option value="">Select a policy</option>
                {policies.map((policy: any) => (
                  <option key={policy.id} value={policy.id}>
                    {policy.title}
                  </option>
                ))}
              </select>

              {errors.accessId && (
                <p className="text-sm text-red-500 mt-1">
                  {errors.accessId.message}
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
