import type { AIRecommendation, DigitalTwinSnapshot, ExecutiveAction, Metric } from "./api";

export const mockMetrics: Metric[] = [
  { id: "m1", label: "Reliability Score", value: 87, unit: "%", delta: 4.2, trend: "up" },
  { id: "m2", label: "Tasks Verified", value: 342, delta: 12.1, trend: "up" },
  { id: "m3", label: "Open Escalations", value: 6, delta: -18.0, trend: "down" },
  { id: "m4", label: "Avg. Review Time", value: 3.4, unit: "hrs", delta: -6.5, trend: "down" },
  { id: "m5", label: "SOP Adherence", value: 94, unit: "%", delta: 1.8, trend: "up" },
  { id: "m6", label: "Active Workflows", value: 21, delta: 0, trend: "flat" },
];

export const mockRecommendations: AIRecommendation[] = [
  {
    id: "r1",
    title: "Reassign 4 overdue evidence reviews in Logistics",
    rationale: "Reviewer backlog exceeds 48h SLA; reassigning to 2 available reviewers clears queue by EOD.",
    impact: "high",
    department: "Logistics",
  },
  {
    id: "r2",
    title: "Escalate recurring checklist failure in Onboarding SOP",
    rationale: "Step 'ID verification' has failed evidence review 5 times this week across 3 members.",
    impact: "high",
    department: "HR",
  },
  {
    id: "r3",
    title: "Promote draft playbook 'Vendor Escalation v2' to active",
    rationale: "Shadow-run for 9 days with 96% success rate against the current live playbook.",
    impact: "medium",
    department: "Procurement",
  },
];

export const mockDigitalTwin: DigitalTwinSnapshot = {
  reliabilityScore: 87,
  openEscalations: 6,
  activeWorkflows: 21,
  departments: [
    { name: "Operations", health: 91 },
    { name: "Logistics", health: 74 },
    { name: "HR", health: 82 },
    { name: "Procurement", health: 95 },
    { name: "Finance", health: 88 },
  ],
};

export const mockExecutiveActions: ExecutiveAction[] = [
  { id: "a1", title: "Approve revised SOP for cold-chain handling", source: "review", priority: "high", dueDate: "Today", status: "pending" },
  { id: "a2", title: "Decision from Ops sync: reduce QC sampling to 1-in-10", source: "meeting", priority: "medium", dueDate: "Tomorrow", status: "pending" },
  { id: "a3", title: "Escalation: repeated missed evidence in Night Shift", source: "escalation", priority: "high", dueDate: "Today", status: "in_progress" },
  { id: "a4", title: "AI flagged: playbook drift in Vendor Onboarding", source: "ai", priority: "low", dueDate: "This week", status: "pending" },
];
