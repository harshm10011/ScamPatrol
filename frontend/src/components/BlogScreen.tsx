import React, { useState } from 'react';
import { 
  ShieldAlert, BookOpen, AlertTriangle, CheckCircle2, ArrowRight, 
  Search, PhoneCall, Zap, PackageCheck, Eye, Sparkles,
  TrendingUp, QrCode, Smartphone, Video, CreditCard, Lock, ShieldX, AlertOctagon
} from 'lucide-react';

interface Article {
  id: string;
  category: string;
  tag: string;
  tagColor: string;
  title: string;
  headline: string;
  readTime: string;
  icon: any;
  date: string;
  summary: string;
  anatomy: {
    hook: string;
    psychologicalTrigger: string;
    scammerTactic: string;
    fatalMistake: string;
  };
  redFlags: string[];
  goldenRule: string;
  realCaseStudy: string;
}

const ARTICLES: Article[] = [
  {
    id: 'digital-arrest',
    category: 'IMPERSONATION',
    tag: 'CRITICAL ALERT',
    tagColor: 'bg-red-500 text-white',
    title: 'The "Digital Arrest" Trap: How Fake Police Fleece Millions Over Skype',
    headline: 'Real CBI, Police, and Customs officers NEVER place citizens under "Digital Arrest" via video calls.',
    readTime: '4 min read',
    icon: ShieldAlert,
    date: 'November 2025',
    summary: 'Scammers posing as CBI officers, Mumbai Police, or Supreme Court judges force victims to stay on video call 24/7 in a fake police setup, threatening immediate arrest unless funds are transferred to an "RBI verification escrow".',
    anatomy: {
      hook: 'An automated IVR call claiming "Your Aadhaar ID is linked to 14 illegal SIMs and a money laundering parcel in Mumbai customs".',
      psychologicalTrigger: 'Extreme panic, manufactured urgency, isolation ("Do not tell your spouse or lawyer; this is confidential national security").',
      scammerTactic: 'Fake Skype/WhatsApp video call featuring a mock police desk with forged badges, Indian national emblems, and fabricated court orders.',
      fatalMistake: 'Believing that an official government agency would verify bank funds by demanding you RTGS your savings to a private individual account.',
    },
    redFlags: [
      'Demand to stay on video call continuously, even while sleeping',
      'Forged arrest orders bearing official-looking government seals sent on WhatsApp',
      'Instructions to transfer money into an "official RBI clearance escrow account"',
      'Strict orders forbidding you from speaking with family or a lawyer',
    ],
    goldenRule: 'There is NO provision in Indian Law or global jurisprudence for "Digital Arrest". If anyone claims to be police on video call, hang up instantly and dial 1930 or visit cybercrime.gov.in.',
    realCaseStudy: 'A retired university professor in Bengaluru was kept on Skype for 84 hours by fake Mumbai Police officials and coerced into transferring ₹1.8 Crore to "clear her name" in a fabricated drug syndicate case.',
  },
  {
    id: 'ai-voice-cloning',
    category: 'AI_TECH',
    tag: 'NEW THREAT 2025',
    tagColor: 'bg-purple-600 text-white',
    title: 'AI Voice Cloning: When "Your Kid" Calls Crying for Urgent Bail Money',
    headline: 'Generative audio needs just a 3-second sample to clone a family member’s voice and emotions.',
    readTime: '5 min read',
    icon: Sparkles,
    date: 'November 2025',
    summary: 'Using short clips harvested from Instagram Reels or YouTube, deepfake audio tools mimic pitch, accents, and breathing. Parents receive sudden distress calls from their sobbing children claiming they are hospitalized or in police detention.',
    anatomy: {
      hook: 'Audio of your son or daughter weeping: "Mom, I got into a horrible car crash, the police took my phone, talk to this officer please".',
      psychologicalTrigger: 'Primal parental panic, adrenaline rush, complete suspension of critical judgment.',
      scammerTactic: 'A "lawyer" or "doctor" takes the phone and demands immediate ₹50,000 cash or UPI deposit to prevent formal booking or rush emergency surgery.',
      fatalMistake: 'Sending money immediately before verifying the child’s whereabouts through another communication channel.',
    },
    redFlags: [
      'Caller demands urgent money while refusing to let you speak to your relative for more than 5 seconds',
      'Audio contains heavy background noise or simulated weeping to conceal synthesized speech artifacts',
      'Payment demanded via non-reversible UPI, cryptocurrency, or gift cards',
      'The caller insists: "Do not hang up or call their school/college!"',
    ],
    goldenRule: 'Establish a secret family "Safe Word" that cannot be discovered online. If anyone calls claiming an emergency, ask for the safe word. Always hang up and call their actual phone number directly.',
    realCaseStudy: 'A couple in Delhi transferred ₹75,000 via UPI within 6 minutes after receiving an AI-generated voice call from their teenage son crying that he had been detained at a police station.',
  },
  {
    id: 'telegram-part-time-job',
    category: 'EMPLOYMENT',
    tag: 'TASK FRAUD',
    tagColor: 'bg-emerald-600 text-white',
    title: 'The ₹8,000/Day Work-From-Home Mirage: Telegram Task Investment Scams',
    headline: 'Legitimate corporate jobs do not pay you via Telegram to review hotels or like YouTube videos.',
    readTime: '3 min read',
    icon: BookOpen,
    date: 'November 2025',
    summary: 'Victims are lured with easy work-from-home tasks like liking social media videos. After earning ₹500 in initial bait payments, they are invited to "Prepaid Merchant Tasks" requiring larger deposits that are eventually stolen.',
    anatomy: {
      hook: 'A WhatsApp message from "HR at global media group" offering ₹3,000-₹8,000 daily for rating hotels on Google or liking YouTube songs.',
      psychologicalTrigger: 'Greed, sunk cost fallacy, and initial validation when they actually pay you small initial sums.',
      scammerTactic: 'Moves you to a Telegram group filled with bot accounts cheering fake profits. Promotes you to "VIP Escrow" requiring ₹10,000 deposit to unlock a ₹15,000 payout.',
      fatalMistake: 'Depositing larger sums (₹50,000 to ₹5,00,000) when the scam platform displays fake "errors" requiring penalty deposits to release funds.',
    },
    redFlags: [
      'Job offers delivered via WhatsApp or Telegram without any formal interview or resume',
      'Small initial payouts (₹200 - ₹500) into your UPI to earn false credibility',
      'Requirement to deposit your own money into a "Merchant Escrow" or "Crypto task wallet"',
      'Virtual platform balances show huge profits that cannot be withdrawn without paying a "30% tax clearance"',
    ],
    goldenRule: 'If an employer asks YOU to pay money to work, IT IS A SCAM. Never pay upfront fees, security deposits, or task guarantees for any job.',
    realCaseStudy: 'A young marketing professional invested her entire life savings of ₹14.5 Lakhs over 10 days into a Telegram hotel-rating task platform after successfully withdrawing ₹800 on day one.',
  },
  {
    id: 'electricity-cutoff-sms',
    category: 'UTILITY',
    tag: 'URGENT HOAX',
    tagColor: 'bg-orange-500 text-white',
    title: 'Electricity Power Cut SMS: "Your Power Will Be Cut Tonight at 9:30 PM"',
    headline: 'Electricity distribution boards send bills via registered post or official consumer portals, not random mobile numbers.',
    readTime: '3 min read',
    icon: Zap,
    date: 'November 2025',
    summary: 'Panic SMS sent late in the afternoon claiming power disconnection due to unpaid previous month bills. Calling the number puts you in touch with a scammer who makes you install a screen-sharing APK.',
    anatomy: {
      hook: 'SMS: "Dear Consumer, your electricity will be disconnected tonight at 9:30 PM from the power office because your previous month bill was not updated. Please immediately contact our officer at 98765XXXXX."',
      psychologicalTrigger: 'Panic over losing air conditioning, refrigeration, or home lighting overnight.',
      scammerTactic: 'When called, the fake officer claims the bill was paid but system needs a ₹10 recharge update. Instructs the user to install AnyDesk, TeamViewer, or an APK link.',
      fatalMistake: 'Installing remote screen-monitoring apps that expose your net banking password and OTPs.',
    },
    redFlags: [
      'SMS sent from a standard 10-digit mobile number (+91...) instead of an official utility SMS header (e.g., AD-BSES, VM-TNEB)',
      'Threat of power disconnection within hours on the same evening',
      'The caller instructs you to download an app (AnyDesk, QuickSupport, or an unknown .apk file)',
      'Demanding a tiny ₹10 fee via net banking while their remote software watches your screen',
    ],
    goldenRule: 'Never call phone numbers printed in urgent utility SMS messages. Check your power bill directly on the official state electricity portal or mobile app.',
    realCaseStudy: 'A family in Pune received the power cutoff SMS at 7 PM. The husband called the number and installed a "verification app", which transferred ₹4.2 Lakhs out of his joint account in minutes.',
  },
  {
    id: 'fedex-customs-parcel',
    category: 'IMPERSONATION',
    tag: 'SYNDICATE TRAP',
    tagColor: 'bg-blue-600 text-white',
    title: 'The Courier Parcel Trap: "A Package Containing Passports Was Sent in Your Name"',
    headline: 'Couriers do not interrogate you; law enforcement summons citizens through written legal notices.',
    readTime: '4 min read',
    icon: PackageCheck,
    date: 'November 2025',
    summary: 'A call from automated IVR claiming FedEx or DHL has detained a parcel from Mumbai to Thailand containing 5 fake passports, 140 grams of MDMA, and credit cards in your name.',
    anatomy: {
      hook: 'Interactive voice call claiming a parcel returned with contraband. Press 9 to speak with customer care.',
      psychologicalTrigger: 'Shock, indignation, and urgent desire to prove your complete innocence.',
      scammerTactic: 'Transfers call to a fake "Cyber Crime Department officer" who confirms an arrest warrant has been issued against your Aadhaar card.',
      fatalMistake: 'Submitting all bank statements and paying "clearance guarantees" so the police won\'t freeze your assets.',
    },
    redFlags: [
      'Automated calls claiming to be FedEx/DHL about an international parcel you never shipped',
      'Immediate transfer to supposed police or narcotics bureau officers on the same phone line',
      'Threat of immediate arrest unless you comply with online financial audit procedures',
      'Demand to wire funds to a "Secret Security Deposit Account"',
    ],
    goldenRule: 'Couriers return undeliverable parcels to sender or notify through trackable official portals. Never verify personal ID details over an unsolicited incoming phone call.',
    realCaseStudy: 'An IT executive in Hyderabad was swindled of ₹38 Lakhs after being convinced his Aadhaar was used by international human traffickers to send illicit parcels to Cambodia.',
  },
  {
    id: 'fake-stock-trading-ipo',
    category: 'FINANCIAL',
    tag: 'STOCK FRAUD',
    tagColor: 'bg-emerald-700 text-white',
    title: 'Fake Institutional Trading Apps: The 400% "Pre-IPO Allotment" Trap',
    headline: 'SEBI-registered brokers never trade through third-party APKs or WhatsApp group recommendations.',
    readTime: '5 min read',
    icon: TrendingUp,
    date: 'November 2025',
    summary: 'Victims are lured into exclusive WhatsApp "FPI Institutional Trading VIP Clubs" run by fake financial professors. Victims download rogue trading APKs displaying rigged 400% profits, but when they try to withdraw their capital, they are extorted for "20% SEBI income tax clearance fees".',
    anatomy: {
      hook: 'A Facebook/Instagram ad: "Learn high-accuracy institutional trading tactics. Join our elite WhatsApp masterclass free".',
      psychologicalTrigger: 'FOMO (Fear of Missing Out), perceived insider advantage, and greed driven by rigged demo balances.',
      scammerTactic: 'Fake app stores and sideloaded APKs showing simulated astronomical gains on upcoming unicorn IPOs.',
      fatalMistake: 'Transferring funds into rotating personal savings accounts (mules) instead of a certified stock broker’s registered bank account.',
    },
    redFlags: [
      'Requirement to download an APK file from a link or WhatsApp rather than Google Play Store / Apple App Store',
      'Guaranteed 300%-500% returns on pre-allotment IPO shares that have high subscription demand',
      'Investment deposits made to random individual bank accounts and shell companies instead of your own Demat ledger',
      'Requirement to pay a "20% tax / regulatory clearance fee" before you are permitted to withdraw your own principal',
    ],
    goldenRule: 'Always verify broker credentials directly on SEBI’s official portal (sebi.gov.in). Never trade securities through sideloaded APKs or wire money to third-party bank accounts.',
    realCaseStudy: 'A software director in Bengaluru lost ₹2.3 Crores after being added to a "BlackRock Institutional VIP Club" on WhatsApp and transferring funds into 11 different mule accounts across 3 weeks.',
  },
  {
    id: 'olx-qr-receive-money',
    category: 'PAYMENT',
    tag: 'MARKETPLACE TRAP',
    tagColor: 'bg-teal-600 text-white',
    title: 'The "Scan QR to Receive Money" Paradox on OLX & Marketplace',
    headline: 'You NEVER need to scan a QR code or enter your UPI PIN to RECEIVE funds.',
    readTime: '3 min read',
    icon: QrCode,
    date: 'November 2025',
    summary: 'A scam buyer claims to be an army officer or urgent buyer. They send a QR code stating: "Scan this and type your UPI PIN to receive the advance token money". Entering the PIN instantly deducts money from the seller\'s account.',
    anatomy: {
      hook: 'Minutes after posting an item for sale on OLX or Facebook Marketplace, a buyer offers full price without bargaining.',
      psychologicalTrigger: 'Relief of finding a quick buyer, eagerness to close the deal, and distraction by false urgency.',
      scammerTactic: 'Sends a Google Pay or PhonePe QR code marked "Pay to Merchant / Authorize ₹5,000". Insists this is the "new merchant collection procedure".',
      fatalMistake: 'Entering your 4 or 6-digit UPI PIN thinking it unlocks an incoming payment.',
    },
    redFlags: [
      'Buyer agrees to purchase high-value furniture, vehicles, or electronics without inspecting them in person',
      'Buyer claims to be stationed at a military cantonment or CISF base to explain why they cannot collect in person',
      'Receiving a QR code with instructions to "Scan & Enter PIN to receive payment into your bank account"',
      'Scammer claims the first transaction failed and asks you to scan a second QR code for a "double refund"',
    ],
    goldenRule: 'Remember the golden rule of UPI: ENTERING A PIN ALWAYS DEDUCTS MONEY. You only need your UPI ID or phone number to receive money; you never scan or enter a PIN.',
    realCaseStudy: 'A college student selling his second-hand study table for ₹3,000 lost ₹45,000 across 3 consecutive scans when the scam buyer claimed the payment gateway had an error and needed re-verification.',
  },
  {
    id: 'fake-customer-care-google-ads',
    category: 'IMPERSONATION',
    tag: 'SEARCH ENGINE TRAP',
    tagColor: 'bg-amber-600 text-white',
    title: 'Sponsored Search Ads: The Fake Airline & Food Delivery Helpline Trap',
    headline: 'Scammers buy top Google ads with fake helpline numbers for Swiggy, Zomato, IndiGo, and banks.',
    readTime: '4 min read',
    icon: PhoneCall,
    date: 'November 2025',
    summary: 'When users search for "IndiGo refund helpline" or "Swiggy order cancellation number", the top sponsored result displays a scammer\'s cell number. The operator guides the victim to download AnyDesk or click a reverse refund link.',
    anatomy: {
      hook: 'Victim urgently googles a customer support phone number after a flight cancellation or failed food delivery.',
      psychologicalTrigger: 'Frustration, haste, and implicit trust in the top sponsored link on search engines.',
      scammerTactic: 'Scammer speaks politely with call-center background sounds, says "I am processing your ₹1,200 refund now. Download this quick support tool so I can verify your transaction ID."',
      fatalMistake: 'Granting screen-sharing permissions or clicking an unverified refund SMS link.',
    },
    redFlags: [
      'Customer support numbers listed as standard 10-digit mobile numbers (+91-98... or +91-76...) rather than official toll-free (1800-...) lines',
      'The executive demands that you download remote management software like AnyDesk, RustDesk, or TeamViewer',
      'The executive instructs you to open your mobile banking or Google Pay app while the screen-share tool is connected',
      'Demanding a ₹1 or ₹5 "verification charge" via UPI to unlock the refund',
    ],
    goldenRule: 'Never google customer support phone numbers. Always look up support channels inside the official mobile app or type the verified domain (e.g. goindigo.in or swiggy.com) directly into your browser.',
    realCaseStudy: 'A doctor in Chennai attempting to reschedule a missed domestic flight called a top-ranking helpline on Google and lost ₹1.7 Lakhs when the fake airline agent initiated an unauthorized transaction via AnyDesk.',
  },
  {
    id: 'sim-swap-5g-upgrade',
    category: 'TELECOM',
    tag: 'IDENTITY HIJACK',
    tagColor: 'bg-red-600 text-white',
    title: 'SIM Swap & "5G Network Upgrade": How Hackers Hijack Your Phone Number',
    headline: 'Telecom operators never require you to forward alphanumeric barcodes or verification SMS messages.',
    readTime: '4 min read',
    icon: Smartphone,
    date: 'November 2025',
    summary: 'Scammers call impersonating telecom customer service (Airtel/Jio) warning that your 4G SIM will be deactivated tonight. They prompt you to send an SMS with a 20-digit barcode or forward an eSIM confirmation, giving them full control over your phone number and banking OTPs.',
    anatomy: {
      hook: 'Call from "Telecom Verification Department": "Your 4G network band will be discontinued in your sector. Upgrade to 5G now to avoid disconnection."',
      psychologicalTrigger: 'Fear of losing connectivity, work interruption, and perceived official telecom communication.',
      scammerTactic: 'Directs the victim to send an SMS like `SIM 8991...` or accept an eSIM transfer email sent from the operator.',
      fatalMistake: 'Sending the eSIM porting SMS or confirming the transfer prompt sent to your inbox.',
    },
    redFlags: [
      'Incoming call urging you to immediately upgrade your SIM card or face service termination',
      'Instructions to forward an SMS containing a long serial number (ICCID) or email address to 121 / 1900',
      'Sudden loss of cellular network reception ("No Service") accompanied by multiple missed calls from unknown numbers',
      'Immediate password reset emails and bank notification alerts received right as your phone signal drops',
    ],
    goldenRule: 'Never forward activation codes or send SIM transfer SMS messages. If your phone suddenly shows "No Service" for more than 15 minutes in a normal coverage area, contact your telecom operator and bank immediately from another phone.',
    realCaseStudy: 'A businessman in Gurgaon woke up to "No Service" on his smartphone. By the time he visited the telecom store 2 hours later, scammers had completed a SIM swap and wiped ₹62 Lakhs across 8 linked bank accounts.',
  },
  {
    id: 'sextortion-video-call',
    category: 'BLACKMAIL',
    tag: 'DIGITAL BLACKMAIL',
    tagColor: 'bg-pink-700 text-white',
    title: 'Late-Night Video Call Sextortion: The Deepfake & Morphing Trap',
    headline: 'Never answer WhatsApp video calls from unknown international or domestic numbers.',
    readTime: '4 min read',
    icon: Video,
    date: 'November 2025',
    summary: 'An unsolicited WhatsApp video call from an unknown number. When answered, a pre-recorded clip is played while the scammer screen-records the victim\'s face. Within 5 minutes, morphed explicit images are sent to the victim threatening distribution to family contacts.',
    anatomy: {
      hook: 'A video call from an attractive unknown profile late at night or a seductive message on social media.',
      psychologicalTrigger: 'Confusion, shock, intense shame, fear of social ostracization, and family ruin.',
      scammerTactic: 'Splices the victim\'s 5-second face capture alongside pornographic video frames using morphing tools. Immediate call from fake "Crime Branch Officer" demanding settlement money.',
      fatalMistake: 'Paying the initial extortion fee (₹10,000 to ₹50,000), which only causes the extortionists to demand increasingly larger payments.',
    },
    redFlags: [
      'Unexpected incoming video call from an unverified domestic or international number (+92, +855, +234, or virtual numbers)',
      'The caller\'s camera shows an explicit video loop or frozen picture for 3-5 seconds and then disconnects',
      'Within minutes, receiving screenshots of your Facebook/Instagram friends list along with morphed defamatory pictures',
      'Call from a fake "YouTube Grievance Manager" or "Delhi Crime Branch Inspector" demanding a deletion fee',
    ],
    goldenRule: 'NEVER PAY EXTORTION MONEY. Paying once marks you as an easy target. Immediately lock your social media privacy settings, block the numbers, preserve screenshots, and file a formal complaint at cybercrime.gov.in or call 1930.',
    realCaseStudy: 'A 24-year-old engineering graduate paid ₹1.2 Lakhs in 4 installments to a gang in Mewat after receiving morphed screen grabs with his mother and father\'s Facebook contact list before seeking cyber cell counseling.',
  },
  {
    id: 'instant-loan-app-extortion',
    category: 'EXTORTION',
    tag: 'ROGUE APK TRAP',
    tagColor: 'bg-red-700 text-white',
    title: 'Instant Loan Apps (7-Day Trap): Rogue APK Permissions & Contact Scraping',
    headline: 'Legitimate RBI-registered NBFCs do not require access to your photo gallery or contact book.',
    readTime: '4 min read',
    icon: AlertOctagon,
    date: 'November 2025',
    summary: 'Promising "instant ₹50,000 loans with zero CIBIL checks", rogue APKs require full access to your photo gallery, contacts, and SMS. They deposit a mere ₹2,500 and begin threatening to send morphed defamatory messages to every contact in your phonebook within 7 days.',
    anatomy: {
      hook: 'Online ads: "Instant Loan approval in 2 minutes! No salary slip, no credit score check needed. Install now."',
      psychologicalTrigger: 'Financial desperation, medical emergencies, or urgent liquidity shortages.',
      scammerTactic: 'App stealthily uploads your complete phonebook and photo albums to offshore servers during onboarding.',
      fatalMistake: 'Allowing broad "Contacts", "Storage", and "Media Gallery" runtime permissions to unverified financial apps.',
    },
    redFlags: [
      'The lending app is not available on official Google Play Store or has zero verifiable RBI NBFC registration details',
      'Demands intrusive permissions during setup: Read Contacts, Access Photos, Location 24/7, and Camera',
      'High deduction charges: On a ₹5,000 loan, ₹2,300 is deducted as "processing fees" and only ₹2,700 is disbursed',
      'Repayment demanded within 6-7 days with 300% annualized interest rates and obscene phone harassment',
    ],
    goldenRule: 'Only take loans from RBI-registered banks and verified NBFCs. Check the official RBI \'White List\' of registered lending partners. Never grant Contacts or Photo permissions to a finance app.',
    realCaseStudy: 'A retail store manager in Delhi downloaded a rogue APK for emergency cash. Over 14 days, recovery agents called his elderly mother, employer, and friends sending forged criminal arrest notices and morphed photos.',
  },
  {
    id: 'credit-card-reward-points-phishing',
    category: 'PAYMENT',
    tag: 'SMISHING HOAX',
    tagColor: 'bg-indigo-600 text-white',
    title: 'Expiring Credit Card Reward Points: The Fake Cashback Web Portal',
    headline: 'Banks never send SMS links to convert reward points directly into cash payouts.',
    readTime: '3 min read',
    icon: CreditCard,
    date: 'November 2025',
    summary: 'SMS stating: "Dear Cardholder, your 9,850 reward points worth ₹4,925 will expire midnight. Convert to cash here: sbi-rewards-gift.site". The spoofed portal prompts for Card Number, CVV, Net Banking password, and OTP.',
    anatomy: {
      hook: 'SMS: "Dear Customer, your 8,500 reward points worth ₹4,250 expire today. Click to redeem in cash directly to your bank account."',
      psychologicalTrigger: 'Fear of losing free accumulated money and excitement of an easy cash windfall.',
      scammerTactic: 'Clone website mimicking the authentic bank credit card portal, asking for full 16-digit card number, CVV, and OTP.',
      fatalMistake: 'Entering your CVV and transaction OTP on a third-party domain.',
    },
    redFlags: [
      'SMS with urgent expiry warnings containing shortened or misspelled web domains (e.g. .site, .top, .live, -reward.net)',
      'Webpage asks for sensitive security credentials like CVV, Expiry Date, or Netbanking passwords to "deposit" money',
      'The OTP received on your phone clearly says "OTP for purchase of ₹49,000" rather than "OTP for reward redemption"',
      'Banks only allow reward point redemption inside your official logged-in banking app or official netbanking portal',
    ],
    goldenRule: 'Reward points are redeemed through official catalog vouchers inside your bank’s certified app. Never enter your CVV or Card Expiry on links sent via SMS.',
    realCaseStudy: 'A homemaker in Mumbai clicked a reward point redemption link and input her card details expecting a ₹4,500 statement credit, but instead authorized a ₹98,000 gift card transaction on an international merchant.',
  },
];

