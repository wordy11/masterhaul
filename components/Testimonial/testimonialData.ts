import image1 from "@/public/images/user/user-01.png";
import image2 from "@/public/images/user/user-02.png";
import { Testimonial } from "@/types/testimonial";

export const testimonialData: Testimonial[] = [
  {
    id: 1,
    name: "Marcus Vance",
    designation: "Director of Global Operations",
    image: image1,
    content:
      "Transitioning our mid-transit routing systems to this infrastructure dropped our port terminal delays to zero. The telemetry logs are cryptographically unassailable, giving us total structural integrity over high-value freight lines.",
  },
  {
    id: 2,
    name: "Elena Rostova",
    designation: "Head of Supply Chain Security",
    image: image2,
    content:
      "The automatic manifest compilation system entirely eliminated cross-border friction. Having localized secure storage triggers on our active container hardware ensures full tactical control from extraction to deep harbor terminal drops.",
  },
  {
    id: 3,
    name: "Kasen Mwangi",
    designation: "Principal Customs Architect",
    image: image1,
    content:
      "We stress-tested the encrypted manifest protocols during a massive supply-chain reroute across sovereign ports. The rotating cryptographic verification tokens validated instantly at terminal checkpoints, preserving cold-chain parameters.",
  },
  {
    id: 4,
    name: "Siddharth Nair",
    designation: "Logistics Risk Analyst",
    image: image2,
    content:
      "The anti-tamper telemetry framework provides immediate, zero-lag visibility into container vulnerabilities. Real-time atmospheric metrics and automated memory zeroization guards our tactical manifests from hardware intercept risks.",
  },
];