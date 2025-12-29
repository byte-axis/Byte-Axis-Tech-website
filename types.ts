import { ReactNode } from "react";

export interface SectionProps {
  id: string;
  className?: string;
  children: ReactNode;
}

export interface Service {
  title: string;
  description: string;
  icon: ReactNode;
}

export interface NavLink {
  label: string;
  href: string;
}
