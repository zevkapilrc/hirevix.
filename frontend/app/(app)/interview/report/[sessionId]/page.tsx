"use client";

import React from "react";
import { InterviewArenaShell } from "@/src/components/workspace/InterviewArena/InterviewArenaShell";

export default function InterviewSessionReportPage({ params }: { params: { sessionId: string } }) {
  return <InterviewArenaShell initialView="report" />;
}
