import { LucideIcon } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;

  // optional (advanced)
  exact?: boolean;     // untuk match exact route
  badge?: string;      // contoh: "New", "3"
  disabled?: boolean;  // disable menu
};