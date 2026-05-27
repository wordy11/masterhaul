import { FAQ } from "@/types/faq";

const faqData: FAQ[] = [
  {
    id: 1,
    quest: "How are mid-transit route overrides authenticated?",
    ans: "All tactical route adjustments require high-grade verification tokens. Instructions must originate from verified terminal control panels, signed with isolated asymmetric keys, preventing intercept manipulations or external spoofing vectors.",
  },
  {
    id: 2,
    quest: "What happens if a hardware telemetry unit loses connection?",
    ans: "Our tracking modules communicate across redundant mesh frequencies. If cellular and standard data paths go dark, the lock matrices toggle back to secure automated protocols, logging coordinate metrics locally while deploying alert updates through high-orbit transponders.",
  },
  {
    id: 3,
    quest: "Are border and harbor manifests automatically generated?",
    ans: "Yes. The system parses structural container freight parameters directly into verified clearing structures. These match regional customs requirements instantly, lowering terminal friction without printing visible physical trail footprints.",
  },
];

export default faqData;