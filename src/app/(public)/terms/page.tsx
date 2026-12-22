import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/public/legal-page";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Terms and Conditions" };

const sections: LegalSection[] = [
  {
    title: "Your account",
    text: [
      "Give a correct name, email and mobile number, and keep your password to yourself. You are responsible for requests made from your account.",
    ],
  },
  {
    title: "Requesting a pickup",
    text: [
      "You can request a pickup in any area listed on this website. A request is confirmed once an admin approves it. We may reject a request, and we then tell you why.",
      "You can cancel for free until the waste is collected.",
    ],
  },
  {
    title: "What you hand over",
    text: [
      "Hand over only the categories you selected, kept apart from each other. Do not include medical waste, chemicals or anything that could explode. The operator may refuse items that are unsafe.",
    ],
  },
  {
    title: "Fees and payment",
    text: [
      "The fee shown when you book is an estimate. The final fee is the weight recorded at collection, multiplied by the price of each category on the day you booked.",
      "Payment is due after collection and goes through SSLCommerz. If you are charged twice for one request, we refund the second payment.",
    ],
  },
  {
    title: "Recycling",
    text: [
      "We sort what we collect and record the recyclable and non-recyclable weight. Not everything can be recycled.",
    ],
  },
  {
    title: "Contact",
    text: [`Questions about these terms: ${site.email} or ${site.phone}.`],
  },
];

export default function TermsPage() {
  return <LegalPage title="Terms and Conditions" updated="23 December 2026" sections={sections} />;
}
