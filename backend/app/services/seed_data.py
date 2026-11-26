from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.models import District, Scenario, ScenarioVariant, ScenarioChoice

DISTRICTS_DATA = [
    {
        "id": "DIST_BANKING",
        "name": "Banking & Financial District",
        "description": "Financial core featuring high-rise banks, ATM kiosks, and digital payment servers. Prime target for KYC expiration frauds and OTP interception.",
        "threat_category": "BANKING_KYC",
        "icon_name": "Landmark",
        "primary_color": "#38BDF8",
        "buildings": [
            {"id": "BLD_APEX_BANK", "name": "Apex National Bank HQ", "role": "Central Bank Simulation", "coords": [2, 3]},
            {"id": "BLD_ATM_HUB", "name": "Cyber Plaza ATM 24/7", "role": "ATM Skimming & OTP Kiosk", "coords": [3, 2]},
            {"id": "BLD_FINTECH_HUB", "name": "Digital KYC Centre", "role": "Customer Verification Hub", "coords": [1, 4]}
        ]
    },
    {
        "id": "DIST_SHOPPING",
        "name": "Marketplace & Commerce Strip",
        "description": "Bustling retail strip packed with local vendors, electronics stores, and roadside stalls. Center for QR-code payment redirection and fake payment screenshots.",
        "threat_category": "QR_PAYMENT",
        "icon_name": "ShoppingBag",
        "primary_color": "#20C997",
        "buildings": [
            {"id": "BLD_SUPERMART", "name": "Bazaar Fresh Mart", "role": "QR Scanner Counter", "coords": [5, 2]},
            {"id": "BLD_GADGETS", "name": "NextGen Electronics", "role": "Fake Payment Proof Scenario", "coords": [6, 3]},
            {"id": "BLD_FOOD_COURT", "name": "Street Food Pavilion", "role": "UPI Dynamic QR Stand", "coords": [4, 1]}
        ]
    },
    {
        "id": "DIST_EMPLOYMENT",
        "name": "Corporate Career Hub",
        "description": "Business towers housing placement agencies and tech startups. Prone to fraudulent remote job recruitment and fake interview registration fees.",
        "threat_category": "JOB_OFFER",
        "icon_name": "Briefcase",
        "primary_color": "#F5B942",
        "buildings": [
            {"id": "BLD_TALENT_TOWER", "name": "Horizon Recruitment Tower", "role": "Job Offer Portal", "coords": [1, 7]},
            {"id": "BLD_TECH_PARK", "name": "Silicon Hive Offices", "role": "Remote Work Verification", "coords": [2, 8]},
            {"id": "BLD_INTERVIEW_LOUNGE", "name": "Apex Interview Lounge", "role": "Fee Deposit Trap", "coords": [3, 7]}
        ]
    },
    {
        "id": "DIST_RESIDENTIAL",
        "name": "Residential Palms",
        "description": "Peaceful neighborhood with high smartphone usage among senior citizens and students. Ground zero for prize lotteries, electricity deactivation, and family emergency calls.",
        "threat_category": "LOTTERY_PRIZE",
        "icon_name": "Home",
        "primary_color": "#F06464",
        "buildings": [
            {"id": "BLD_APARTMENTS", "name": "Lotus Heights Residency", "role": "Senior Citizen Phishing Calls", "coords": [7, 5]},
            {"id": "BLD_STUDENT_DORM", "name": "University Scholars Dorm", "role": "Gaming Prize & Social Phishing", "coords": [8, 6]},
            {"id": "BLD_COMMUNITY_PARK", "name": "Palms Community Garden", "role": "Neighbor Impersonation Alerts", "coords": [6, 6]}
        ]
    },
    {
        "id": "DIST_PUBLIC_INFO",
        "name": "Public Cyber Safety Centre",
        "description": "Civic headquarters containing the National Cyber Crime Reporting Portal (1930), awareness exhibits, player achievement hall, and academic evaluation monitors.",
        "threat_category": "PUBLIC_SAFETY",
        "icon_name": "ShieldAlert",
        "primary_color": "#A78BFA",
        "buildings": [
            {"id": "BLD_SAFETY_HQ", "name": "National Cyber Defense Bureau", "role": "Crime Reporting & Toll-free 1930", "coords": [4, 5]},
            {"id": "BLD_HALL_OF_FAME", "name": "Guardian Badge Pavilion", "role": "Achievement & Mastery Hall", "coords": [5, 6]},
            {"id": "BLD_ARCHIVE", "name": "Scam Forensic Archives", "role": "Red-Flag Case Studies", "coords": [3, 5]}
        ]
    }
]

