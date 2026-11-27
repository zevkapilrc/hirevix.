import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
const BACKEND_URL =
  process.env.BACKEND_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:8000";

export type HrRoundPersona = "hr_partner" | "hiring_manager" | "executive_panel";

export interface ConversationTurn {
  speaker: "interviewer" | "candidate";
  text: string;
  stage: string;
  timestamp: string;
  silentNote?: string;
  turnScore?: number;
}

interface HrTurnRequest {
  action: "start" | "respond" | "evaluate_session";
  persona?: HrRoundPersona;
  candidateName?: string;
  targetRole: string;
  companyStyle?: string;
  experienceLevel?: string;
  resumeSkills?: string[];
  resumeSummary?: string;
  stageIndex?: number;
  candidateMessage?: string;
  history?: ConversationTurn[];
  followUpUsedOnStage?: boolean;
}

interface StageBlueprint {
  id: string;
  label: string;
  competency: string;
  hrPrompts: (ctx: { role: string; company: string; level: string; skills: string[]; name: string }) => string;
  managerPrompts: (ctx: { role: string; company: string; level: string; skills: string[]; name: string }) => string;
}

const PERSONA_PROFILES: Record<
  HrRoundPersona,
  { name: string; title: string; tenure: string; greetingStyle: string }
> = {
  hr_partner: {
    name: "Maya Ramanathan",
    title: "Principal HR Business Partner",
    tenure: "12+ yrs Talent Leadership",
    greetingStyle: "warm, observant, and structured",
  },
  hiring_manager: {
    name: "Vikram Kulkarni",
    title: "VP of Engineering & Hiring Lead",
    tenure: "15+ yrs Systems Leadership",
    greetingStyle: "calm, analytical, and pragmatic",
  },
  executive_panel: {
    name: "Ananya Deshmukh",
    title: "Director of People & Strategy",
    tenure: "14+ yrs Executive Hiring",
    greetingStyle: "poised, insightful, and values-driven",
  },
};

const INTERVIEW_STAGES: StageBlueprint[] = [
  {
    id: "intro_motivation",
    label: "Opening & Career Story",
    competency: "Communication & Role Motivation",
    hrPrompts: ({ role, company, name }) =>
      `Hi ${name}, welcome — thank you for joining me today. I'm Maya Ramanathan, Principal HR Partner for our ${company} hiring team. I want this 1-on-1 to feel like a natural conversation rather than an interrogation. To start us off cleanly, could you walk me through your career journey so far and what specifically draws you to this ${role} opportunity right now?`,
    managerPrompts: ({ role, company, name }) =>
      `Hi ${name}, great to meet you. I'm Vikram Kulkarni — I lead the engineering group hiring for this ${role} role here at ${company}. Before we dive into specifics, give me the 90-second story of your work over the past couple of years and what kind of impact you're hoping to own next.`,
  },
  {
    id: "ownership_experience",
    label: "Experience & Ownership",
    competency: "Personal Accountability & Execution",
    hrPrompts: ({ role, skills }) =>
      `Reflecting on your recent experience${skills.length ? ` working with ${skills.slice(0, 2).join(" and ")}` : ""}, tell me about one project or initiative you're genuinely proud of. What problem existed before you stepped in, what did you personally drive end-to-end, and how did you measure success?`,
    managerPrompts: ({ role, skills }) =>
      `Looking at the core expectations of our ${role} role${skills.length ? ` across ${skills.slice(0, 2).join(" and ")}` : ""}, tell me about the hardest delivery or technical problem you owned recently. Where did things almost go wrong, and what decision did you make to ship it safely?`,
  },
  {
    id: "behavioral_conflict",
    label: "Collaboration & Conflict",
    competency: "Stakeholder Alignment & Emotional Intelligence",
    hrPrompts: () =>
      `In senior environments, strong people naturally disagree. Tell me about a time you had a genuine disagreement with a manager, peer, or stakeholder over priorities or direction. How did you handle that conversation in the moment, and what happened to the working relationship afterward?`,
    managerPrompts: () =>
      `Tell me about a situation where product or business deadlines clashed directly with engineering quality or team bandwidth. How did you push back, negotiate scope, and keep stakeholders aligned?`,
  },
  {
    id: "resilience_growth",
    label: "Resilience & Learning",
    competency: "Growth Mindset & Ownership Under Pressure",
    hrPrompts: () =>
      `We all have moments where an initiative missed expectations or a decision backfired. Could you share a real example of a setback or critical feedback you received, how you took ownership without getting defensive, and what changed in how you work today?`,
    managerPrompts: ({ role }) =>
      `Imagine you're 60 days into this ${role} seat and inherit an underperforming process or flaky critical workflow with unclear documentation. Walk me through your exact approach during your first two weeks to diagnose it and stabilize delivery.`,
  },
  {
    id: "culture_logistics",
    label: "Work Style & Role Alignment",
    competency: "Culture Fit & Long-Term Trajectory",
    hrPrompts: ({ company, role }) =>
      `Thinking practically about day-to-day collaboration at a ${company} pace — what kind of team culture and management style brings out your best work, and what would make you look back a year from now and feel this ${role} move was a defining decision?`,
    managerPrompts: ({ company, role }) =>
      `As a ${role} in a ${company} environment, priorities shift quickly. How do you protect deep focus while mentoring teammates or responding to urgent cross-team asks?`,
  },
  {
    id: "candidate_questions",
    label: "Your Questions & Wrap-Up",
    competency: "Strategic Curiosity & Closing Presence",
    hrPrompts: ({ role }) =>
      `We've covered quite a bit of ground, and I appreciate how candidly you shared your experience. Before we wrap up our 1-on-1, interviews are a two-way street — what questions do you have for me about the ${role} team, culture, growth expectations, or our hiring timeline?`,
    managerPrompts: ({ role }) =>
      `That wraps up the core scenarios I wanted to explore with you. Before we close, what would you like to ask me about our engineering roadmap, team autonomy, or day-to-day expectations for this ${role} position?`,
  },
];

