"use client";

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UseFormReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ProfileCompProps {
  form: UseFormReturn<any>;
  role: string;
  onSubmit: () => void;
}

const ProfileComp = ({ form, role, onSubmit }: ProfileCompProps) => {
  const { register, formState } = form;
  const { errors }: any = formState;

  const renderField = (
    name: string,
    label: string,
    type: string = "text",
    hidden: boolean = false,
  ) => (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      <Input
        type={type}
        id={name}
        {...register(name)}
        className="w-full"
        hidden={hidden}
      />
      {errors[name] && (
        <p className="text-sm text-red-500">{errors[name]?.message}</p>
      )}
    </div>
  );

  return (
    <Card className="w-full  mx-auto bg-white shadow-lg border rounded-2xl">
      <form onSubmit={onSubmit} className="flex flex-col gap-6 py-4">
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {renderField("firstName", "First Name")}
            {renderField("lastName", "Last Name")}
            {renderField("email", "Email", "email")}
            {renderField("phoneNumber", "Phone Number")}
            {/* {renderField("password", "Password")} */}

            {role === "owner" && (
              <>
                {renderField("bankName", "Bank Name")}
                {renderField("bankAccountNumber", "Bank Account Number")}
              </>
            )}

            {role === "driver" &&
              renderField("licenseNumber", "License Number")}
          </div>
        </CardContent>

        <CardFooter className="flex justify-end">
          <Button type="submit" className="px-6">
            Save Changes
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
};

export default ProfileComp;
