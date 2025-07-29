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
import { Action } from "@/lib/utils/enums/actionEnum";
import { Resource } from "@/lib/utils/enums/resourceEnum";
import { hasAccess, selectAccessRules } from "@/lib/utils/permissions/selector";

import {
  Car,
  UserSquare,
  Map,
  Users,
  Layers3,
  UserPlus,
  MapPin,
  CarFront,
  Settings as SettingsIcon,
  ChevronDown,
  ShieldUser,
} from "lucide-react";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSelector } from "react-redux";

const baseRoutes = [
  {
    title: "Vehicles",
    url: "/vehicles",
    icon: <Car size={18} />,
    resourceKey: Resource.vehicle,
  },
  {
    title: "Owners",
    url: "/owners",
    icon: <UserSquare size={18} />,
    resourceKey: Resource.owner,
  },
  {
    title: "Routes",
    url: "/routes",
    icon: <Map size={18} />,
    resourceKey: Resource.routes,
  },
  {
    title: "Drivers",
    url: "/drivers",
    icon: <Users size={18} />,
    resourceKey: Resource.driver,
  },
  {
    title: "Policies",
    url: "/policies",
    icon: <ShieldUser size={18} />,
    resourceKey: Resource.accessManagement,
  },
  {
    type: "divider",
  },
  {
    title: "Assign",
    hasChildren: true,
    icon: <Layers3 size={18} />,
    children: [
      {
        title: "Assign Drivers",
        url: "/assign-drivers",
        icon: <UserPlus size={16} />,
        resourceKey: Resource.driver,
        actions: Action.assign,
      },
      {
        title: "Assign Routes",
        url: "/assign-routes",
        icon: <MapPin size={16} />,
        resourceKey: Resource.routes,
        actions: Action.assign,
      },
      {
        title: "Assign Vehicles",
        url: "/assign-vehicles",
        icon: <CarFront size={16} />,
        resourceKey: Resource.vehicle,
        actions: Action.assign,
      },
    ],
  },
  {
    type: "divider",
  },
  {
    title: "Settings",
    url: "/settings",
    icon: <SettingsIcon size={18} />,
  },
];

export function AppSidebar() {
  const { open, isMobile } = useSidebar();
  const pathname = usePathname();

  const accessRules = useSelector(selectAccessRules);

  const isRouteActive = (route: any) => {
    if (route.url && pathname.startsWith(route.url)) return true;
    if (route.children) {
      return route.children.some((child: any) =>
        pathname.startsWith(child.url),
      );
    }
    return false;
  };

  const renderSidebarItem = (route: any, index: number) => {
    // Divider
    if (route.type === "divider") {
      return <hr key={`divider-${index}`} className="my-2 border-gray-200" />;
    }

    console.log("route.resourckey", route.resourceKey);
    const isVisible = hasAccess(accessRules, route.resourceKey, Action.read);
    if (!isVisible) {
      return;
    }
    console.log("is visible", isVisible);

    // Nested menu
    if (route.hasChildren && route.children) {
      const isActive = isRouteActive(route);
      // check access for nested children
      const visibleChildren = route.children.filter((child: any) =>
        hasAccess(accessRules, child.resourceKey, child.action ?? Action.read),
      );
      return (
        <SidebarMenu key={index}>
          <Collapsible
            defaultOpen={isActive}
            className="group/collapsible w-full"
          >
            <SidebarMenuItem>
              <div className="flex items-center w-full gap-2 h-full">
                <CollapsibleTrigger asChild>
                  <div
                    className={`flex justify-between items-center p-3 ml-2 my-1 rounded-md w-full cursor-pointer ${
                      isActive ? "bg-teal-500 text-white" : "hover:bg-teal-50"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {route.icon}
                      {route.title}
                    </span>
                    <ChevronDown
                      size={16}
                      className="group-data-[state=open]/collapsible:rotate-180 transition duration-200"
                    />
                  </div>
                </CollapsibleTrigger>
              </div>
              <CollapsibleContent>
                <SidebarMenuSub>
                  {visibleChildren.map((child: any, childIndex: number) => (
                    <SidebarMenuSubItem key={childIndex}>
                      <Link
                        href={child.url}
                        className={`flex items-center gap-2 p-2 ml-6 my-1 rounded-md w-full ${
                          pathname.startsWith(child.url)
                            ? "bg-teal-500 text-white"
                            : "hover:bg-teal-50"
                        }`}
                      >
                        {child.icon}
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

    // Regular route
    return (
      <div className="flex items-center w-full gap-2 h-full" key={index}>
        <div
          className={`w-1 rounded-r-full h-16 bg-teal-500 absolute left-0 ${
            pathname.startsWith(route.url) ? "opacity-100" : "opacity-0"
          }`}
        />
        <Link
          href={route.url}
          className={`flex items-center gap-2 p-3 ml-2 my-1 rounded-md w-full h-full ${
            pathname.startsWith(route.url)
              ? "bg-teal-500 text-white"
              : "hover:bg-teal-50"
          }`}
        >
          {route.icon}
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
          {baseRoutes.map((route, index) => renderSidebarItem(route, index))}
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  );
}
