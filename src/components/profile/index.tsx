"use client";

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UseFormReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import React, { useState } from "react";

interface ProfileCompProps {
  form: UseFormReturn<any>;
  role: string;
  onSubmit: () => void;
}

const ProfileComp = ({ form, role, onSubmit }: ProfileCompProps) => {
  const { register, formState } = form;
  const { errors }: any = formState;

  const [isEditing, setIsEditing] = useState(false);

  const renderField = (
    name: string,
    label: string,
    type: string = "text",
    hidden: boolean = false,
    disabled: boolean = false,
  ) => (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      <Input
        type={type}
        id={name}
        {...register(name)}
        className="w-full"
        hidden={hidden}
        disabled={disabled}
      />
      {errors[name] && (
        <p className="text-sm text-red-500">{errors[name]?.message}</p>
      )}
    </div>
  );

  return (
    <Card className="w-full mx-auto bg-white shadow-lg border rounded-2xl">
      <form onSubmit={onSubmit} className="flex flex-col gap-6 py-4">
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {renderField("firstName", "First Name", "text", false, !isEditing)}
            {renderField("lastName", "Last Name", "text", false, !isEditing)}
            {renderField("email", "Email", "email", false, true)}
            {renderField("phoneNumber", "Phone Number", "text", false, true)}

            {role === "owner" && (
              <>
                {renderField(
                  "bankName",
                  "Bank Name",
                  "text",
                  false,
                  !isEditing,
                )}
                {renderField(
                  "bankAccountNumber",
                  "Bank Account Number",
                  "text",
                  false,
                  !isEditing,
                )}
              </>
            )}

            {role === "driver" &&
              renderField(
                "licenseNumber",
                "License Number",
                "text",
                false,
                !isEditing,
              )}
          </div>
        </CardContent>

        <CardFooter className="flex justify-end gap-4">
          {!isEditing ? (
            <Button
              type="button"
              onClick={() => setIsEditing(true)}
              className="px-6"
            >
              Edit
            </Button>
          ) : (
            <>
              <Button
                type="button"
                onClick={() => {
                  setIsEditing(false);
                  form.reset(); // Reset form to discard changes
                }}
                variant="ghost"
              >
                Cancel
              </Button>
              <Button type="submit" className="px-6">
                Update
              </Button>
            </>
          )}
        </CardFooter>
      </form>
    </Card>
  );
};

export default ProfileComp;
