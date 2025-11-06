import PageLoader from "@/components/core/PageLoader";
import { lazy } from "react";

export const AdminDashboard = PageLoader(
  lazy(() => import("@/pages/AdminDashboard"))
);
