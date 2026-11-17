import React from "react";
import { RenderWrapper } from "./RenderWrapper";

export default function RenderTemplatePage({
  searchParams,
}: {
  searchParams: { id?: string; theme?: string };
}) {
  const templateId = searchParams?.id || "double-column";
  const themeId = searchParams?.theme || "navy";

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-8 print:p-0 print:bg-white">
      <RenderWrapper templateId={templateId} themeId={themeId} />
    </div>
  );
}
