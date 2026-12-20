import { redirect } from "next/navigation";

export default function LiveInterviewRemovedRedirect() {
  redirect("/interview/questions");
}
