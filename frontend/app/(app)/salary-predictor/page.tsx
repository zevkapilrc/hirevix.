"use client";
import { redirect } from "next/navigation";

export default function RedirectSalary() {
  redirect("/features/salary-predictor");
  return null;
}
