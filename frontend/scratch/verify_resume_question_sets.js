// Verification script for Resume-Driven Question Generation (Part C)
const { generateResumeQuestionBank } = require("../src/lib/utils/interviewQuestionGenerator");

const resumeCandidateA = {
  personalInfo: { name: "Sarah Jenkins", title: "Principal Cloud Solutions Architect" },
  skills: { technical: ["Kubernetes", "AWS Lambda", "Terraform", "Go"] },
  projects: [
    { title: "Multi-Region K8s Failover", tech: ["Kubernetes", "Istio", "Go"], description: "Automated 99.999% uptime failover pipeline" }
  ],
  experience: [
    { company: "Cloudflare", role: "Staff DevOps Engineer" }
  ]
};

const resumeCandidateB = {
  personalInfo: { name: "Marcus Vance", title: "Senior AI & Machine Learning Scientist" },
  skills: { technical: ["PyTorch", "LLMs", "RAG", "Vector DBs"] },
  projects: [
    { title: "Enterprise RAG Pipeline", tech: ["PyTorch", "Qdrant", "FastAPI"], description: "Sub-50ms vector similarity search over 10M docs" }
  ],
  experience: [
    { company: "Anthropic", role: "Research Scientist" }
  ]
};

console.log("=== VERIFYING RESUME-DRIVEN QUESTION GENERATION ===");

const bankA = generateResumeQuestionBank(resumeCandidateA);
const bankB = generateResumeQuestionBank(resumeCandidateB);

console.log("\n--- CANDIDATE A ---");
console.log("Name:", bankA.candidateName);
console.log("Role:", bankA.candidateRole);
console.log("Set 1 Question 1:", bankA.sets[0].questions[0].question);
console.log("Set 2 Question 1:", bankA.sets[1].questions[0].question);

console.log("\n--- CANDIDATE B ---");
console.log("Name:", bankB.candidateName);
console.log("Role:", bankB.candidateRole);
console.log("Set 1 Question 1:", bankB.sets[0].questions[0].question);
console.log("Set 2 Question 1:", bankB.sets[1].questions[0].question);

const isDistinctName = bankA.candidateName !== bankB.candidateName;
const isDistinctQuestion = bankA.sets[0].questions[0].question !== bankB.sets[0].questions[0].question;

console.log("\nVERIFICATION RESULT:");
console.log("Distinct Candidates?", isDistinctName ? "✅ PASSED" : "❌ FAILED");
console.log("Distinct Resume Questions?", isDistinctQuestion ? "✅ PASSED" : "❌ FAILED");
