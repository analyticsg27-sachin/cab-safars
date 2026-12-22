import type { Metadata } from "next";
import PolicyPage from "@/components/website/PolicyPage";

export const metadata: Metadata = {
  title: "About Us | Cab Safars",
  description: "About Cab Safars, the trip marketplace for drivers and trip providers.",
};

const sections = [
  { title: "Who we are", content: `Cab Safars is a person-transport marketplace that connects trip providers (vendors) who post trips with drivers who want to fill their empty seats and return journeys.` },
  { title: "What we offer", content: `• Trip providers post trips with route, date and time.
• Drivers find nearby and on-route trips and contact the provider directly.
• Premium Monthly (₹199 / 30 days) unlocks contact details, Smart Route matching and priority listing.` },
  { title: "Contact", content: `Email: cabsaffars@gmail.com
Phone / WhatsApp: +91 95746 16765, +91 78200 74874` },
];

export default function AboutPage() {
  return <PolicyPage title="About Cab Safars" intro="Connecting drivers and trip providers across India." sections={sections} />;
}