SCENARIOS_DATA = [
    {
        "id": "SCEN_BANK_KYC",
        "district_id": "DIST_BANKING",
        "category": "BANKING_KYC",
        "title": "Urgent Bank Account Deactivation Threat",
        "description": "A high-urgency call from someone claiming to be the Bank Fraud & Risk Unit demanding immediate KYC verification via SMS OTP.",
        "base_difficulty": "ROOKIE",
        "variants": [
            {
                "id": "VAR_BANK_L1",
                "difficulty_level": 1,
                "prompt_type": "PHONE_CALL",
                "caller_or_sender": "+91 91234 56789 (Flagged: Suspected Spam)",
                "situation_text": "Your phone rings. An aggressive caller claims to be 'Chief Officer Sharma' from National Bank Security.",
                "dialogue_transcript": [
                    {"speaker": "Caller", "text": "Warning! Your bank account ending in 4102 will be PERMANENTLY BLOCKED in 15 minutes due to missing biometric KYC!"},
                    {"speaker": "You", "text": "Wait, I updated my KYC at the local branch last month."},
                    {"speaker": "Caller", "text": "Our server failed the sync! I just sent a 6-digit confirmation OTP to your mobile. Read it out to me right now or your balance will be frozen!"}
                ],
                "red_flags": [
                    "Artificial urgency: 'Permanent block in 15 minutes' induces panic so you act without thinking.",
                    "Legitimate bank officials NEVER ask for OTPs or MPINs over the phone.",
                    "The incoming caller number is a normal 10-digit mobile number, not an official bank SMS header."
                ],
                "takeaway_tip": "Never share an OTP with ANYONE over a phone call. Banks specifically state: 'Never share OTP/CVV/Password with bank staff.'",
                "choices": [
                    {
                        "id": "CHOICE_BANK_L1_A",
                        "choice_text": "Read the 6-digit OTP aloud quickly to prevent account suspension.",
                        "is_correct": False,
                        "score_delta": -50,
                        "feedback_explanation": "COMPROMISED! Sharing your OTP allows the fraudster to authorize an unauthorized wire transfer immediately."
                    },
                    {
                        "id": "CHOICE_BANK_L1_B",
                        "choice_text": "Refuse to share OTP, disconnect the call immediately, and call the official bank toll-free number printed on the debit card.",
                        "is_correct": True,
                        "score_delta": 100,
                        "feedback_explanation": "SAFE! You recognized the golden rule of cybersecurity: Banks never request OTPs over the phone. Verifying via official channels is correct."
                    },
                    {
                        "id": "CHOICE_BANK_L1_C",
                        "choice_text": "Ask the caller for his employee ID and branch code before reading the OTP.",
                        "is_correct": False,
                        "score_delta": -25,
                        "feedback_explanation": "VULNERABLE! Scammers invent convincing fake employee credentials. Verifying identity through the scammer's own words is not safe."
                    }
                ]
            },
            {
                "id": "VAR_BANK_L2",
                "difficulty_level": 2,
                "prompt_type": "SMS",
                "caller_or_sender": "VK-HDFCBK-INFO",
                "situation_text": "You receive an SMS styled with bank branding warning that your netbanking profile has been deactivated.",
                "dialogue_transcript": [
                    {"speaker": "SMS", "text": "Dear Customer, Your Netbanking access is SUSPENDED. Click http://hdfc-kyc-update-portal.net/verify to upload PAN card and re-activate within 24 hours."}
                ],
                "red_flags": [
                    "Suspicious domain: 'hdfc-kyc-update-portal.net' is an unverified phishing domain, not the official bank portal.",
                    "Banks do not ask customers to upload PAN cards via generic SMS links.",
                    "Urgency countdown: '24 hours' to provoke an impulse click."
                ],
                "takeaway_tip": "Always inspect the URL domain carefully before clicking. Banks only use their verified domains (e.g. hdfcbank.com, sbi.co.in).",
                "choices": [
                    {
                        "id": "CHOICE_BANK_L2_A",
                        "choice_text": "Click the link and upload the PAN card photo to restore access.",
                        "is_correct": False,
                        "score_delta": -60,
                        "feedback_explanation": "COMPROMISED! The link is a credential harvesting phishing site designed to steal your credentials and identity documents."
                    },
                    {
                        "id": "CHOICE_BANK_L2_B",
                        "choice_text": "Do not click the link. Log in directly to the bank's official app or official website to check account alerts.",
                        "is_correct": True,
                        "score_delta": 120,
                        "feedback_explanation": "SAFE! Bypassing unverified SMS links and checking directly through the trusted official app protects your credentials."
                    },
                    {
                        "id": "CHOICE_BANK_L2_C",
                        "choice_text": "Reply to the SMS asking if this is authentic.",
                        "is_correct": False,
                        "score_delta": -15,
                        "feedback_explanation": "INEFFECTIVE! SMS bulk notification headers rarely accept replies, and fraudsters control the line."
                    }
                ]
            }
        ]
    },
    {
        "id": "SCEN_LOTTERY_SMS",
        "district_id": "DIST_RESIDENTIAL",
        "category": "LOTTERY_PRIZE",
        "title": "Viral Kaun Banega Crorepati / Lucky Draw Lottery",
        "description": "A congratulatory SMS announcing a ₹25,00,000 cash prize won in an international lucky draw, requesting processing fee transfer.",
        "base_difficulty": "ROOKIE",
        "variants": [
            {
                "id": "VAR_LOTTERY_L1",
                "difficulty_level": 1,
                "prompt_type": "SMS",
                "caller_or_sender": "+91 88990 11223",
                "situation_text": "Your phone chimes with a high-priority WhatsApp/SMS message featuring a prize certificate graphic.",
                "dialogue_transcript": [
                    {"speaker": "Message", "text": "CONGRATULATIONS!! Your mobile number has WON ₹25,00,000 in the KBC All-India Grand Lucky Draw 2026!"},
                    {"speaker": "Message", "text": "To claim your cheque, send WhatsApp message to Manager Rana Pratap at 9876543210 with reference code #WIN777."},
                    {"speaker": "Message", "text": "*A nominal government tax & certificate fee of ₹3,500 must be deposited to release funds.*"}
                ],
                "red_flags": [
                    "You cannot win a lottery or prize contest that you never entered.",
                    "Legitimate lotteries NEVER ask the winner to pay an upfront 'processing fee' or 'tax' via UPI.",
                    "Sent from a random personal 10-digit mobile number, using official TV logos illegally."
                ],
                "takeaway_tip": "If you are asked to pay money to receive prize money, it is 100% a scam. Genuine tax deductions (TDS) are deducted at source, never pre-paid via UPI.",
                "choices": [
                    {
                        "id": "CHOICE_LOTTERY_L1_A",
                        "choice_text": "Pay the ₹3,500 registration fee via UPI because ₹25 Lakhs is worth the risk.",
                        "is_correct": False,
                        "score_delta": -60,
                        "feedback_explanation": "COMPROMISED! You just lost ₹3,500. The scammers will ask for more fees (customs fee, GST, courier fee) and you will never receive any prize."
                    },
                    {
                        "id": "CHOICE_LOTTERY_L1_B",
                        "choice_text": "Mark as spam, block the sender, and report the message on National Cyber Crime Reporting Portal (1930 / cybercrime.gov.in).",
                        "is_correct": True,
                        "score_delta": 100,
                        "feedback_explanation": "SAFE! You identified the classic advance-fee lottery scam. Reporting and blocking protects the community."
                    },
                    {
                        "id": "CHOICE_LOTTERY_L1_C",
                        "choice_text": "Message the manager to ask if they can deduct the ₹3,500 fee directly from the ₹25 Lakhs prize.",
                        "is_correct": False,
                        "score_delta": -20,
                        "feedback_explanation": "UNSAFE! Engaging with scammers confirms your phone number is active and attentive, putting you on higher-value target lists."
                    }
                ]
            }
        ]
    },
    {
        "id": "SCEN_JOB_OFFER",
        "district_id": "DIST_EMPLOYMENT",
        "category": "JOB_OFFER",
        "title": "Work-From-Home High Salary YouTube/Telegram Task Fraud",
        "description": "An unsolicited recruiter message on WhatsApp offering ₹5,000/day for liking videos, followed by demands for prepaid crypto/task investment.",
        "base_difficulty": "ROOKIE",
        "variants": [
            {
                "id": "VAR_JOB_L1",
                "difficulty_level": 1,
                "prompt_type": "SMS",
                "caller_or_sender": "+1 (555) 019-2834 (HR Consultant)",
                "situation_text": "You receive a message from an overseas number offering an easy remote part-time job.",
                "dialogue_transcript": [
                    {"speaker": "HR Recruiter", "text": "Hello! I am Tanya from Global Tech Talent. We reviewed your profile and selected you for a remote rating assistant role!"},
                    {"speaker": "HR Recruiter", "text": "Earn ₹3,000 to ₹8,000 daily by simply reviewing hotels and liking YouTube videos for 1 hour a day."},
                    {"speaker": "HR Recruiter", "text": "To activate your employee merchant portal, a refundable security deposit of ₹1,200 is required today."}
                ],
                "red_flags": [
                    "Legitimate companies never hire without interviews and never demand an upfront 'registration deposit'.",
                    "Unrealistic compensation: ₹8,000/day for simple video liking is a textbook lure.",
                    "Unsolicited outreach from random international numbers on WhatsApp/Telegram."
                ],
                "takeaway_tip": "Real employers pay you for your work; they never ask you to pay them for a job. Any 'task scam' asking for upfront deposits is fraud.",
                "choices": [
                    {
                        "id": "CHOICE_JOB_L1_A",
                        "choice_text": "Pay the ₹1,200 refundable deposit to test if the high daily payout works.",
                        "is_correct": False,
                        "score_delta": -50,
                        "feedback_explanation": "COMPROMISED! This is the infamous 'Task Scam'. After small fake payouts, they will trap you into depositing tens of thousands in 'VIP task tiers'."
                    },
                    {
                        "id": "CHOICE_JOB_L1_B",
                        "choice_text": "Reject the offer immediately, report the business account as fraud, and inform friends about task scams.",
                        "is_correct": True,
                        "score_delta": 100,
                        "feedback_explanation": "SAFE! You identified the classic employment task fraud scheme. Zero tolerance for upfront fees protects your financial safety."
                    },
                    {
                        "id": "CHOICE_JOB_L1_C",
                        "choice_text": "Ask them for their corporate office address and GST registration number.",
                        "is_correct": False,
                        "score_delta": -15,
                        "feedback_explanation": "UNWISE! Task scam syndicates forge genuine corporate registration documents and fake website mirrors to look authentic."
                    }
                ]
            }
        ]
    },
    {
        "id": "SCEN_QR_PAYMENT",
        "district_id": "DIST_SHOPPING",
        "category": "QR_PAYMENT",
        "title": "Reverse QR-Code Payment Trap on Marketplace",
        "description": "A buyer on OLX/Marketplace sends a QR code claiming: 'Scan this QR code and enter your UPI PIN to RECEIVE payment for your old furniture.'",
        "base_difficulty": "ROOKIE",
        "variants": [
            {
                "id": "VAR_QR_L1",
                "difficulty_level": 1,
                "prompt_type": "QR_CODE",
                "caller_or_sender": "Buyer Rohit Verma (Marketplace Chat)",
                "situation_text": "You listed a study table for sale for ₹4,000. A buyer messages instantly without bargaining and sends an image of a QR code.",
                "dialogue_transcript": [
                    {"speaker": "Buyer", "text": "Brother, I am an army officer posted out of town. My transport driver will pick up the table tomorrow."},
                    {"speaker": "Buyer", "text": "I am sending you the full ₹4,000 payment right now. Here is the PhonePe merchant QR code."},
                    {"speaker": "Buyer", "text": "Just scan this QR code with Google Pay or PhonePe, enter your 4-digit UPI PIN, and the ₹4,000 will be credited to your bank account!"}
                ],
                "red_flags": [
                    "CRITICAL UPI FACT: You NEVER need to enter your UPI PIN to RECEIVE money.",
                    "Entering your UPI PIN ALWAYS debits (withdraws) money from your bank account.",
                    "Scammer uses the 'Army Officer' persona to gain automatic trust and excuse remote pickup."
                ],
                "takeaway_tip": "Remember the fundamental UPI rule: Scanning a QR code or entering your PIN is ONLY for paying out, NEVER for receiving money.",
                "choices": [
                    {
                        "id": "CHOICE_QR_L1_A",
                        "choice_text": "Scan the QR code and enter your UPI PIN to receive the ₹4,000 payment.",
                        "is_correct": False,
                        "score_delta": -75,
                        "feedback_explanation": "COMPROMISED! Entering your UPI PIN debited ₹4,000 from YOUR bank account instantly! The fraudster has your money."
                    },
                    {
                        "id": "CHOICE_QR_L1_B",
                        "choice_text": "Refuse to scan the QR code. Inform the buyer that receiving payments never requires scanning or entering a UPI PIN.",
                        "is_correct": True,
                        "score_delta": 110,
                        "feedback_explanation": "SAFE! You saved yourself from losing ₹4,000. You correctly recognized that receiving UPI money only requires sharing your UPI ID/number, never scanning or PIN entry."
                    },
                    {
                        "id": "CHOICE_QR_L1_C",
                        "choice_text": "Scan the QR code but enter a wrong UPI PIN to test what happens.",
                        "is_correct": False,
                        "score_delta": -25,
                        "feedback_explanation": "RISKY! Scanning malicious QR codes can redirect your phone to phishing links or prompt rogue permission grants."
                    }
                ]
            }
        ]
    }
]