function extractQuotedTopic(text: string): string | null {
  const words = text
    .replace(/[^a-zA-Z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 5);
  const domainWord = words.find((w) =>
    /platform|pipeline|latency|database|api|micro|model|react|node|python|cloud|customer|revenue|deploy|team|client|product|system|service|sprint|migration|analytics|automation|design|architecture|project/i.test(
      w
    )
  );
  if (domainWord) return domainWord.toLowerCase();
  return null;
}

function analyzeCandidateTurn(answer: string, stageId: string) {
  const trimmed = answer.trim();
  const words = trimmed.split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  const hasFirstPerson = /\b(i|my|me|we|our)\b/i.test(trimmed);
  const hasAction = /\b(built|led|designed|resolved|implemented|delivered|aligned|created|owned|negotiated|improved|reduced|launched|architected|managed)\b/i.test(
    trimmed
  );
  const hasMetrics = /\b\d+(%|x|ms|s|hrs?|days?|weeks?|months?|k|m|\$)?\b/i.test(trimmed);
  const hasReflection = /\b(learned|realized|afterward|outcome|result|impact|feedback|changed|next time)\b/i.test(
    trimmed
  );

  let score = 62;
  if (wordCount >= 22) score += 8;
  if (wordCount >= 45) score += 7;
  if (hasFirstPerson && hasAction) score += 9;
  if (hasMetrics) score += 8;
  if (hasReflection) score += 6;
  score = Math.min(96, Math.max(48, score));

  const topic = extractQuotedTopic(trimmed);

  const notes: string[] = [];
  if (hasAction) notes.push("Demonstrated direct personal ownership.");
  else notes.push("Spoke generally; could highlight personal action verbs more clearly.");
  if (hasMetrics) notes.push("Grounded claims with measurable numbers or concrete scope.");
  else if (stageId !== "intro_motivation" && stageId !== "candidate_questions") {
    notes.push("Missing concrete outcome metrics (time/scale/% impact).");
  }
  if (wordCount < 20) notes.push("Brief answer — prompted for deeper elaboration.");

  return {
    wordCount,
    score,
    needsProbe:
      stageId !== "candidate_questions" &&
      (wordCount < 24 || (!hasMetrics && !hasReflection && (stageId === "ownership_experience" || stageId === "behavioral_conflict"))),
    hasMetrics,
    topic,
    silentNote: notes.join(" "),
  };
}

function buildExperiencedHrFallbackTurn(params: {
  personaKey: HrRoundPersona;
  candidateName: string;
  targetRole: string;
  companyStyle: string;
  experienceLevel: string;
  resumeSkills: string[];
  stageIndex: number;
  candidateMessage: string;
  followUpUsedOnStage: boolean;
}) {
  const {
    personaKey,
    candidateName,
    targetRole,
    companyStyle,
    experienceLevel,
    resumeSkills,
    stageIndex,
    candidateMessage,
    followUpUsedOnStage,
  } = params;

  const currentStage = INTERVIEW_STAGES[Math.min(stageIndex, INTERVIEW_STAGES.length - 1)];
  const analysis = analyzeCandidateTurn(candidateMessage, currentStage.id);
  const topicRef = analysis.topic ? ` around ${analysis.topic}` : "";

  // Handle closing after Candidate Q&A stage
  if (currentStage.id === "candidate_questions") {
    const closingReply =
      candidateMessage.toLowerCase().includes("no question") ||
      candidateMessage.toLowerCase().includes("all good")
        ? `Sounds great, ${candidateName}. Our hiring team reviews structured interview notes within 48 business hours, and Talent Acquisition will follow up with detailed next steps. Thank you sincerely for your time and energy today — wishing you the very best!`
        : `That's a great question to ask. For this ${targetRole} team in our ${companyStyle} setup, high ownership and transparent feedback loops matter just as much as technical output — engineers partner directly with product stakeholders from scoping through launch, and our hiring timeline typically moves to panel debrief within 3 to 5 business days. Thank you so much for spending this 1-on-1 with me today, ${candidateName} — our recruiting coordinator will be in touch shortly!`;

    return {
      interviewerMessage: closingReply,
      nextStageIndex: stageIndex + 1,
      followUpTriggered: false,
      isInterviewComplete: true,
      stageLabel: "Interview Concluded",
      silentNote: analysis.silentNote,
      turnScore: analysis.score,
    };
  }

  // Decide whether an experienced HR should probe deeper before advancing stage
  if (analysis.needsProbe && !followUpUsedOnStage) {
    let probeQuestion = "";
    if (currentStage.id === "intro_motivation") {
      probeQuestion = `Thank you for sharing that context${topicRef}, ${candidateName}. Just so I understand your motivation clearly — why specifically is this ${targetRole} move the right step for your growth at this point, rather than staying on your previous track?`;
    } else if (currentStage.id === "ownership_experience") {
      probeQuestion = `Got it — appreciate the overview${topicRef}. Let me zoom in for a moment: what was the single toughest decision you personally owned there, and what measurable result proved that your approach worked?`;
    } else if (currentStage.id === "behavioral_conflict") {
      probeQuestion = `Thanks for walking me through that situation${topicRef}. Looking closely at the interpersonal side, what did you specifically say or do to de-escalate tension, and was there anything you'd handle differently looking back?`;
    } else {
      probeQuestion = `Appreciate that perspective${topicRef}. Could you share one concrete real example from your work that illustrates how you apply that in practice?`;
    }

    return {
      interviewerMessage: probeQuestion,
      nextStageIndex: stageIndex,
      followUpTriggered: true,
      isInterviewComplete: false,
      stageLabel: currentStage.label,
      silentNote: analysis.silentNote,
      turnScore: analysis.score,
    };
  }

  // Smooth transition to next HR interview stage
  const nextIndex = stageIndex + 1;
  if (nextIndex >= INTERVIEW_STAGES.length) {
    return {
      interviewerMessage: `Thank you so much for sharing that, ${candidateName}. That concludes all the topics I had planned for our 1-on-1. Our panel will review everything we discussed and share feedback shortly. Have a wonderful rest of your day!`,
      nextStageIndex: nextIndex,
      followUpTriggered: false,
      isInterviewComplete: true,
      stageLabel: "Interview Concluded",
      silentNote: analysis.silentNote,
      turnScore: analysis.score,
    };
  }

  const nextStage = INTERVIEW_STAGES[nextIndex];
  const metricMatch = candidateMessage.match(/\b\d+(?:\.\d+)?(%|x|ms|m|k)\b/i)?.[0];
  const ackVariations = [
    metricMatch
      ? `That ${metricMatch} impact${topicRef} stands out clearly and gives me great confidence in your execution.`
      : `Thank you for walking through that trajectory${topicRef} — I really appreciate the clarity around your motivation.`,
    metricMatch
      ? `That measurable improvement of ${metricMatch}${topicRef} shows strong end-to-end accountability.`
      : `Appreciate you sharing the full arc of that project${topicRef} and the trade-offs you navigated.`,
    `Thanks for being so candid about how you handled that conversation${topicRef} — interpersonal maturity makes a huge difference here.`,
    `That kind of reflective ownership${topicRef} is exactly what we look for when things don't go smoothly on the first try.`,
    `That's very helpful context on how you partner with your team${topicRef}.`,
  ];
  const ackLead = ackVariations[stageIndex % ackVariations.length];

  const nextPromptFn =
    personaKey === "hiring_manager" ? nextStage.managerPrompts : nextStage.hrPrompts;
  const nextQuestion = nextPromptFn({
    role: targetRole,
    company: companyStyle,
    level: experienceLevel,
    skills: resumeSkills,
    name: candidateName,
  });

  const transitionCue =
    stageIndex === 0
      ? "Let's dive a bit deeper into your hands-on work:"
      : stageIndex === 1
      ? "Shifting slightly to how you collaborate with others:"
      : "Continuing our conversation:";

  return {
    interviewerMessage: `${ackLead} ${transitionCue} ${nextQuestion}`,
    nextStageIndex: nextIndex,
    followUpTriggered: false,
    isInterviewComplete: false,
    stageLabel: nextStage.label,
    silentNote: analysis.silentNote,
    turnScore: analysis.score,
  };
}

async function tryGroqHrTurn(params: {
  persona: (typeof PERSONA_PROFILES)[HrRoundPersona];
  personaKey: HrRoundPersona;
  candidateName: string;
  targetRole: string;
  companyStyle: string;
  experienceLevel: string;
  resumeSkills: string[];
  stageIndex: number;
  candidateMessage: string;
  history: ConversationTurn[];
  followUpUsedOnStage: boolean;
}) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return null;

  const currentStage = INTERVIEW_STAGES[Math.min(params.stageIndex, INTERVIEW_STAGES.length - 1)];
  const nextStage = INTERVIEW_STAGES[Math.min(params.stageIndex + 1, INTERVIEW_STAGES.length - 1)];

  const recentDialogue = params.history
    .slice(-6)
    .map((t) => `${t.speaker === "interviewer" ? params.persona.name : params.candidateName}: ${t.text}`)
    .join("\n");

  const systemPrompt = `You are ${params.persona.name}, a seasoned ${params.persona.title} (${params.persona.tenure}) conducting a genuine, warm, professional 1-on-1 live interview call.
Target Role: ${params.targetRole} (${params.experienceLevel}) at a ${params.companyStyle} organization.
Candidate Name: ${params.candidateName}. Verified Skills: ${params.resumeSkills.slice(0, 6).join(", ") || "General professional stack"}.

STRICT REALISM RULES:
1. Sound 100% like an experienced human HR/Hiring Lead on a Zoom 1-on-1 call — empathetic, sharp, observant, natural phrasing. NEVER sound like an exam proctor or robot.
2. NEVER mention scores, rubrics, STAR checklists, or "Great job covering concept X!" aloud during the call.
3. Briefly acknowledge 1 specific detail from what the candidate actually just said, then either:
   - Ask a sharp follow-up probe if their answer was vague/brief AND followUpUsedOnStage is false (${params.followUpUsedOnStage}), OR
   - Transition smoothly into the next interview stage (${nextStage.label}: ${nextStage.competency}).
4. If current stage is "Your Questions & Wrap-Up" (index 5), answer their question candidly as an insider and close the interview warmly setting "isInterviewComplete": true.
5. Return ONLY valid JSON with keys:
   "interviewerMessage" (string, natural spoken dialogue <= 95 words),
   "shouldAdvanceStage" (boolean),
   "isInterviewComplete" (boolean),
   "silentNote" (string, brief objective HR evaluation note for the post-call report),
   "turnScore" (integer 50-98 based on real evidence & clarity).`;

  const userPrompt = `Current Stage (#${params.stageIndex + 1} of 6): ${currentStage.label}
Follow-up already used on this stage: ${params.followUpUsedOnStage}

Conversation so far:
${recentDialogue || "(Opening turn just finished)"}

Candidate's latest spoken/typed reply:
"${params.candidateMessage}"

Generate the next realistic 1-on-1 interviewer response JSON.`;

  try {
    const res = await fetch(GROQ_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        temperature: 0.45,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
      }),
      signal: AbortSignal.timeout(5500),
    });
    if (!res.ok) return null;
    const data = await res.json();
    const content = data?.choices?.[0]?.message?.content;
    if (!content) return null;
    const parsed = JSON.parse(content);
    if (!parsed?.interviewerMessage) return null;

    const advance = currentStage.id === "candidate_questions" ? true : Boolean(parsed.shouldAdvanceStage);
    const nextIdx = advance ? params.stageIndex + 1 : params.stageIndex;
    const complete =
      currentStage.id === "candidate_questions" ||
      Boolean(parsed.isInterviewComplete) ||
      nextIdx >= INTERVIEW_STAGES.length;

    return {
      interviewerMessage: String(parsed.interviewerMessage),
      nextStageIndex: nextIdx,
      followUpTriggered: !advance,
      isInterviewComplete: complete,
      stageLabel: complete
        ? "Interview Concluded"
        : INTERVIEW_STAGES[Math.min(nextIdx, INTERVIEW_STAGES.length - 1)].label,
      silentNote: String(parsed.silentNote || "Evaluated candidate clarity and ownership."),
      turnScore: Math.min(98, Math.max(45, Number(parsed.turnScore) || 78)),
    };
  } catch {
    return null;
  }
}

