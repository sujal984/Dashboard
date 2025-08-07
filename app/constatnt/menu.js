import {
  VscPreview,
  VscSettingsGear,
  VscGraphLine,
  VscProject,
  VscChecklist,
  VscAccount,
  VscBell,
  VscCreditCard,
  VscFile,
  VscLinkExternal,
} from "react-icons/vsc";
import { RxDashboard } from "react-icons/rx";

export const MENU_ITEMS = [
  {
    key: "0",
    label: "Dashboard",
    icon: <RxDashboard />,
  },
  {
    key: "1",
    label: "Overview",
    icon: <VscPreview />,
    children: [
      { key: "1-1", label: "Analytics" },
      { key: "1-2", label: "Reports" },
      { key: "1-3", label: "Activity Logs" },
    ],
  },
  {
    key: "2",
    label: "Projects",
    icon: <VscProject />,
    children: [
      { key: "2-1", label: "All Projects" },
      { key: "2-2", label: "Create Project" },
      { key: "2-3", label: "Project Templates" },
    ],
  },
  {
    key: "3",
    label: "Tasks",
    icon: <VscChecklist />,
    children: [
      { key: "3-1", label: "Task List" },
      { key: "3-2", label: "Kanban Board" },
      { key: "3-3", label: "Calendar View" },
    ],
  },
  {
    key: "4",
    label: "Users",
    icon: <VscAccount />,
    children: [
      { key: "4-1", label: "All Users" },
      { key: "4-2", label: "Invite Users" },
      { key: "4-3", label: "Roles & Permissions" },
      { key: "4-4", label: "Teams & Groups" },
    ],
  },
  {
    key: "5",
    label: "Billing",
    icon: <VscCreditCard />,
    children: [
      { key: "5-1", label: "Subscription Plan" },
      { key: "5-2", label: "Payment History" },
      { key: "5-3", label: "Invoices" },
    ],
  },
  {
    key: "6",
    label: "Notifications",
    icon: <VscBell />,
    children: [
      { key: "6-1", label: "All Notifications" },
      { key: "6-2", label: "Email Preferences" },
      { key: "6-3", label: "Push Settings" },
    ],
  },
  {
    key: "7",
    label: "Integrations",
    icon: <VscLinkExternal />,
    children: [
      { key: "7-1", label: "Connected Apps" },
      { key: "7-2", label: "API Keys" },
      { key: "7-3", label: "Webhooks" },
    ],
  },
  {
    key: "8",
    label: "Documents",
    icon: <VscFile />,
    children: [
      { key: "8-1", label: "All Files" },
      { key: "8-2", label: "Upload File" },
      { key: "8-3", label: "Shared With Me" },
    ],
  },
  {
    key: "9",
    label: "Settings",
    icon: <VscSettingsGear />,
    children: [
      { key: "9-1", label: "Profile Settings" },
      { key: "9-2", label: "Account Preferences" },
      { key: "9-3", label: "Theme Customization" },
      { key: "9-4", label: "Security & Privacy" },
    ],
  },
];
