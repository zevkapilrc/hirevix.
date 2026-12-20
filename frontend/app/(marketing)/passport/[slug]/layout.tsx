import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const slug = decodeURIComponent(String(params?.slug || "")).trim();
  if (!slug || /^(undefined|null|\d+)$/i.test(slug) || /^[0-9a-f-]{20,}$/i.test(slug)) {
    return { title: "Skill Passport", description: "View a public Hirevix skill passport.", alternates: { canonical: `/passport/${encodeURIComponent(slug)}` }, robots: { index: false, follow: false } };
  }
  const backendUrl =
    process.env.BACKEND_API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "http://127.0.0.1:8000";
  try {
    const res = await fetch(
      `${backendUrl}/api/v1/career-os/passport/public/${encodeURIComponent(slug)}`,
      { signal: AbortSignal.timeout(1200) }
    );
    if (res.ok) {
      const data = await res.json();
      const name = data?.display_name || data?.passport?.display_name;
      if (name && typeof name === "string") {
        return { title: `${name} — Skill Passport` };
      }
    }
  } catch {
    // Fall back cleanly if backend is offline during static build
  }
  return { title: "Verified Skill Passport", description: "View a public Hirevix skill passport.", alternates: { canonical: `/passport/${encodeURIComponent(slug)}` }, robots: { index: false, follow: false } };
}

export default function PublicPassportLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
