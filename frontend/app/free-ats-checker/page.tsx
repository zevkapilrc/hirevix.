import { redirect } from "next/navigation";

export default function FreeAtsCheckerRedirect({
  searchParams,
}: {
  searchParams?: Record<string, string | string[]>;
}) {
  const query =
    searchParams && Object.keys(searchParams).length > 0
      ? "?" + new URLSearchParams(searchParams as Record<string, string>).toString()
      : "";
  redirect(`/resume/analyze${query}`);
}
