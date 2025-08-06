import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

export default function AddVehicleForm({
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
          {/* Chassis Number */}
          <div>
            <label className="text-sm font-medium">
              Chassis Number<span className="text-red-500">*</span>
            </label>
            <input
              {...register("chassisNumber")}
              type="text"
              placeholder="Chassis Number"
              className="mt-1 w-full border rounded px-3 py-2"
            />
            {errors.chassisNumber && (
              <p className="text-sm text-red-500">
                {errors.chassisNumber.message}
              </p>
            )}
          </div>

          {/* Registration Number */}
          <div>
            <label className="text-sm font-medium">
              Registration Number<span className="text-red-500">*</span>
            </label>
            <input
              {...register("registrationNumber")}
              type="text"
              placeholder="Registration Number"
              className="mt-1 w-full border rounded px-3 py-2"
            />
            {errors.registrationNumber && (
              <p className="text-sm text-red-500">
                {errors.registrationNumber.message}
              </p>
            )}
          </div>
          {/* POS identifier */}
          <div>
            <label className="text-sm font-medium">POS Identifier</label>
            <input
              {...register("posIdentifier")}
              type="text"
              placeholder="Identifier Name"
              className="mt-1 w-full border rounded px-3 py-2"
            />
            {errors.posIdentifier && (
              <p className="text-sm text-red-500">
                {errors.posIdentifier.message}
              </p>
            )}
          </div>
        </CardContent>

        <CardFooter>
          <Button type="submit" disabled={isSubmitting} className="w-fit">
            {isSubmitting
              ? isEditMode
                ? "Updating..."
                : "Adding..."
              : isEditMode
                ? "Update Vehicle"
                : "Add Vehicle"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
