"use client";

import { useSession } from "next-auth/react";

import AdminDashboard from "./admin/page";
import DoctorDashboard from "./doctor/page";
import PatientDashboard from "./patient/page";
import { USER_ROLE } from "@/config";

export default function DahboardDummy() {
  const session = useSession();
  let userData = session?.data?.user?.user;
  console.log("session");
  return (
    <>
      {userData?.roleId === USER_ROLE.admin && <AdminDashboard />}
      {userData?.roleId === USER_ROLE.doctor && <DoctorDashboard />}
      {userData?.roleId === USER_ROLE.patient && <PatientDashboard />}
    </>
  );
}
