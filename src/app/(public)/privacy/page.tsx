import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/public/legal-page";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Privacy Policy" };

const sections: LegalSection[] = [
  {
    title: "What we store",
    text: [
      "Your account holds your name, email, mobile number and, if you add one, a profile picture. If you use a password, we keep only a protected version that cannot be read back.",
      "Each pickup request holds its address, area, dates, categories, weights, notes, pictures and fee.",
      "For payments we keep the amount, status, method and transaction IDs. Card and mobile banking details are entered at SSLCommerz and never reach us.",
    ],
  },
  {
    title: "Who can see it",
    text: [
      "You see your own requests and payments. Our admins see all requests. An operator sees only the requests assigned to them, including your name, number and pickup address.",
    ],
  },
  {
    title: "Services we use",
    text: [
      "SSLCommerz handles payments. Google handles login if you choose it. Cloudinary stores uploaded pictures. We send each of them only what it needs.",
      "The recycling assistant runs on Google Gemini. Your messages go there to be answered, and we do not save them. Please do not write personal details in the chat.",
    ],
  },
  {
    title: "Cookies",
    text: ["We use cookies to keep you logged in. We do not use advertising cookies."],
  },
  {
    title: "Your choices",
    text: [
      `You can change your name, number and picture in your profile. To get a copy of your data or have your account removed, write to ${site.email}. We may keep payment records where the law asks for them.`,
    ],
  },
];

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" updated="23 December 2026" sections={sections} />;
}
