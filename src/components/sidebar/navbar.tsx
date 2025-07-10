"use client";
import { SidebarTrigger, useSidebar } from "../ui/sidebar";
// import UserProfile from './userbutton';

function Navbar() {
  const { open, isMobile } = useSidebar();
  const name = "Manjil Koirala";
  const getInitial = (name: string | null) => {
    return name ? name.charAt(0).toUpperCase() : "";
  };

  return (
    <div className=" py-2 flex items-center px-4 border-b bg-white">
      {(!open || isMobile) && <SidebarTrigger />}
      <div className="ml-auto">
        <div className="flex items-center justify-center w-8 h-8 bg-blue-600 text-white rounded-full">
          {getInitial(name)}
        </div>

        {/* <UserProfile /> */}
      </div>
    </div>
  );
}

export default Navbar;
