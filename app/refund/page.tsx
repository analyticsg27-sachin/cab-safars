import type { Metadata } from "next";
import PolicyPage from "@/components/website/PolicyPage";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy | Cab Safars",
  description: "Refund and cancellation policy for Cab Safars Premium subscriptions.",
};

const sections = [
  { title: "1. What you pay for", content: `Cab Safars offers an optional Premium subscription (currently Premium Monthly, ₹199 for 30 days). Premium unlocks features such as viewing contact details, Smart Route matching and priority listing. Payments are processed securely by Razorpay.` },
  { title: "2. Cancellation", content: `Premium is a one-time payment for a fixed period and does not renew automatically. You can stop using Premium at any time; it simply expires at the end of the paid period. No cancellation fee is charged.` },
  { title: "3. Refunds", content: `Because Premium features are activated immediately after payment, the subscription fee is non-refundable once Premium has been activated on your account.

You are eligible for a full refund if:
• your payment was deducted but Premium was not activated on your account,
• you were charged twice for the same subscription, or
• the payment failed but the amount was debited from your bank.` },
  { title: "4. How to request a refund", content: `Email cabsaffars@gmail.com within 7 days of the payment with your registered mobile number, the payment date and the Razorpay payment ID or UPI reference. We will review and respond within 2 working days.` },
  { title: "5. Refund timeline", content: `Approved refunds are issued to the original payment method within 5–7 working days. The time taken for the amount to reflect in your account depends on your bank or payment provider.

Failed payments that were debited are usually reversed automatically by your bank within 5–7 working days.` },
  { title: "6. Services", content: `Cab Safars is a technology platform connecting trip providers and drivers. Trips themselves are arranged directly between users; Cab Safars does not collect trip fares and is not responsible for refunds of payments made between users.` },
];

export default function RefundPage() {
  return <PolicyPage title="Refund & Cancellation Policy" intro="This policy explains how cancellations and refunds work for payments made on Cab Safars." sections={sections} />;
}
