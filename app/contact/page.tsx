import type { Metadata } from "next";
import PolicyPage from "@/components/website/PolicyPage";

export const metadata: Metadata = {
  title: "Contact Us | Cab Safars",
  description: "Contact Cab Safars support.",
};

const sections = [
  { title: "Customer Support", content: `Email: cabsaffars@gmail.com
Phone / WhatsApp: +91 95746 16765, +91 78200 74874
Support hours: Monday to Saturday, 10:00 AM – 7:00 PM IST` },
  { title: "Business Details", content: `Business name: Cab Saffars (Cab Safars)
Address: Bapunagar, Ahmedabad, Gujarat, India` },
  { title: "Payments & Refunds", content: `For payment or refund queries, email us with your registered mobile number and the Razorpay payment ID. See our Refund & Cancellation Policy for details.` },
];

export default function ContactPage() {
  return <PolicyPage title="Contact Us" intro="We are happy to help with your account, trips, Premium subscription or payments." sections={sections} />;
}
