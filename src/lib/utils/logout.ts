import Cookies from "js-cookie";
import { toast } from "sonner";

export const logout = () => {
  // Remove the token cookie
  Cookies.remove("token");

  // Show success message
  toast.success("Logged out successfully!");

  // Redirect to login page
  window.location.href = "/login";
};