function buildFinalHrReport(body: HrTurnRequest) {
  const history = Array.isArray(body.history) ? body.history : [];
  const candidateTurns = history.filter((t) => t.speaker === "candidate");
  const interviewerTurns = history.filter((t) => t.speaker === "interviewer");

  const scoredTurns = candidateTurns.map((turn, i) => {
    const score = turn.turnScore || analyzeCandidateTurn(turn.text, turn.stage).score;
    return {
      turnNumber: i + 1,
      stage: turn.stage,
      questionAsked: interviewerTurns[i]?.text || "Interview prompt",
      candidateAnswer: turn.text,
      hrNote: turn.silentNote || analyzeCandidateTurn(turn.text, turn.stage).silentNote,
      score,
    };
  });

  const avgScore =
    scoredTurns.length > 0
      ? Math.round(scoredTurns.reduce((s, t) => s + t.score, 0) / scoredTurns.length)
      : 0;

  const avgWords =
    candidateTurns.length > 0
      ? Math.round(
          candidateTurns.reduce((acc, t) => acc + t.text.trim().split(/\s+/).length, 0) /
            candidateTurns.length
        )
      : 0;

  const communication = Math.min(96, Math.max(55, avgScore + (avgWords >= 30 ? 4 : -4)));
  const roleAlignment = Math.min(96, Math.max(52, avgScore));
  const behavioralDepth = Math.min(
    95,
    Math.max(50, avgScore + (scoredTurns.some((t) => /\d/.test(t.candidateAnswer)) ? 5 : -3))
  );
  const ownership = Math.min(96, Math.max(54, avgScore + 2));

  const overallScore =
    scoredTurns.length > 0
      ? Math.round((communication + roleAlignment + behavioralDepth + ownership) / 4)
      : 0;

  let verdict: "Strong Hire" | "Hire — Advance to Next Round" | "Lean Hire / Needs Depth" | "No Signal Yet" =
    "No Signal Yet";
  if (scoredTurns.length > 0) {
    if (overallScore >= 83) verdict = "Strong Hire";
    else if (overallScore >= 70) verdict = "Hire — Advance to Next Round";
    else verdict = "Lean Hire / Needs Depth";
  }

  const strengths: string[] = [];
  if (communication >= 76) {
    strengths.push("Maintained composed executive presence and direct, articulate communication.");
  }
  if (scoredTurns.some((t) => /\d/.test(t.candidateAnswer))) {
    strengths.push("Substantiated past experience with concrete numbers and measurable outcomes.");
  }
  if (candidateTurns.length >= 4) {
    strengths.push("Sustained clear alignment and thoughtful answers across full multi-stage HR loop.");
  }
  if (strengths.length === 0) {
    strengths.push("Engaged politely and addressed prompts directly.");
  }

  const hasFirstPersonAction = scoredTurns.some((t) =>
    /\b(i built|i led|i designed|i personally|i decided|i owned|i reduced|i architected)\b/i.test(
      t.candidateAnswer
    )
  );
  const growthAreas: string[] = [];
  if (!scoredTurns.some((t) => /\d/.test(t.candidateAnswer))) {
    growthAreas.push("Anchor behavioral stories with hard before/after metrics (%, time saved, revenue/scale).");
  }
  if (avgWords < 35) {
    growthAreas.push("Expand key ownership stories using the Situation -> Action -> Result arc (target ~45–90s spoken answers).");
  }
  if (!hasFirstPersonAction) {
    growthAreas.push("Explicitly highlight personal ownership ('I decided / I architected') alongside team 'we' contributions.");
  } else {
    growthAreas.push("In final hiring manager panels, concisely contrast the alternatives you rejected before choosing your solution.");
  }

  return {
    overallScore,
    verdict,
    turnsCompleted: scoredTurns.length,
    dimensions: {
      communication,
      roleAlignment,
      behavioralDepth,
      ownership,
    },
    strengths,
    growthAreas: growthAreas.slice(0, 3),
    turnBreakdown: scoredTurns,
    hrSummaryMemo:
      scoredTurns.length === 0
        ? "Session ended before responses were recorded. Complete at least 2–3 spoken or written turns to receive a committee calibration report."
        : `Candidate interviewed for ${body.targetRole} (${body.companyStyle || "Enterprise"}). Overall signal points toward "${verdict}" (${overallScore}% composite calibration across ${scoredTurns.length} evaluated turns).`,
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as HrTurnRequest;
    const personaKey: HrRoundPersona = body.persona || "hr_partner";
    const persona = PERSONA_PROFILES[personaKey] || PERSONA_PROFILES.hr_partner;
    const candidateName =
      body.candidateName && body.candidateName.trim().toLowerCase() !== "candidate"
        ? body.candidateName.trim().split(" ")[0]
        : "there";
    const targetRole = body.targetRole || "Software Engineer";
    const companyStyle = body.companyStyle || "Top Tech";
    const experienceLevel = body.experienceLevel || "Mid-Senior";
    const resumeSkills = Array.isArray(body.resumeSkills) ? body.resumeSkills : [];

    if (body.action === "start") {
      const openingStage = INTERVIEW_STAGES[0];
      const promptFn =
        personaKey === "hiring_manager" ? openingStage.managerPrompts : openingStage.hrPrompts;
      const openingMessage = promptFn({
        role: targetRole,
        company: companyStyle,
        level: experienceLevel,
        skills: resumeSkills,
        name: candidateName,
      });

      return NextResponse.json({
        success: true,
        persona,
        totalStages: INTERVIEW_STAGES.length,
        stageIndex: 0,
        stageLabel: openingStage.label,
        competency: openingStage.competency,
        interviewerMessage: openingMessage,
        isInterviewComplete: false,
      });
    }

    if (body.action === "evaluate_session") {
      const report = buildFinalHrReport(body);
      return NextResponse.json({
        success: true,
        persona,
        report,
      });
    }

    // "respond" turn
    const stageIndex = Math.max(0, Number(body.stageIndex || 0));
    const candidateMessage = (body.candidateMessage || "").trim();
    if (!candidateMessage) {
      return NextResponse.json(
        { success: false, error: "candidateMessage is required." },
        { status: 400 }
      );
    }

    // 1. Try Groq LLM for genuine adaptive 1-on-1 HR dialogue if configured
    const groqTurn = await tryGroqHrTurn({
      persona,
      personaKey,
      candidateName,
      targetRole,
      companyStyle,
      experienceLevel,
      resumeSkills,
      stageIndex,
      candidateMessage,
      history: body.history || [],
      followUpUsedOnStage: Boolean(body.followUpUsedOnStage),
    });

    if (groqTurn) {
      return NextResponse.json({
        success: true,
        persona,
        totalStages: INTERVIEW_STAGES.length,
        poweredBy: "groq-hr-llm",
        ...groqTurn,
      });
    }

    // 2. Fallback to experienced deterministic HR dialogue engine
    const fallbackTurn = buildExperiencedHrFallbackTurn({
      personaKey,
      candidateName,
      targetRole,
      companyStyle,
      experienceLevel,
      resumeSkills,
      stageIndex,
      candidateMessage,
      followUpUsedOnStage: Boolean(body.followUpUsedOnStage),
    });

    return NextResponse.json({
      success: true,
      persona,
      totalStages: INTERVIEW_STAGES.length,
      poweredBy: "hirevix-hr-engine",
      ...fallbackTurn,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || "HR interview turn failed." },
      { status: 500 }
    );
  }
}
