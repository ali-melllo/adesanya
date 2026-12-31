import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/legal-page";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      sections={[
        { heading: "What we collect", body: "Username, a hashed password, delivery email, wallet address, order history and transaction hashes. Your IP address is used to limit abuse." },
        { heading: "Why we use it", body: "To run your account, verify payments, deliver purchases, prevent fraud and answer support requests." },
        { heading: "Public blockchain", body: "Transactions and wallet addresses are public on the blockchain and cannot be erased by us." },
        { heading: "Who processes it", body: "Supabase stores our data, Resend sends delivery emails, and blockchain providers verify payments. MetaMask has its own privacy policy." },
        { heading: "Cookies and storage", body: "A session cookie keeps you logged in. Your basket and preferences are saved in your browser." },
        { heading: "Retention", body: "We keep account and order records while your account exists and as long as the law requires." },
        { heading: "Your rights", body: "You can ask to see, correct or delete your data by contacting support. Some order records may have to be kept." },
        { heading: "Security", body: "Passwords are hashed and database access is restricted. No system is perfectly secure." },
      ]}
    />
  );
}
