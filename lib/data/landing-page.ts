import type {
  FaqItem, Feature, MarketplaceStat, NavLink, NftPack, ProcessStep,
  RoadmapMilestone, SocialLink, Testimonial,
} from "@/types/marketplace";

export const navLinks: NavLink[] = [
  { label: "Explore", href: "/shop" },
  { label: "Roadmap", href: "/roadmap" },
  { label: "FAQ", href: "/faq" },
];

export const socialLinks: SocialLink[] = [
  { id: "discord", label: "adesanya on Discord", href: "https://discord.com" },
  { id: "x", label: "adesanya on X", href: "https://x.com" },
  { id: "instagram", label: "adesanya on Instagram", href: "https://instagram.com" },
  { id: "youtube", label: "adesanya on YouTube", href: "https://youtube.com" },
];

/** Demo data – not live blockchain information. */
export const demoStats: MarketplaceStat[] = [
  { id: "holders", label: "Happy Customers", value: "2.4M", icon: "users", tone: "pink", image: "/images/icons/people.png" },
  { id: "minted", label: "Verified Accounts", value: "154k+", icon: "image", tone: "blue", image: "/images/icons/contact.png" },
  { id: "community", label: "Community Members", value: "24,891", icon: "discord", tone: "green", image: "/images/icons/discord.png" },
  { id: "packs", label: "Packs Released", value: "100+", icon: "shield", tone: "pink", image: "/images/icons/shield.png" },
];

export const demoPacks: NftPack[] = [
  {
    id: "legends", name: "adesanya Legends Pack", badge: "Legendary", supply: 10000, priceSol: 2.5, tone: "pink",
    rarities: [{ tier: "Legendary", chance: 2 }, { tier: "Epic", chance: 8 }, { tier: "Rare", chance: 20 }, { tier: "Common", chance: 70 }], image: "/images/packs/battlefield.webp"
  },
  {
    id: "chaos", name: "Chaos Pack", badge: "Epic", supply: 5000, priceSol: 1.2, tone: "blue",
    rarities: [{ tier: "Epic", chance: 5 }, { tier: "Rare", chance: 15 }, { tier: "Common", chance: 80 }], image: "/images/packs/cod.png"
  },
  {
    id: "lucky", name: "Lucky Pack", badge: "Rare", supply: 2500, priceSol: 0.6, tone: "green",
    rarities: [{ tier: "Rare", chance: 10 }, { tier: "Uncommon", chance: 25 }, { tier: "Common", chance: 65 }], image: "/images/packs/csgo.jpg"
  },
  {
    id: "starter", name: "Starter Pack", badge: "Common", supply: 1000, priceSol: 0.2, tone: "neutral",
    rarities: [{ tier: "Uncommon", chance: 30 }, { tier: "Common", chance: 70 }], image: "/images/packs/gta-vi.jpg"
  },
  {
    id: "test-2", name: "Starter Pack", badge: "Common", supply: 1000, priceSol: 0.2, tone: "neutral",
    rarities: [{ tier: "Uncommon", chance: 30 }, { tier: "Common", chance: 70 }], image: "/images/packs/clash-royal.jpg"
  },
];

export const demoAccPacks: NftPack[] = [
  {
    id: "legends", name: "adesanya Legends Pack", badge: "Legendary", supply: 10000, priceSol: 2.5, tone: "pink",
    rarities: [{ tier: "Legendary", chance: 2 }, { tier: "Epic", chance: 8 }, { tier: "Rare", chance: 20 }, { tier: "Common", chance: 70 }], image: "/images/packs/apple-music.jpeg"
  },
  {
    id: "chaos", name: "Chaos Pack", badge: "Epic", supply: 5000, priceSol: 1.2, tone: "blue",
    rarities: [{ tier: "Epic", chance: 5 }, { tier: "Rare", chance: 15 }, { tier: "Common", chance: 80 }], image: "/images/packs/spotify.jpg"
  },
  {
    id: "lucky", name: "Lucky Pack", badge: "Rare", supply: 2500, priceSol: 0.6, tone: "green",
    rarities: [{ tier: "Rare", chance: 10 }, { tier: "Uncommon", chance: 25 }, { tier: "Common", chance: 65 }], image: "/images/packs/playstation.webp"
  },
  {
    id: "starter", name: "Starter Pack", badge: "Common", supply: 1000, priceSol: 0.2, tone: "neutral",
    rarities: [{ tier: "Uncommon", chance: 30 }, { tier: "Common", chance: 70 }], image: "/images/packs/netflix.webp"
  },
  {
    id: "test-2", name: "Starter Pack", badge: "Common", supply: 1000, priceSol: 0.2, tone: "neutral",
    rarities: [{ tier: "Uncommon", chance: 30 }, { tier: "Common", chance: 70 }], image: "/images/packs/youtube.png"
  },
];

