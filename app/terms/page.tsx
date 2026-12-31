import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/legal-page";

export const metadata: Metadata = { title: "Terms of Service", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      sections={[
        { heading: "Using adesanya", body: "By creating an account or buying, you accept these terms. You must be old enough to enter a contract where you live." },
        { heading: "Your account", body: "Keep your password private. You are responsible for activity on your account." },
        { heading: "Products", body: "We sell digital goods such as keys, gift cards and subscriptions. Check region, platform and expiry details before buying." },
        { heading: "Prices and discounts", body: "Prices are in US dollars. Discount codes may expire or have usage limits, and cannot be exchanged for cash." },
        { heading: "Payment", body: "You pay with ETH or USDC through MetaMask. A crypto quote is valid for a limited time. Network fees are yours, and blockchain transfers cannot be reversed by us." },
        { heading: "Delivery", body: "After your payment is confirmed, codes are sent by email and listed in your profile. Delivery can be delayed by the network or by stock." },
        { heading: "Refunds", body: "Revealed codes cannot be refunded. If a code does not work or cannot be supplied, contact support with your order ID so we can replace or refund it. Your legal rights are not affected." },
        { heading: "Acceptable use", body: "Do not commit fraud, attack the service, resell stolen goods or break the rules of the platforms where codes are redeemed." },
        { heading: "Changes", body: "We may update these terms. The version in force when you order applies to that order." },
      ]}
    />
  );
}
