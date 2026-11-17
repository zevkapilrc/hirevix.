"use client";
import { redirect } from "next/navigation";

export default function RedirectSalary() {
  redirect("/salary");
  return null;
}
