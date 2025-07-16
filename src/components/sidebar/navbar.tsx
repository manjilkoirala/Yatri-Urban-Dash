"use client";
import { SidebarTrigger, useSidebar } from "../ui/sidebar";
import UserProfile from "./userbutton";
// import UserProfile from './userbutton';

function Navbar() {
  const { open, isMobile } = useSidebar();

  return (
    <div className=" py-2 flex items-center px-4 border-b bg-white">
      {(!open || isMobile) && <SidebarTrigger />}
      <div className="ml-auto">
        <UserProfile />
      </div>
    </div>
  );
}

export default Navbar;