export const features: Feature[] = [
  { id: "exclusive", title: "Exclusive Packs", description: "Limited edition drops", icon: "gift", image: "/images/icons/people.png" },
  { id: "community", title: "Community Driven", description: "Real holders. Real power.", icon: "users", image: "/images/icons/shield.png" },
  { id: "play", title: "Play & Earn", description: "More than just collectibles.", icon: "gamepad", image: "/images/icons/discord.png" },
  { id: "secure", title: "Secure & Transparent", description: "Built on Solana.", icon: "shield", image: "/images/icons/contact.png" },
];

export const steps: ProcessStep[] = [
  { id: "wallet", title: "Connect Wallet", description: "Link your wallet in seconds. It’s safe and easy. choose your favorite network or wallet", icon: "wallet", tone: "pink", image: "/images/branding/connect-wallet.png" },
  { id: "choose", title: "Choose a Pack", description: "Pick your favorite pack and make it yours with any prefer crypto currency", icon: "package", tone: "blue", image: "/images/branding/road-map-3.png" },
  { id: "reveal", title: "Reveal Your Collectible", description: "Open your pack and enjoy your account or gift it to a favorite person", icon: "sparkles", tone: "green", image: "/images/branding/road-map-1.png" },
];

export const milestones: RoadmapMilestone[] = [
  { id: "shop", title: "Digital goods shop", description: "Accounts, keys and gift cards from a live catalog.", status: "completed", icon: "package", tone: "pink", image: "/images/packs/cod.png" },
  { id: "pay", title: "MetaMask checkout", description: "ETH and USDC payments, tested on testnet.", status: "completed", icon: "wallet", tone: "pink", image: "/images/packs/cod.png" },
  { id: "acc", title: "Accounts and basket", description: "Order history, discount codes and multi-item checkout.", status: "completed", icon: "users", tone: "pink", image: "/images/packs/cod.png" },
  { id: "main", title: "Mainnet launch", description: "Security review and real-money payments.", status: "in-progress", icon: "rocket", tone: "pink", image: "/images/packs/cod.png" },
  { id: "more", title: "Reviews and more options", description: "Buyer reviews and more payment networks.", status: "upcoming", icon: "sparkles", tone: "pink", image: "/images/packs/cod.png" },
];

/** Fictional demonstration testimonials – replace with verified ones before launch. */
export const testimonials: Testimonial[] = [
  { id: "t1", name: "Demo Holder One", handle: "@demo_holder_1", quote: "The pack reveal feels great and the community is genuinely fun.", rating: 5, tone: "pink" },
  { id: "t2", name: "Demo Holder Two", handle: "@demo_holder_2", quote: "Clean experience from start to finish. Excited for the game.", rating: 5, tone: "blue" },
  { id: "t3", name: "Demo Holder Three", handle: "@demo_holder_3", quote: "Love the art style. The Chaos Pack is my favorite so far.", rating: 4, tone: "green" },
];

export const faqs: FaqItem[] = [
  { id: "buy", question: "How do I buy?", answer: "Create an account, add products to your basket, connect MetaMask and confirm the payment." },
  { id: "pay", question: "What can I pay with?", answer: "ETH, or USDC where the network supports it, through MetaMask." },
  { id: "get", question: "How do I receive my purchase?", answer: "After the payment is confirmed, your code is emailed to you and listed in your profile." },
  { id: "code", question: "Where do I enter a discount code?", answer: "In the basket, before you continue to payment." },
  { id: "refund", question: "Can I get a refund?", answer: "Revealed codes can’t be refunded. Read the terms on each product before paying." },
  { id: "safe", question: "Do you need my seed phrase?", answer: "No. Never share your seed phrase or private keys with anyone." },
];