interface Props {
  onBackToCity: () => void;
  onStartGame?: () => void;
}

export const BlogScreen: React.FC<Props> = ({ onBackToCity, onStartGame }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredArticles = ARTICLES.filter((art) => {
    const matchesCategory = selectedCategory === 'ALL' || art.category === selectedCategory;
    const matchesQuery = 
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.tag.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="min-h-screen bg-[#FFF9ED] text-[#002452] flex flex-col font-sans">
      {/* Top Banner Header */}
      <header className="bg-[#002452] border-b-4 border-[#FFDB45] px-6 py-10 shadow-md">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 bg-[#FFDB45] text-[#002452] font-black text-xs uppercase tracking-widest px-4 py-1.5 rounded-full border-2 border-white shadow-sm">
              <BookOpen className="w-4 h-4 stroke-[2.8]" />
              <span>Cyber Fraud Intelligence Library</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-[#FFDB45] tracking-tight uppercase">
              Scam Dossiers & Field Guides
            </h1>
            <p className="text-lg font-bold text-white/90 max-w-2xl leading-relaxed">
              Real tactics. Real forensic red flags. Master how modern cyber crime syndicates operate so you can spot and slay them in seconds.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onBackToCity}
              className="bg-white hover:bg-[#FFDB45] text-[#002452] font-black px-5 py-2.5 rounded-full border-2 border-[#002452] shadow-[2px_2px_0_#002452] transition text-xs uppercase tracking-wider cursor-pointer"
            >
              ← Back to City Map
            </button>
            {onStartGame && (
              <button
                onClick={onStartGame}
                className="bg-[#FFDB45] text-[#002452] font-black px-6 py-2.5 rounded-full border-2 border-[#002452] shadow-[3px_3px_0_#002452] hover:scale-105 transition text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer"
              >
                <span>Play Live Missions</span>
                <Sparkles className="w-4 h-4 stroke-[2.8]" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl mx-auto px-6 py-10 w-full space-y-10">
        {/* Controls: Search and Categories */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'ALL', label: 'All Dossiers' },
              { id: 'IMPERSONATION', label: 'Digital Arrest' },
              { id: 'FINANCIAL', label: 'Fake Stocks & IPOs' },
              { id: 'PAYMENT', label: 'UPI & QR Traps' },
              { id: 'AI_TECH', label: 'AI Voice Clones' },
              { id: 'EMPLOYMENT', label: 'Telegram Tasks' },
              { id: 'TELECOM', label: 'SIM Swap & 5G' },
              { id: 'EXTORTION', label: 'Loan App Traps' },
              { id: 'BLACKMAIL', label: 'Video Sextortion' },
              { id: 'UTILITY', label: 'Power Cut Phishing' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider transition border-2 border-[#002452] cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#FFDB45] text-[#002452] shadow-[3px_3px_0_#002452] scale-105'
                    : 'bg-white text-[#002452] hover:bg-[#FFDB45]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative min-w-[260px]">
            <Search className="w-4 h-4 text-[#002452]/60 absolute left-4 top-1/2 -translate-y-1/2 stroke-[2.5]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search fraud vectors or tactics..."
              className="w-full bg-white border-2 border-[#002452] rounded-full pl-11 pr-4 py-2 text-xs font-bold text-[#002452] placeholder:text-[#002452]/50 shadow-[2px_2px_0_#002452] focus:outline-none"
            />
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((art) => {
            const Icon = art.icon;
            return (
              <div
                key={art.id}
                className="bg-white border-4 border-[#002452] rounded-3xl p-6 shadow-[8px_8px_0_#002452] flex flex-col justify-between hover:scale-[1.02] hover:shadow-[10px_10px_0_#002452] transition duration-200"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border-2 border-[#002452] ${art.tagColor}`}>
                      {art.tag}
                    </span>
                    <span className="text-xs font-bold text-[#002452]/60">
                      {art.readTime}
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-[#FFDB45] border-2 border-[#002452] flex items-center justify-center text-[#002452] shrink-0 shadow-[2px_2px_0_#002452]">
                      <Icon className="w-5 h-5 stroke-[2.5]" />
                    </div>
                    <h3 className="text-lg font-black text-[#002452] leading-snug">
                      {art.title}
                    </h3>
                  </div>

                  <p className="text-xs font-bold text-[#002452]/80 leading-relaxed">
                    {art.summary}
                  </p>

                  <div className="bg-[#FFF9ED] border-2 border-[#002452] rounded-2xl p-3">
                    <div className="text-[10px] font-black text-red-600 uppercase tracking-wider flex items-center gap-1.5 mb-1">
                      <AlertTriangle className="w-3.5 h-3.5 text-red-600 stroke-[2.5]" />
                      <span>Primary Scammer Hook:</span>
                    </div>
                    <div className="text-xs font-bold text-[#002452] italic">
                      &ldquo;{art.anatomy.hook}&rdquo;
                    </div>
                  </div>
                </div>

                <div className="pt-5 mt-4 border-t-2 border-[#002452]/10 flex items-center justify-between">
                  <span className="text-[11px] font-bold text-[#002452]/60">
                    {art.date}
                  </span>
                  <button
                    onClick={() => setActiveArticle(art)}
                    className="bg-[#002452] text-[#FFDB45] hover:bg-[#FFDB45] hover:text-[#002452] font-black text-xs uppercase px-4 py-2 rounded-full border-2 border-[#002452] shadow-[2px_2px_0_#002452] transition flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Read Full Dossier</span>
                    <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty Search Fallback */}
        {filteredArticles.length === 0 && (
          <div className="bg-white border-4 border-[#002452] rounded-3xl p-12 text-center shadow-[8px_8px_0_#002452] space-y-4">
            <div className="text-5xl">🕵️‍♂️</div>
            <h3 className="text-2xl font-black text-[#002452] uppercase tracking-tight">No matching scam dossiers found</h3>
            <p className="text-sm font-bold text-[#002452]/70 max-w-md mx-auto">
              Try searching for terms like "Police", "Voice", "QR", "Telegram", or select "All Dossiers" above.
            </p>
            <button
              onClick={() => { setSelectedCategory('ALL'); setSearchQuery(''); }}
              className="bg-[#FFDB45] text-[#002452] font-black px-6 py-2.5 rounded-full border-2 border-[#002452] shadow-[3px_3px_0_#002452] uppercase text-xs cursor-pointer hover:scale-105 transition"
            >
              Clear All Filters
            </button>
          </div>
        )}

        {/* Emergency Helplines Callout Box */}
        <section className="bg-[#FFDB45] border-4 border-[#002452] rounded-3xl p-8 text-[#002452] shadow-[8px_8px_0_#002452]">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <div className="inline-flex items-center gap-2 bg-[#002452] text-[#FFDB45] font-black text-[10px] uppercase tracking-widest px-3 py-1 rounded-full border border-white">
                🚨 Emergency Response Hotline
              </div>
              <h2 className="text-2xl md:text-3xl font-black uppercase text-[#002452] tracking-tight">
                Victim of a Cyber Scam? Act in the "Golden Hour"
              </h2>
              <p className="text-xs md:text-sm font-bold text-[#002452]/80 max-w-xl">
                Reporting fraud within 2 hours drastically increases the probability of banks freezing the stolen funds before scammers cash out via ATM mule networks.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
              <a
                href="tel:1930"
                className="bg-red-500 hover:bg-red-600 text-white font-black text-xl px-7 py-4 rounded-full border-3 border-[#002452] shadow-[4px_4px_0_#002452] flex items-center gap-3 transition"
              >
                <PhoneCall className="w-6 h-6 text-white stroke-[2.8] animate-bounce" />
                <span>DIAL 1930</span>
              </a>
              <div className="text-xs font-black text-center sm:text-left text-[#002452]">
                <div>National Cybercrime Helpline</div>
                <div className="text-[11px] underline">cybercrime.gov.in (24x7 Free)</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Article Detail Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
          <div className="bg-[#FFF9ED] rounded-3xl border-4 border-[#002452] max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-[10px_10px_0_#002452] relative my-8 text-[#002452]">
            {/* Modal Sticky Top Header */}
            <div className="sticky top-0 bg-[#002452] border-b-4 border-[#FFDB45] px-6 py-4 flex items-center justify-between z-10 text-white">
              <div className="flex items-center gap-3">
                <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border-2 border-white ${activeArticle.tagColor}`}>
                  {activeArticle.tag}
                </span>
                <span className="text-xs font-black text-[#FFDB45] uppercase tracking-wider">
                  Tactical Dossier #{activeArticle.id.toUpperCase()}
                </span>
              </div>
              <button
                onClick={() => setActiveArticle(null)}
                className="w-8 h-8 rounded-full bg-white text-[#002452] hover:bg-red-500 hover:text-white flex items-center justify-center font-black text-base border-2 border-[#002452] cursor-pointer transition"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-8 space-y-8">
              {/* Title & Headline */}
              <div className="space-y-3">
                <h2 className="text-2xl md:text-3xl font-black text-[#002452] uppercase leading-tight tracking-tight">
                  {activeArticle.title}
                </h2>
                <p className="text-base font-bold text-[#002452] leading-relaxed bg-white border-3 border-[#002452] rounded-2xl p-4 shadow-[3px_3px_0_#002452]">
                  💡 {activeArticle.headline}
                </p>
              </div>

              {/* Forensic Anatomy Breakdown */}
              <div className="space-y-4">
                <h3 className="text-xs font-black text-[#002452] uppercase tracking-widest flex items-center gap-2">
                  <Eye className="w-4 h-4 text-[#002452] stroke-[2.8]" />
                  <span>The Anatomy of the Deception</span>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white border-2 border-[#002452] rounded-2xl p-4 space-y-1 shadow-[2px_2px_0_#002452]">
                    <div className="text-[10px] font-black uppercase text-[#002452]/60">1. Initial Hook</div>
                    <div className="text-xs font-bold text-[#002452]">{activeArticle.anatomy.hook}</div>
                  </div>
                  <div className="bg-white border-2 border-[#002452] rounded-2xl p-4 space-y-1 shadow-[2px_2px_0_#002452]">
                    <div className="text-[10px] font-black uppercase text-[#002452]/60">2. Psychological Trigger</div>
                    <div className="text-xs font-bold text-[#002452]">{activeArticle.anatomy.psychologicalTrigger}</div>
                  </div>
                  <div className="bg-white border-2 border-[#002452] rounded-2xl p-4 space-y-1 shadow-[2px_2px_0_#002452]">
                    <div className="text-[10px] font-black uppercase text-[#002452]/60">3. Scammer Illusion</div>
                    <div className="text-xs font-bold text-[#002452]">{activeArticle.anatomy.scammerTactic}</div>
                  </div>
                  <div className="bg-red-50 border-2 border-red-500 rounded-2xl p-4 space-y-1 shadow-[2px_2px_0_#002452]">
                    <div className="text-[10px] font-black uppercase text-red-600">4. Fatal Trap to Avoid</div>
                    <div className="text-xs font-bold text-red-700">{activeArticle.anatomy.fatalMistake}</div>
                  </div>
                </div>
              </div>

              {/* Red Flags Checklist */}
              <div className="space-y-3">
                <h3 className="text-xs font-black text-red-600 uppercase tracking-widest flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-600 stroke-[2.8]" />
                  <span>4 Dead Giveaways (Red Flags)</span>
                </h3>
                <div className="space-y-2">
                  {activeArticle.redFlags.map((flag, idx) => (
                    <div key={idx} className="flex items-start gap-3 bg-red-50 border-2 border-red-400 rounded-2xl p-3 shadow-sm">
                      <div className="w-5 h-5 rounded-full bg-red-500 text-white flex items-center justify-center font-black text-xs shrink-0 mt-0.5 border border-[#002452]">
                        {idx + 1}
                      </div>
                      <span className="text-xs font-bold text-red-900">{flag}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Golden Rule Callout */}
              <div className="bg-[#FFDB45] border-3 border-[#002452] rounded-3xl p-5 shadow-[4px_4px_0_#002452] space-y-2">
                <div className="text-xs font-black uppercase tracking-wider text-[#002452] flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#002452] stroke-[2.8]" />
                  <span>The Golden Defense Rule</span>
                </div>
                <p className="text-sm font-black text-[#002452] leading-relaxed">
                  {activeArticle.goldenRule}
                </p>
              </div>

              {/* Real Case Study */}
              <div className="bg-white border-2 border-[#002452] rounded-2xl p-5 space-y-1.5 shadow-[2px_2px_0_#002452]">
                <div className="text-[11px] font-black uppercase tracking-wider text-[#002452]/70">
                  📁 Documented Cyber Syndicate Case Study
                </div>
                <p className="text-xs font-bold text-[#002452] italic">
                  &ldquo;{activeArticle.realCaseStudy}&rdquo;
                </p>
              </div>

              {/* Modal Footer Actions */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t-2 border-[#002452]/10">
                <button
                  onClick={() => setActiveArticle(null)}
                  className="w-full sm:w-auto bg-white hover:bg-gray-100 text-[#002452] border-2 border-[#002452] font-black text-xs uppercase px-8 py-3 rounded-full shadow-[2px_2px_0_#002452] transition cursor-pointer"
                >
                  Close Dossier
                </button>

                <button
                  onClick={() => {
                    setActiveArticle(null);
                    onBackToCity();
                  }}
                  className="w-full sm:w-auto bg-[#002452] text-[#FFDB45] hover:bg-[#FFDB45] hover:text-[#002452] font-black text-xs uppercase px-8 py-3 rounded-full border-2 border-[#002452] shadow-[3px_3px_0_#002452] transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Test Skills in City Simulator</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.8]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
