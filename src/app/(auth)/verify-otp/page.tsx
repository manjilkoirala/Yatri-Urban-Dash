import OtpVerifyClientPage from "@/components/auth/verifyOtp/client-page";
import { Suspense } from "react";

export default function VerifyOtpPage() {
  return (
    <Suspense fallback={<div className="text-center p-6">Loading...</div>}>
      <OtpVerifyClientPage />
    </Suspense>
  );
}
