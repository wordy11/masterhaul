import { Menu } from "@/types/menu";

const menuData: Menu[] = [
  {
    id: 1,
    title: "Home",
    newTab: false,
    path: "/",
  },
  {
    id: 2,
    title: "Services",
    newTab: false,
    path: "/services",
  },
  {
    id: 2.1,
    title: "Dashboard",
    newTab: false,
    path: "/dashboard",
  },
  {
    id: 2.3,
    title: "Hubs",
    newTab: false,
    path: "/hubs",
  },
  {
    id: 3,
    title: "Pages",
    newTab: false,
    submenu: [
      {
        id: 31,
        title: "Terms & Conditions",
        newTab: false,
        path: "/terms",
      },
      {
        id: 34,
        title: "Protocols",
        newTab: false,
        path: "/protocols",
      },
      {
        id: 35,
        title: "Diagnostics",
        newTab: false,
        path: "/diagnostics",
      },
      {
        id: 35,
        title: "Telemetry",
        newTab: false,
        path: "/telemetry",
      },
      {
        id: 36,
        title: "Security",
        newTab: false,
        path: "/security",
      },
    ],
  },

  {
    id: 4,
    title: "Support",
    newTab: false,
    path: "/support",
  },
];

export default menuData;
