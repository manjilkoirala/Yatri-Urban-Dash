"use client";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { getUserDetails } from "@/lib/api/api";
import { logout } from "@/lib/utils/logout";

import { ChevronDown, LogOut, User } from "lucide-react";

import Link from "next/link";
import React, { useEffect } from "react";

const UserProfile: React.FC = () => {
  const [userDetails, setUserDetails] = React.useState<any>(null);
  const getInitial = (name: string | null) => {
    return name ? name.charAt(0).toUpperCase() : "";
  };

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const response: any = await getUserDetails();
        console.log("User Details Response:", response);
        setUserDetails(response?.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchUserDetails();
  }, []);

  return (
    <div className="flex flex-row gap-x-6 items-center">
      {/* Profile Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <div className="flex items-center space-x-2 cursor-pointer">
            <div className="flex items-center justify-center w-8 h-8 bg-blue-600 text-white rounded-full ">
              {getInitial(userDetails?.firstName)}
            </div>
            <div className="flex items-center text-black whitespace-nowrap gap-2 pr-4">
              <div className="flex flex-col">
                <span className="text-sm">{`${userDetails?.firstName} ${userDetails?.lastName}`}</span>
                <span className="text-[12px] font-semibold text-black2 text-muted-foreground">
                  {userDetails?.role}
                </span>
              </div>
              <ChevronDown className="w-4 h-4 rounded-full bg-gray-200" />
            </div>
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-40">
          <Link href="/profile">
            <DropdownMenuItem className="flex items-center gap-2 cursor-pointer">
              <User className="h-5 w-5" /> Profile
            </DropdownMenuItem>
          </Link>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => logout()}
            className="flex items-center gap-2 cursor-pointer"
          >
            <LogOut className="w-5 h-5" /> Logout
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default UserProfile;
