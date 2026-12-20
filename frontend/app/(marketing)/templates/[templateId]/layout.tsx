import type { Metadata } from "next";
import { findResumeTemplateById } from "@/src/modules/templates/registry/template-registry";
import { COVER_LETTER_TEMPLATES_REGISTRY } from "@/src/modules/templates/registry/cover-letter-registry";
import { PERSONAL_BRANDING_REGISTRY } from "@/src/modules/templates/registry/personal-branding-registry";
import { CAREER_DOCUMENTS_REGISTRY } from "@/src/modules/templates/registry/career-documents-registry";
import { JOB_DESCRIPTIONS_REGISTRY } from "@/src/modules/templates/registry/job-descriptions-registry";

export async function generateMetadata({
  params,
}: {
  params: { templateId: string };
}): Promise<Metadata> {
  const rawId = decodeURIComponent(String(params?.templateId || "")).trim();
  const resumeTpl = rawId ? findResumeTemplateById(rawId) : null;
  const matched =
    resumeTpl ||
    COVER_LETTER_TEMPLATES_REGISTRY.find((t) => t.id === rawId) ||
    PERSONAL_BRANDING_REGISTRY.find((t) => t.id === rawId) ||
    CAREER_DOCUMENTS_REGISTRY.find((t) => t.id === rawId) ||
    JOB_DESCRIPTIONS_REGISTRY.find((t) => t.id === rawId);

  const templateName =
    (matched && "name" in matched && matched.name) ||
    (matched && "title" in matched && (matched as { title?: string }).title) ||
    (matched && "roleTitle" in matched && (matched as { roleTitle?: string }).roleTitle) ||
    "";

  if (templateName) {
    return { title: `${templateName} Template`, description: `Preview the ${templateName} template in the Hirevix career document collection.`, alternates: { canonical: `/templates/${encodeURIComponent(rawId)}` } };
  }

  const isReadableSlug =
    rawId &&
    !/^(undefined|null)$/i.test(rawId) &&
    !/^[0-9a-f-]{16,}$/i.test(rawId) &&
    !/^\d+$/.test(rawId);

  const label = isReadableSlug
    ? rawId
        .split(/[-_]+/)
        .filter(Boolean)
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ") + " Template"
    : "Template Preview";

  return { title: label, description: `Preview career document templates in the Hirevix template collection.`, alternates: { canonical: `/templates/${encodeURIComponent(rawId)}` } };
}

export default function TemplateDetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
