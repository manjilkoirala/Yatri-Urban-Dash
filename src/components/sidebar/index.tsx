"use client";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
// import { decryptData } from '@/lib/utils/encryption';

// import Cookies from "js-cookie";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const adminRoutes = [
  {
    title: "Vehicles",
    url: "/vehicles",
  },
  // {
  //   title: "Test",
  //   hasChildren: true,
  //   children: [
  //     {
  //       title: "Test 1",
  //       url: "/hello1",
  //     },
  //     {
  //       title: "Test 2",
  //       url: "/helo",
  //     },
  //   ],
  // },
  {
    title: "Owners",
    url: "/owners",
  },
  {
    title: "Routes",
    url: "/routes",
  },
  {
    title: "Drivers",
    url: "/drivers",
  },
];

const commonRoutes = [
  {
    title: "Settings",
    url: "/settings",
  },
];

export function AppSidebar() {
  const { open, isMobile } = useSidebar();
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);
  const [routesToShow, setRoutesToShow] = useState<any>([]);

  useEffect(() => {
    // Get the role from cookies
    // const encryptedRole = Cookies.get("role");
    // if (!encryptedRole) {
    //   console.error("No role found in cookies");
    //   return;
    // }

    // const role = decryptData(encryptedRole);
    const role = "ADMIN";

    if (!role) {
      // If no role is found, redirect to login or show an error
      console.error("No role found in cookies");
      return;
    }

    // Determine which routes to show based on role
    let routes: any = [...commonRoutes];
    if (role === "ADMIN") {
      routes = [...adminRoutes, ...commonRoutes];
    }
    setRoutesToShow(routes);
    setLoading(false);
  }, []);

  // Helper function to check if a route or any of its children is active
  const isRouteActive = (route: any) => {
    if (route.url && pathname.startsWith(route.url)) return true;
    if (route.children) {
      return route.children.some((child: any) =>
        pathname.startsWith(child.url),
      );
    }
    return false;
  };

  // Render a sidebar item based on whether it has children or not
  const renderSidebarItem = (route: any, index: number) => {
    // For routes with children (nested items)
    if (route.hasChildren && route.children) {
      const isActive = isRouteActive(route);

      return (
        <SidebarMenu key={index}>
          <Collapsible
            defaultOpen={isActive}
            className="group/collapsible w-full"
          >
            <SidebarMenuItem>
              <div
                className="flex items-center w-full gap-2 h-full"
                key={index}
              >
                <CollapsibleTrigger asChild>
                  <div
                    className={`flex cursor-pointer justify-between items-center p-3 ml-2 my-1 rounded-md w-full ${
                      isActive ? "bg-teal-500 text-white" : "hover:bg-teal-50"
                    }`}
                  >
                    {route.title}
                    <ChevronDown
                      size={16}
                      className="group-data-[state=open]/collapsible:rotate-180 transition duration-200"
                    />
                  </div>
                </CollapsibleTrigger>
              </div>
              <CollapsibleContent>
                <SidebarMenuSub>
                  {route.children.map((child: any, childIndex: number) => (
                    <SidebarMenuSubItem key={childIndex}>
                      <Link
                        href={child.url}
                        className={`flex items-center p-2 ml-6 my-1 rounded-md w-full ${
                          pathname.startsWith(child.url)
                            ? "bg-teal-500 text-white"
                            : "hover:bg-teal-50"
                        }`}
                      >
                        {child.title}
                      </Link>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible>
        </SidebarMenu>
      );
    }

    // For regular routes without children
    return (
      <div className="flex items-center w-full gap-2 h-full" key={index}>
        <div
          className={`w-1 rounded-r-full h-16 bg-teal-500 absolute left-0 ${
            pathname.startsWith(route.url) ? "opacity-100" : "opacity-0"
          }`}
        />
        <Link
          href={route.url}
          className={`flex items-center p-3 ml-2 my-1 rounded-md w-full h-full ${
            pathname.startsWith(route.url)
              ? "bg-teal-500 text-white"
              : "hover:bg-teal-50"
          }`}
        >
          {route.title}
        </Link>
      </div>
    );
  };

  return (
    <Sidebar>
      <SidebarHeader className="mb-4">
        <div className="flex items-center gap-2 mt-1.5">
          <h2 className="text-torquoise flex w-full justify-center font-bold text-logo">
            Yatri Urban Dash
          </h2>

          {open && !isMobile && <SidebarTrigger className="ml-auto" />}
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          {loading
            ? // Show loading skeletons while role is being fetched
              Array(5)
                .fill(0)
                .map((_, index) => (
                  <div
                    key={index}
                    className="flex items-center w-full gap-2 h-16 px-3 my-1 ml-2"
                  >
                    <div className="w-full h-10 bg-gray-200 animate-pulse rounded-md"></div>
                  </div>
                ))
            : // Show actual routes once loaded
              routesToShow.map((route: unknown, index: number) =>
                renderSidebarItem(route, index),
              )}
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  );
}