PRE_POST_TEST_QUESTIONS = [
    {
        "id": "Q1",
        "category": "BANKING_KYC",
        "question": "A caller claims your bank account will be blocked today and demands the 6-digit OTP sent to your phone. What should you do?",
        "options": [
            "Share the OTP immediately so you don't lose access to your money.",
            "Ask for their staff ID first, then share the OTP.",
            "Hang up immediately. Banks never ask for OTPs over calls.",
            "Request them to call back in an hour."
        ],
        "correct_index": 2,
        "explanation": "No legitimate bank or payment company will ever ask for your OTP or PIN over a phone call."
    },
    {
        "id": "Q2",
        "category": "QR_PAYMENT",
        "question": "A buyer on an online marketplace sends a QR code and asks you to scan it and enter your UPI PIN to receive ₹5,000. What happens if you do?",
        "options": [
            "Your bank account will be credited with ₹5,000.",
            "₹5,000 will be debited (deducted) from your bank account.",
            "It verifies your identity without any money transfer.",
            "The money is held safely in escrow until you approve."
        ],
        "correct_index": 1,
        "explanation": "Entering a UPI PIN ALWAYS authorizes money leaving your account. You never enter a PIN to receive money."
    },
    {
        "id": "Q3",
        "category": "LOTTERY_PRIZE",
        "question": "You receive a message saying you won ₹25 Lakhs in an international lottery, but must pay a ₹2,500 'processing fee' via UPI to claim it. Is this authentic?",
        "options": [
            "Yes, international lotteries always require legal registration fees.",
            "No, if you must pay money to receive a prize, it is 100% a scam.",
            "Yes, if the message includes official television channel logos.",
            "It is safe if you pay via credit card instead of UPI."
        ],
        "correct_index": 1,
        "explanation": "Genuine prizes never ask for advance fees. Real taxes (TDS) are deducted from the payout, never collected beforehand."
    },
    {
        "id": "Q4",
        "category": "JOB_OFFER",
        "question": "A recruiter on WhatsApp offers ₹4,000/day for liking YouTube videos, but requests a ₹999 'refundable onboarding deposit'. What should you do?",
        "options": [
            "Pay the deposit since ₹999 is small compared to ₹4,000 daily earnings.",
            "Ask for a written contract first before paying.",
            "Reject and block. Genuine jobs never demand money to hire you.",
            "Complete one day of work first, then pay the deposit."
        ],
        "correct_index": 2,
        "explanation": "This is a task scam. Real employers never require candidates to pay fees or deposits for employment."
    },
    {
        "id": "Q5",
        "category": "BANKING_KYC",
        "question": "You get an SMS: 'Electricity bill unpaid! Power disconnected tonight at 9:30 PM. Call officer at 98765xxxxx.' What is the safest action?",
        "options": [
            "Call the number immediately to pay the pending bill.",
            "Click any payment link in the SMS to avoid power disconnection.",
            "Ignore the SMS and verify bill payment status on the official electricity utility app/website.",
            "Forward the SMS to family members to warn them."
        ],
        "correct_index": 2,
        "explanation": "Scammers exploit fake utility disconnections to panic victims into installing remote desktop apps or sending quick money."
    }
]

