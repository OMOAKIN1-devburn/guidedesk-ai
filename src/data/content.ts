import type { LucideIcon } from "lucide-react";
import {
  AppWindow,
  CreditCard,
  Globe,
  KeyRound,
  RefreshCw,
  UserRound,
  Wrench,
} from "lucide-react";

export type Category = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const categories: Category[] = [
  {
    id: "account-access",
    title: "Account access",
    description: "Signing in, locked accounts and recovery.",
    icon: UserRound,
  },
  {
    id: "password-sign-in",
    title: "Password and sign-in",
    description: "Reset a password and fix sign-in errors.",
    icon: KeyRound,
  },
  {
    id: "billing",
    title: "Billing",
    description: "Invoices, payment methods and charges.",
    icon: CreditCard,
  },
  {
    id: "subscriptions",
    title: "Subscriptions",
    description: "Plans, upgrades, renewals and cancellation.",
    icon: RefreshCw,
  },
  {
    id: "troubleshooting",
    title: "Technical troubleshooting",
    description: "Step-by-step fixes when something stops working.",
    icon: Wrench,
  },
  {
    id: "browser-compatibility",
    title: "Browser compatibility",
    description: "Supported browsers and display problems.",
    icon: Globe,
  },
  {
    id: "app-issues",
    title: "Common app issues",
    description: "Loading, syncing and notification problems.",
    icon: AppWindow,
  },
];

// Placeholder titles. Stage 4 replaces these with data from the knowledge base.
export const popularArticles = [
  { slug: "reset-your-password", title: "How to reset your password" },
  { slug: "cannot-sign-in", title: "I can't sign in to my account" },
  { slug: "find-your-invoices", title: "Where to find your invoices" },
  {
    slug: "change-or-cancel-subscription",
    title: "How to change or cancel your subscription",
  },
  {
    slug: "app-will-not-load",
    title: "The app won't load: basic troubleshooting",
  },
  { slug: "supported-browsers", title: "Which browsers are supported" },
];
