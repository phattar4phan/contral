import {
  IconActivity,
  IconAppWindow,
  IconBrandGithub,
  IconRocket,
  IconServerCog,
  IconStack,
  IconTerminal,
  type TablerIcon,
} from "@tabler/icons-react";

export type NavItem = {
  title: string;
  desc: string;
  href: string;
  tint: string;
  icon: TablerIcon;
};

export type NavGroup = { label: string; items: NavItem[] };

export type NavMenu = {
  id: string;
  label: string;
  heading: string;
  subheading: string;
  groups: NavGroup[];
};

export const menus: NavMenu[] = [
  {
    id: "suite",
    label: "Suite",
    heading: "The suite",
    subheading: "Launch, manage and monitor",
    groups: [
      {
        label: "Suite",
        items: [
          { title: "Launch", desc: "Find and open desktop apps from the keyboard.", href: "#tools", tint: "#8b8bff", icon: IconRocket },
          { title: "Manager", desc: "Start, stop and inspect services on any init system.", href: "#suite", tint: "#8b8bff", icon: IconServerCog },
          { title: "Monitor", desc: "CPU, memory and service health in one view.", href: "#tools", tint: "#8b8bff", icon: IconActivity },
        ],
      },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    heading: "Resources",
    subheading: "Source, terminal and interface",
    groups: [
      {
        label: "Resources",
        items: [
          { title: "GitHub", desc: "Source code and releases.", href: "https://github.com/phattar4phan/contral", tint: "#8b8bff", icon: IconBrandGithub },
          { title: "Use cases", desc: "Launcher, services and monitor in daily use.", href: "#tools", tint: "#8b8bff", icon: IconStack },
          { title: "CLI", desc: "Install and run Contral from your terminal.", href: "#install", tint: "#8b8bff", icon: IconTerminal },
          { title: "GUI", desc: "Keyboard-first launcher, service and monitor windows.", href: "#tools", tint: "#8b8bff", icon: IconAppWindow },
        ],
      },
    ],
  },
];

export const plainLinks: { label: string; href: string }[] = [
  { label: "Guides", href: "#questions" },
  { label: "About", href: "#top" },
];