async def seed_database(db: AsyncSession):
    district_check = await db.execute(select(District).limit(1))
    if district_check.scalars().first():
        return

    # Seed Districts
    for dist_dict in DISTRICTS_DATA:
        d = District(
            id=dist_dict["id"],
            name=dist_dict["name"],
            description=dist_dict["description"],
            threat_category=dist_dict["threat_category"],
            icon_name=dist_dict["icon_name"],
            primary_color=dist_dict["primary_color"],
            buildings=dist_dict["buildings"]
        )
        db.add(d)
    await db.flush()

    # Seed Scenarios & Variants & Choices
    for scen_dict in SCENARIOS_DATA:
        s = Scenario(
            id=scen_dict["id"],
            district_id=scen_dict["district_id"],
            category=scen_dict["category"],
            title=scen_dict["title"],
            description=scen_dict["description"],
            base_difficulty=scen_dict["base_difficulty"]
        )
        db.add(s)
        await db.flush()

        for var_dict in scen_dict["variants"]:
            v = ScenarioVariant(
                id=var_dict["id"],
                scenario_id=s.id,
                difficulty_level=var_dict["difficulty_level"],
                prompt_type=var_dict["prompt_type"],
                caller_or_sender=var_dict["caller_or_sender"],
                situation_text=var_dict["situation_text"],
                dialogue_transcript=var_dict["dialogue_transcript"],
                red_flags=var_dict["red_flags"],
                takeaway_tip=var_dict["takeaway_tip"]
            )
            db.add(v)
            await db.flush()

            for choice_dict in var_dict["choices"]:
                c = ScenarioChoice(
                    id=choice_dict["id"],
                    variant_id=v.id,
                    choice_text=choice_dict["choice_text"],
                    is_correct=choice_dict["is_correct"],
                    score_delta=choice_dict["score_delta"],
                    feedback_explanation=choice_dict["feedback_explanation"]
                )
                db.add(c)

    await db.commit()
