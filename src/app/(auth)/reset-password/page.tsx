import ResetPasswordClientPage from "@/components/auth/reset-password/client-page";
import { Suspense } from "react";

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="text-center p-6">Loading...</div>}>
      <ResetPasswordClientPage />
    </Suspense>
  );
}
