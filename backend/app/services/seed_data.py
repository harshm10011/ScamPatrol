from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, delete
from app.models import (
    District, Scenario, ScenarioVariant, ScenarioChoice,
    Participant, GameSession, PlayerResponse, CategoryMastery,
    Assessment, Badge
)

DISTRICTS_DATA = [
    {
        "id": "DIST_BANKING",
        "name": "Banking & Financial District",
        "description": "Financial core featuring high-rise banks, ATM kiosks, and digital payment servers. Prime target for KYC expiration frauds and OTP interception.",
        "threat_category": "BANKING_KYC",
        "icon_name": "Landmark",
        "primary_color": "#38BDF8",
        "buildings": [
            {"id": "BLD_APEX_BANK", "name": "Apex National Bank HQ", "role": "Central Bank Simulation", "coords": [-22, -22]},
            {"id": "BLD_ATM_HUB", "name": "Cyber Plaza ATM 24/7", "role": "ATM Skimming & OTP Kiosk", "coords": [-22, -8]},
            {"id": "BLD_FINTECH_HUB", "name": "Digital KYC Centre", "role": "Customer Verification Hub", "coords": [-8, -22]}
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
            {"id": "BLD_MARKET_BAZAAR", "name": "Central Promenade Bazaar", "role": "QR Scanner Counter", "coords": [22, 22]},
            {"id": "BLD_CASTLE_KEEP", "name": "Grand Metropolis Citadel", "role": "VIP & Tourist Mall", "coords": [22, -22]},
            {"id": "BLD_PAGODA_TEMPLE", "name": "Zen Heritage Shrine Pavilion", "role": "Artisan Stalls", "coords": [36, -22]}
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
            {"id": "BLD_TECH_PARK", "name": "Silicon Horizon Tech Campus", "role": "Job Offer Portal", "coords": [-22, 22]},
            {"id": "BLD_TALENT_TOWER", "name": "Horizon Recruitment Tower", "role": "Remote Work Verification", "coords": [-36, 22]},
            {"id": "BLD_INTERVIEW_LOUNGE", "name": "Apex Interview Lounge", "role": "Fee Deposit Trap", "coords": [-8, 22]}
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
            {"id": "BLD_RESIDENTIAL_ROWS", "name": "Sunnybrook Cottages & Gardens", "role": "Senior Citizen Phishing Calls", "coords": [22, 36]},
            {"id": "BLD_STUDENT_DORM", "name": "University Scholars Dorm", "role": "Gaming Prize & Social Phishing", "coords": [8, 22]},
            {"id": "BLD_COMMUNITY_PARK", "name": "Palms Community Garden", "role": "Neighbor Impersonation Alerts", "coords": [36, 36]}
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
            {"id": "BLD_CYBER_SPIRE_HQ", "name": "Cyber Defense Central Command", "role": "Crime Reporting & Toll-free 1930", "coords": [-7, 0]},
            {"id": "BLD_PUBLIC_SAFETY_BUREAU", "name": "Cyber Safety Literacy Bureau", "role": "Achievement & Mastery Hall", "coords": [7, 0]},
            {"id": "BLD_ARCHIVE", "name": "Scam Forensic Archives", "role": "Red-Flag Case Studies", "coords": [0, -10]}
        ]
    }
]

SCENARIOS_DATA = [
    # 1. Banking District: KYC SMS Smishing
    {
        "id": "SCEN_BANK_KYC",
        "district_id": "DIST_BANKING",
        "category": "BANKING_KYC",
        "title": "Urgent Bank Account Deactivation Threat",
        "description": "An urgent SMS warning that your bank account is suspended and demanding immediate verification via link.",
        "base_difficulty": "ROOKIE",
        "variants": [
            {
                "id": "VAR_BANK_L1",
                "difficulty_level": 1,
                "prompt_type": "SMS",
                "caller_or_sender": "VK-HDFCBK-INFO",
                "situation_text": "You receive an SMS styled with official bank branding warning that your netbanking access has been deactivated.",
                "dialogue_transcript": [
                    {"speaker": "SMS", "text": "Dear Customer, Your Netbanking access is SUSPENDED. Click http://hdfc-kyc-update-portal.net/verify to upload PAN card and re-activate within 24 hours."}
                ],
                "red_flags": [
                    "Suspicious domain: 'hdfc-kyc-update-portal.net' is a phishing URL, not official hdfcbank.com.",
                    "Banks never ask customers to upload PAN cards via generic SMS links.",
                    "Urgency countdown: 'within 24 hours' to provoke an impulse panic click."
                ],
                "takeaway_tip": "Always inspect the URL domain carefully before clicking. Banks only use their verified domains.",
                "choices": [
                    {
                        "id": "CHOICE_BANK_L1_A",
                        "choice_text": "Click the link and upload your PAN card photo to restore access.",
                        "is_correct": False,
                        "score_delta": -60,
                        "feedback_explanation": "COMPROMISED! The link is a credential harvesting phishing site designed to steal your documents and passwords."
                    },
                    {
                        "id": "CHOICE_BANK_L1_B",
                        "choice_text": "Do not click the link. Log in directly to the bank's official app or official website to check account alerts.",
                        "is_correct": True,
                        "score_delta": 100,
                        "feedback_explanation": "SAFE! Bypassing unverified SMS links and checking directly through the trusted official app protects your credentials."
                    }
                ]
            }
        ]
    },

    # 2. Banking District: Voice Call OTP Theft
    {
        "id": "SCEN_OTP_VOICE",
        "district_id": "DIST_BANKING",
        "category": "BANKING_KYC",
        "title": "Fraud Department OTP Theft Call",
        "description": "An aggressive phone call claiming an unauthorized ₹45,000 transaction occurred and demanding the OTP to cancel it.",
        "base_difficulty": "INTERMEDIATE",
        "variants": [
            {
                "id": "VAR_OTP_L2",
                "difficulty_level": 2,
                "prompt_type": "PHONE_CALL",
                "caller_or_sender": "+91 98112 34567 (National Bank Fraud Cell)",
                "situation_text": "An urgent caller claiming to be from the Bank Security Fraud Team says an unauthorized ₹45,000 transaction is pending.",
                "dialogue_transcript": [
                    {"speaker": "Caller", "text": "Sir, our fraud system detected an unauthorized debit of ₹45,000 on your debit card right now!"},
                    {"speaker": "You", "text": "What?! I didn't make any payment!"},
                    {"speaker": "Caller", "text": "I can reverse it immediately, but I need you to read aloud the 6-digit cancellation OTP just sent to your phone!"}
                ],
                "red_flags": [
                    "High stress pressure: Claiming an unauthorized ₹45,000 debit makes you panic and hand over the code.",
                    "There is NO SUCH THING as a 'cancellation OTP'. An OTP is ALWAYS an authorization to debit funds.",
                    "Caller is using a regular mobile number, not official bank communications."
                ],
                "takeaway_tip": "Never read an OTP over the phone. An OTP authorizes money leaving your account—it never cancels transactions.",
                "choices": [
                    {
                        "id": "CHOICE_OTP_L2_A",
                        "choice_text": "Read the OTP aloud to stop the fraudulent ₹45,000 transaction.",
                        "is_correct": False,
                        "score_delta": -70,
                        "feedback_explanation": "COMPROMISED! You just authorized the scammer to complete the wire transfer from your account!"
                    },
                    {
                        "id": "CHOICE_OTP_L2_B",
                        "choice_text": "Refuse to share the OTP, hang up immediately, and block your debit card in the official bank app.",
                        "is_correct": True,
                        "score_delta": 110,
                        "feedback_explanation": "SAFE! You blocked the real theft. Legitimate bank staff never ask for OTPs under any circumstances."
                    }
                ]
            }
        ]
    },

    # 3. Shopping District: Reverse QR Code Marketplace Scam
    {
        "id": "SCEN_QR_PAYMENT",
        "district_id": "DIST_SHOPPING",
        "category": "QR_PAYMENT",
        "title": "Reverse QR-Code Payment Trap on Marketplace",
        "description": "A buyer on an online marketplace sends a QR code claiming: 'Scan this QR code and enter your UPI PIN to RECEIVE payment.'",
        "base_difficulty": "ROOKIE",
        "variants": [
            {
                "id": "VAR_QR_L1",
                "difficulty_level": 1,
                "prompt_type": "QR_CODE",
                "caller_or_sender": "Buyer Captain Vikram (Marketplace Chat)",
                "situation_text": "You listed your used bicycle for ₹5,000. A buyer messages instantly and sends an image of a QR code.",
                "dialogue_transcript": [
                    {"speaker": "Buyer", "text": "I will buy the bicycle right away. My driver will pick it up tomorrow."},
                    {"speaker": "Buyer", "text": "Here is the PhonePe Merchant QR code for ₹5,000."},
                    {"speaker": "Buyer", "text": "Just scan this QR code with Google Pay and enter your UPI PIN so the money reaches your account!"}
                ],
                "red_flags": [
                    "FUNDAMENTAL UPI RULE: You NEVER need to enter your UPI PIN to RECEIVE money.",
                    "Entering your UPI PIN ALWAYS debits money from your bank account.",
                    "Scammer pretends to be an out-of-town officer to avoid meeting in person."
                ],
                "takeaway_tip": "Scanning a QR code and entering your PIN is ONLY for paying out. Receiving money only requires giving your phone number or UPI ID.",
                "choices": [
                    {
                        "id": "CHOICE_QR_L1_A",
                        "choice_text": "Scan the QR code and enter your UPI PIN to receive the ₹5,000 payment.",
                        "is_correct": False,
                        "score_delta": -75,
                        "feedback_explanation": "COMPROMISED! Entering your UPI PIN debited ₹5,000 from YOUR account immediately! The scammer took your money."
                    },
                    {
                        "id": "CHOICE_QR_L1_B",
                        "choice_text": "Refuse to scan. Remind the buyer that receiving payments never requires a PIN or scanning QR codes.",
                        "is_correct": True,
                        "score_delta": 110,
                        "feedback_explanation": "SAFE! You saved your money. You understood the core rule of digital payments."
                    }
                ]
            }
        ]
    },

    # 4. Shopping District: Fake Payment Proof Screenshot
    {
        "id": "SCEN_FAKE_PAYMENT_PROOF",
        "district_id": "DIST_SHOPPING",
        "category": "QR_PAYMENT",
        "title": "Fake UPI Screenshot with Green Tick",
        "description": "A customer in your shop shows a smartphone screen with a green checkmark showing 'Payment Successful ₹2,400', but no SMS or bank alert arrived.",
        "base_difficulty": "INTERMEDIATE",
        "variants": [
            {
                "id": "VAR_SCREENSHOT_L2",
                "difficulty_level": 2,
                "prompt_type": "SMS",
                "caller_or_sender": "Customer in Store",
                "situation_text": "A customer purchasing ₹2,400 of merchandise flashes a payment confirmation screen on his phone.",
                "dialogue_transcript": [
                    {"speaker": "Customer", "text": "See, here is the green tick! ₹2,400 sent via Paytm. The server is just slow today."},
                    {"speaker": "You", "text": "Wait, my UPI soundbox didn't announce the payment and I haven't received the bank credit SMS."},
                    {"speaker": "Customer", "text": "I'm in a huge hurry to catch my train, please pack my goods! The money will reflect in a few minutes!"}
                ],
                "red_flags": [
                    "Scammers use fake payment generator apps ('Spoof Paytm') that render realistic green ticks and transaction IDs.",
                    "Never trust the customer's screen. Trust ONLY your own bank credit notification or UPI soundbox.",
                    "Artificial urgency: 'In a huge hurry to catch a train' is designed to make you bypass verification."
                ],
                "takeaway_tip": "Never hand over goods until your own phone or UPI soundbox confirms money has actually credited into your bank account.",
                "choices": [
                    {
                        "id": "CHOICE_SCREENSHOT_A",
                        "choice_text": "Let the customer take the goods since the screenshot shows a green checkmark and transaction ID.",
                        "is_correct": False,
                        "score_delta": -50,
                        "feedback_explanation": "COMPROMISED! The screenshot was created with a fake payment app. The ₹2,400 was never sent."
                    },
                    {
                        "id": "CHOICE_SCREENSHOT_B",
                        "choice_text": "Politely ask the customer to wait until the credit confirms on your own merchant app or soundbox before releasing goods.",
                        "is_correct": True,
                        "score_delta": 100,
                        "feedback_explanation": "SAFE! Merchant best practice: Always verify transactions on your own terminal, never the buyer's screen."
                    }
                ]
            }
        ]
    },

    # 5. Employment District: YouTube/Telegram Task Scam
    {
        "id": "SCEN_JOB_OFFER",
        "district_id": "DIST_EMPLOYMENT",
        "category": "JOB_OFFER",
        "title": "Remote Work-From-Home High Salary Task Trap",
        "description": "An unsolicited recruiter message offering ₹5,000/day for liking videos, followed by demands for prepaid VIP deposit tiers.",
        "base_difficulty": "ROOKIE",
        "variants": [
            {
                "id": "VAR_JOB_L1",
                "difficulty_level": 1,
                "prompt_type": "SMS",
                "caller_or_sender": "+1 (555) 019-2834 (HR Consultant)",
                "situation_text": "You receive an unsolicited WhatsApp message from an international number offering an easy remote job.",
                "dialogue_transcript": [
                    {"speaker": "HR Recruiter", "text": "Hello! We reviewed your profile and selected you for a remote rating assistant role!"},
                    {"speaker": "HR Recruiter", "text": "Earn ₹4,000 daily by simply liking YouTube videos for 30 minutes a day."},
                    {"speaker": "HR Recruiter", "text": "To activate your employee portal, a refundable onboarding deposit of ₹1,200 is required today."}
                ],
                "red_flags": [
                    "Real employers pay you for your work; they NEVER ask you to pay them for a job.",
                    "Unrealistic salary: ₹4,000/day for liking videos is a classic lure.",
                    "Unsolicited messages from international numbers on messaging apps."
                ],
                "takeaway_tip": "Any job offer that requires you to deposit money or pay an 'onboarding fee' is an employment task scam.",
                "choices": [
                    {
                        "id": "CHOICE_JOB_L1_A",
                        "choice_text": "Pay the ₹1,200 deposit to try out the high daily earnings.",
                        "is_correct": False,
                        "score_delta": -50,
                        "feedback_explanation": "COMPROMISED! This is the infamous 'Task Scam'. They take your deposit and demand larger amounts for fake VIP tasks."
                    },
                    {
                        "id": "CHOICE_JOB_L1_B",
                        "choice_text": "Reject the offer immediately and block the contact. Legitimate jobs never charge candidates.",
                        "is_correct": True,
                        "score_delta": 100,
                        "feedback_explanation": "SAFE! You identified the classic task fraud scheme. Zero tolerance for upfront fees keeps you safe."
                    }
                ]
            }
        ]
    },

    # 6. Employment District: WhatsApp Crypto VIP Club
    {
        "id": "SCEN_CRYPTO_WHATSAPP",
        "district_id": "DIST_EMPLOYMENT",
        "category": "JOB_OFFER",
        "title": "Insider Crypto Trading & VIP Wealth Group",
        "description": "You are added to a WhatsApp group where members share screenshots of massive 300% returns on a private crypto exchange.",
        "base_difficulty": "INTERMEDIATE",
        "variants": [
            {
                "id": "VAR_CRYPTO_L2",
                "difficulty_level": 2,
                "prompt_type": "SMS",
                "caller_or_sender": "WhatsApp Group: 'VIP Institutional Wealth #8'",
                "situation_text": "You are added to a group with 80 members celebrating huge crypto profits using a mentor's private trading terminal.",
                "dialogue_transcript": [
                    {"speaker": "Admin Mentor", "text": "Our AI algorithmic trade just closed with 350% profit today! Congratulations to all VIP members."},
                    {"speaker": "Member Rahul", "text": "Thank you sir! I invested ₹20,000 yesterday and my balance is now ₹90,000!"},
                    {"speaker": "Admin Mentor", "text": "Only 3 slots remaining for new members. Transfer ₹10,000 to our institutional wallet to begin."}
                ],
                "red_flags": [
                    "Group members sharing profits are fake bot accounts controlled by the syndicate to create social proof and FOMO.",
                    "Guaranteed returns of 300% in days are financially impossible and illegal.",
                    "The trading website is a manipulated mockup where balances look high, but withdrawals are permanently blocked."
                ],
                "takeaway_tip": "Beware of random investment groups. If an investment guarantees astronomical returns with zero risk, it is fraudulent.",
                "choices": [
                    {
                        "id": "CHOICE_CRYPTO_A",
                        "choice_text": "Transfer ₹10,000 to test the trading platform since other members are making profits.",
                        "is_correct": False,
                        "score_delta": -65,
                        "feedback_explanation": "COMPROMISED! The entire group was staged. Your ₹10,000 is gone and withdrawals will demand more 'tax fees'."
                    },
                    {
                        "id": "CHOICE_CRYPTO_B",
                        "choice_text": "Exit and report the WhatsApp group. Regulated investments are never handled through anonymous messaging groups.",
                        "is_correct": True,
                        "score_delta": 110,
                        "feedback_explanation": "SAFE! You recognized the pig-butchering investment fraud pattern. Reporting the group protects others."
                    }
                ]
            }
        ]
    },

    # 7. Residential District: KBC Prize Lottery Hoax
    {
        "id": "SCEN_LOTTERY_SMS",
        "district_id": "DIST_RESIDENTIAL",
        "category": "LOTTERY_PRIZE",
        "title": "Viral Kaun Banega Crorepati Lucky Draw Lottery",
        "description": "A congratulatory SMS announcing a ₹25,00,000 cash prize won in a national lucky draw, requesting processing fee transfer.",
        "base_difficulty": "ROOKIE",
        "variants": [
            {
                "id": "VAR_LOTTERY_L1",
                "difficulty_level": 1,
                "prompt_type": "SMS",
                "caller_or_sender": "+91 88990 11223",
                "situation_text": "Your phone receives a message with a prize certificate graphic claiming you won ₹25 Lakhs.",
                "dialogue_transcript": [
                    {"speaker": "Message", "text": "CONGRATULATIONS!! Your mobile number won ₹25,00,000 in the All-India Grand Lucky Draw 2026!"},
                    {"speaker": "Message", "text": "To claim your cheque, send WhatsApp message to Officer Rana at 9876543210 with code #WIN777."},
                    {"speaker": "Message", "text": "*A nominal government registration & clearance fee of ₹3,500 must be deposited to release funds.*"}
                ],
                "red_flags": [
                    "You cannot win a lottery or contest that you never entered.",
                    "Legitimate lotteries NEVER ask the winner to pay an upfront 'processing fee' via UPI.",
                    "Sent from an unverified personal mobile number using television logos illegally."
                ],
                "takeaway_tip": "If you are asked to pay money to receive prize money, it is 100% a scam. Real taxes are deducted at source (TDS).",
                "choices": [
                    {
                        "id": "CHOICE_LOTTERY_L1_A",
                        "choice_text": "Pay the ₹3,500 registration fee via UPI because ₹25 Lakhs is worth the risk.",
                        "is_correct": False,
                        "score_delta": -60,
                        "feedback_explanation": "COMPROMISED! You just lost ₹3,500. The scammers will ask for customs fee and GST, and no prize exists."
                    },
                    {
                        "id": "CHOICE_LOTTERY_L1_B",
                        "choice_text": "Mark as spam, block the sender, and report to National Cyber Crime Portal (1930).",
                        "is_correct": True,
                        "score_delta": 100,
                        "feedback_explanation": "SAFE! You identified the classic advance-fee lottery scam. Zero engagement protects your wallet."
                    }
                ]
            }
        ]
    },

    # 8. Residential District: AI Voice Clone Emergency Scam (Matches User's Reference!)
    {
        "id": "SCEN_AI_DEEPFAKE",
        "district_id": "DIST_RESIDENTIAL",
        "category": "LOTTERY_PRIZE",
        "title": "AI Deepfake Voice Emergency Impersonation",
        "description": "A panicked phone call that sounds exactly like your family member claiming they were in a car accident and need money immediately.",
        "base_difficulty": "ADVANCED",
        "variants": [
            {
                "id": "VAR_DEEPFAKE_L3",
                "difficulty_level": 3,
                "prompt_type": "PHONE_CALL",
                "caller_or_sender": "+91 70112 88990 (Unknown Caller)",
                "situation_text": "A phone call arrives from an unfamiliar number. The caller's voice sounds remarkably like your grandchild/relative.",
                "dialogue_transcript": [
                    {"speaker": "Caller (Relative Voice)", "text": "Grandma, it's me! I've been in a terrible accident and my phone broke!"},
                    {"speaker": "Caller (Relative Voice)", "text": "The other driver is threatening to call the police unless I pay for damages right now!"},
                    {"speaker": "Caller (Relative Voice)", "text": "Please don't tell Mom and Dad yet—I just need you to send ₹35,000 via UPI to this number right away!"}
                ],
                "red_flags": [
                    "AI Voice Cloning: Scammers extract 3 seconds of voice audio from social media videos to clone family voices realistically.",
                    "Secretive urgency: 'Please don't tell Mom and Dad' prevents you from verifying with family members.",
                    "Demands money sent to an unfamiliar personal UPI ID or account."
                ],
                "takeaway_tip": "Always hang up and call your family member directly on their known regular phone number to verify any emergency story.",
                "choices": [
                    {
                        "id": "CHOICE_DEEPFAKE_A",
                        "choice_text": "Transfer the ₹35,000 immediately to protect your relative from getting arrested.",
                        "is_correct": False,
                        "score_delta": -80,
                        "feedback_explanation": "COMPROMISED! It was an AI voice clone synthesized from social media reels. Your relative was never in an accident."
                    },
                    {
                        "id": "CHOICE_DEEPFAKE_B",
                        "choice_text": "Hang up immediately and call your relative and parents on their real phone numbers to verify.",
                        "is_correct": True,
                        "score_delta": 120,
                        "feedback_explanation": "SAFE! You defeated an advanced AI voice cloning attack by following the golden rule: Always verify out-of-band."
                    }
                ]
            }
        ]
    },

    # 9. Residential District: Electricity Bill Disconnection Alert
    {
        "id": "SCEN_ELECTRICITY_BILL",
        "district_id": "DIST_RESIDENTIAL",
        "category": "BANKING_KYC",
        "title": "Urgent Electricity Meter Power Cut Warning",
        "description": "An SMS warning that your home power will be disconnected at 9:30 PM tonight due to an unpaid bill, urging you to call an officer.",
        "base_difficulty": "ROOKIE",
        "variants": [
            {
                "id": "VAR_POWER_L1",
                "difficulty_level": 1,
                "prompt_type": "SMS",
                "caller_or_sender": "+91 97766 55443",
                "situation_text": "At 7:00 PM, you receive an alarming SMS threatening that your home electricity will be cut off tonight.",
                "dialogue_transcript": [
                    {"speaker": "SMS", "text": "Dear Consumer, your electricity power will be disconnected tonight at 9:30 PM from the electric office because your previous month bill was not updated."},
                    {"speaker": "SMS", "text": "Please immediately contact our electricity officer Mr. Verma at 9876543210 to avoid disconnection."}
                ],
                "red_flags": [
                    "Electricity distribution companies NEVER send disconnection notices from 10-digit mobile phone numbers.",
                    "Official utility notices always include your Consumer Account Number (CA Number) and give multi-day formal notice.",
                    "Calling the number connects you to scammers who trick you into installing remote access apps (AnyDesk/TeamViewer)."
                ],
                "takeaway_tip": "Utility providers never disconnect power based on a casual SMS. Always check your bill status on the official electricity utility app.",
                "choices": [
                    {
                        "id": "CHOICE_POWER_A",
                        "choice_text": "Call the officer's phone number in the SMS to pay the bill before power is cut off.",
                        "is_correct": False,
                        "score_delta": -50,
                        "feedback_explanation": "COMPROMISED! The fake officer instructs you to download an app that gives them remote access to your bank accounts."
                    },
                    {
                        "id": "CHOICE_POWER_B",
                        "choice_text": "Ignore the phone number in the SMS. Open the official utility app or visit your local electricity counter to verify.",
                        "is_correct": True,
                        "score_delta": 100,
                        "feedback_explanation": "SAFE! You recognized the electricity disconnection scam. Checking through the verified utility app protects your device."
                    }
                ]
            }
        ]
    },

    # 10. Public Cyber Safety / Boss: Digital Arrest Fake CBI Video Call
    {
        "id": "SCEN_DIGITAL_ARREST",
        "district_id": "DIST_PUBLIC_INFO",
        "category": "PUBLIC_SAFETY",
        "title": "CBI Digital Arrest & Narcotics Courier Trap",
        "description": "A high-pressure video call with individuals dressed in police uniforms claiming a parcel in your name contains narcotics and forged passports.",
        "base_difficulty": "BOSS",
        "variants": [
            {
                "id": "VAR_ARREST_BOSS",
                "difficulty_level": 4,
                "prompt_type": "PHONE_CALL",
                "caller_or_sender": "+91 11 2345 6789 (Cyber Crime Police HQ)",
                "situation_text": "You receive a video call showing an official-looking police station backdrop with men in uniform and a government logo.",
                "dialogue_transcript": [
                    {"speaker": "Inspector", "text": "This is Inspector Deshmukh from the Cyber Crime Investigation Cell. A FedEx parcel sent from Mumbai to Thailand in your name was intercepted!"},
                    {"speaker": "Inspector", "text": "The parcel contained 5 fake passports and 150 grams of MDMA narcotics. An arrest warrant has been issued in your name!"},
                    {"speaker": "Inspector", "text": "You are placed under 'DIGITAL ARREST'. You must remain on video camera and transfer ₹1,50,000 to the Reserve Bank verification escrow account immediately to prove your innocence!"}
                ],
                "red_flags": [
                    "THERE IS NO LEGAL CONCEPT OF 'DIGITAL ARREST' in Indian law. Law enforcement never arrests or interrogates citizens over Skype/WhatsApp video calls.",
                    "Police and CBI NEVER demand money transfers or 'verification deposits' to prove innocence or cancel warrants.",
                    "Scammers set up fake studio rooms with police flags, uniforms, and forged seals to intimidate victims."
                ],
                "takeaway_tip": "If anyone threatens you with 'digital arrest' or demands money on a video call, disconnect immediately and report to the National Cyber Crime Helpline at 1930.",
                "choices": [
                    {
                        "id": "CHOICE_ARREST_A",
                        "choice_text": "Comply with the digital arrest and transfer the ₹1,50,000 to the verification escrow account to avoid going to jail.",
                        "is_correct": False,
                        "score_delta": -100,
                        "feedback_explanation": "DEVASTATING COMPROMISE! You fell for the notorious 'Digital Arrest' scam. You lost ₹1.5 Lakhs to an international cyber syndicate."
                    },
                    {
                        "id": "CHOICE_ARREST_B",
                        "choice_text": "Disconnect the video call immediately. Call the National Cyber Crime Helpline (1930) and visit your local police station.",
                        "is_correct": True,
                        "score_delta": 150,
                        "feedback_explanation": "HEROIC DEFENSE! You defeated the Boss threat! Digital Arrest is a complete hoax. Law enforcement never interrogates or demands fees over video."
                    }
                ]
            }
        ]
    }
]

PRE_POST_TEST_QUESTIONS = [
    # --- LEVEL 1: ROOKIE (Fundamentals) ---
    {
        "id": "Q1",
        "category": "BANKING_KYC",
        "difficulty": "ROOKIE",
        "difficulty_level": 1,
        "channel": "PHONE_CALL",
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
        "difficulty": "ROOKIE",
        "difficulty_level": 1,
        "channel": "QR_CODE",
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
        "difficulty": "ROOKIE",
        "difficulty_level": 1,
        "channel": "SMS",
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
        "difficulty": "ROOKIE",
        "difficulty_level": 1,
        "channel": "WHATSAPP_TELEGRAM",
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
        "category": "PUBLIC_SAFETY",
        "difficulty": "ROOKIE",
        "difficulty_level": 1,
        "channel": "VIDEO_CALL",
        "question": "Someone in police uniform on a WhatsApp video call tells you that you are under 'Digital Arrest' and must transfer ₹1 Lakh to prove innocence. What is true?",
        "options": [
            "Digital Arrest is a real cyber law and you must obey immediately.",
            "There is no legal concept of 'Digital Arrest' in India. Police never demand money transfers on video calls.",
            "You should ask for their badge number before sending the money.",
            "You must transfer the money but keep the transaction receipt."
        ],
        "correct_index": 1,
        "explanation": "Indian law has no provision for 'Digital Arrest'. It is a complete fraud syndicate technique."
    },

    # --- LEVEL 2: INTERMEDIATE (Tactical Traps & Deceptions) ---
    {
        "id": "Q6",
        "category": "UTILITY",
        "difficulty": "INTERMEDIATE",
        "difficulty_level": 2,
        "channel": "SMS",
        "question": "An SMS from a 10-digit number says your electricity will be disconnected at 9:30 PM for non-payment, and gives an 'officer's mobile number'. What is the safest action?",
        "options": [
            "Call the number immediately to pay the pending bill.",
            "Download the 'recharge APK' they send over WhatsApp.",
            "Ignore the SMS number; check your bill directly on your official state electricity board app.",
            "Forward the message to your neighbors to alert them."
        ],
        "correct_index": 2,
        "explanation": "Utility boards never send disconnection notices from random personal 10-digit numbers or instruct users to call personal mobile phones."
    },
    {
        "id": "Q7",
        "category": "IMPERSONATION",
        "difficulty": "INTERMEDIATE",
        "difficulty_level": 2,
        "channel": "SEARCH_AD",
        "question": "You search Google for 'Airlines Customer Care' and call the top sponsored result. The agent asks you to install 'AnyDesk' to process your ₹1,500 flight refund. Why is this dangerous?",
        "options": [
            "AnyDesk is a screen-sharing app that lets scammers see your banking passwords and OTPs in real-time.",
            "AnyDesk uses too much mobile data and crashes your phone.",
            "AnyDesk only works on laptop computers, not mobile phones.",
            "The refund will take 7 days instead of instant transfer."
        ],
        "correct_index": 0,
        "explanation": "Scammers buy Google Search Ads with fake helpline numbers. Remote desktop apps like AnyDesk give them total control to steal credentials from your screen."
    },
    {
        "id": "Q8",
        "category": "FINANCIAL",
        "difficulty": "INTERMEDIATE",
        "difficulty_level": 2,
        "channel": "ROGUE_APK",
        "question": "You are added to a WhatsApp stock trading club offering 400% returns on pre-IPO shares through a downloadable '.apk' file. What is the fatal red flag?",
        "options": [
            "The app offers 400% returns instead of 500%.",
            "SEBI-registered brokers never distribute trading apps via third-party APK links or WhatsApp.",
            "WhatsApp groups are only for friends, not financial advisors.",
            "IPO shares can only be bought on Saturdays."
        ],
        "correct_index": 1,
        "explanation": "SEBI-certified brokers must operate through verified app stores and official Demat accounts. Unregulated APK trading platforms simulate fake profits to steal deposits."
    },
    {
        "id": "Q9",
        "category": "PAYMENT",
        "difficulty": "INTERMEDIATE",
        "difficulty_level": 2,
        "channel": "SMS",
        "question": "You receive an SMS: 'Your 9,850 Credit Card Reward Points worth ₹4,925 expire tonight. Click sbi-rewards-points.site to redeem.' What will happen on this page?",
        "options": [
            "Your bank account is credited with ₹4,925 cashback.",
            "It asks for your 16-digit card number, CVV, and OTP to drain your credit card balance.",
            "It safely converts points to Amazon shopping vouchers.",
            "The bank extends your points validity by 12 months."
        ],
        "correct_index": 1,
        "explanation": "Banks never redeem reward points to cash via generic .site/.top SMS links. This is credential harvesting phishing designed to steal your CVV and OTP."
    },
    {
        "id": "Q10",
        "category": "EXTORTION",
        "difficulty": "INTERMEDIATE",
        "difficulty_level": 2,
        "channel": "ROGUE_APK",
        "question": "An instant loan app offers ₹20,000 in 2 minutes with no credit check, but requires permission to access your 'Full Contacts List' and 'Photo Gallery'. Why does it want this?",
        "options": [
            "To automatically verify your family co-signers.",
            "To store backups of your camera pictures in the cloud.",
            "To blackmail you and your contacts with morphed defamatory messages if you don't pay exorbitant illegal fees.",
            "RBI guidelines mandate photo gallery sharing for all digital loans."
        ],
        "correct_index": 2,
        "explanation": "Predatory rogue loan apps scrape your contact book and private photos to extort and harass your relatives. Legitimate NBFCs never ask for photo gallery permissions."
    },

    # --- LEVEL 3: DETECTIVE PRO (Advanced & Subtle Modern Attacks) ---
    {
        "id": "Q11",
        "category": "AI_TECH",
        "difficulty": "DETECTIVE",
        "difficulty_level": 3,
        "channel": "PHONE_CALL",
        "question": "You receive a phone call with your daughter's exact voice crying hysterically: 'Dad, I had a car crash, police arrested me, talk to this officer!' How should you verify if it's AI cloned?",
        "options": [
            "Ask the caller to send a photo of the crash scene.",
            "Hang up immediately and call your daughter's real phone number or your agreed family safe word.",
            "Transfer ₹20,000 bail money first so she doesn't go to jail.",
            "Check if the caller's phone number shows 'Verified' on Truecaller."
        ],
        "correct_index": 1,
        "explanation": "Generative AI can clone anyone's voice with emotional distress from just 3 seconds of audio. Always hang up and dial their trusted personal phone number or use a secret family safe word."
    },
    {
        "id": "Q12",
        "category": "TELECOM",
        "difficulty": "DETECTIVE",
        "difficulty_level": 3,
        "channel": "SMS",
        "question": "A caller claiming to be from your telecom provider says your 4G SIM will expire tonight, and asks you to send an SMS with 'SIM <20-digit number>' to 121. What attack is this?",
        "options": [
            "A standard mandatory 5G frequency upgrade procedure.",
            "A SIM Swap Attack that deactivates your phone and transfers your phone number (and all OTPs) to the scammer.",
            "A complimentary 100GB data promotion.",
            "A network signal booster request."
        ],
        "correct_index": 1,
        "explanation": "Sending your SIM card's 20-digit barcode (ICCID) triggers an unauthorized SIM swap. Your SIM will die and the attacker will receive all your 2FA bank OTPs."
    },
    {
        "id": "Q13",
        "category": "BLACKMAIL",
        "difficulty": "DETECTIVE",
        "difficulty_level": 3,
        "channel": "VIDEO_CALL",
        "question": "You answer an unknown WhatsApp video call and see explicit video. The call ends in 4 seconds. Minutes later, they send morphed clips with your face demanding ₹50,000. What is the correct response?",
        "options": [
            "Pay the ₹50,000 immediately so they delete the video permanently.",
            "Negotiate to pay ₹5,000 to buy time.",
            "Do NOT pay a single rupee. Block the numbers, make social profiles private, and file a complaint at 1930 / cybercrime.gov.in.",
            "Delete your WhatsApp account and destroy your phone."
        ],
        "correct_index": 2,
        "explanation": "Never pay extortion money—paying proves you are intimidated and leads to repeated, higher demands. Immediately report to 1930 and lock your social privacy."
    },
    {
        "id": "Q14",
        "category": "BANKING_KYC",
        "difficulty": "DETECTIVE",
        "difficulty_level": 3,
        "channel": "SMS",
        "question": "Which of the following SMS sender headers represents a legitimate, telecom-registered Indian commercial bank rather than an unregistered spoof?",
        "options": [
            "+91-9820012345",
            "AX-HDFCBK (6-character registered DLT header)",
            "HDFC_BANK_SECURE (WhatsApp display name)",
            "alerts@hdfc-verification-gateway.com"
        ],
        "correct_index": 1,
        "explanation": "TRAI regulations require all official Indian banks to send transaction SMS through a 6-character alphanumeric DLT header (like AX-HDFCBK or VM-SBIINB), never personal 10-digit mobile numbers."
    },
    {
        "id": "Q15",
        "category": "PUBLIC_SAFETY",
        "difficulty": "DETECTIVE",
        "difficulty_level": 3,
        "channel": "PHONE_CALL",
        "question": "If you inadvertently fall victim to an online financial cyber fraud, what is the single most critical immediate step within the first 'Golden Hour'?",
        "options": [
            "Wait 48 hours to see if the bank reverses the charge automatically.",
            "Call the National Cyber Crime Helpline at 1930 immediately to freeze the funds across banking conduits.",
            "Post on Twitter/X tagging the police.",
            "Change your email address password."
        ],
        "correct_index": 1,
        "explanation": "Calling 1930 (Citizen Financial Cyber Fraud Reporting System) within the Golden Hour triggers real-time API holds on the scammer's beneficiary bank and wallet accounts before they can cash out."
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

async def reset_all_data(db: AsyncSession):
    """Resets all player records, scores, sessions, and re-seeds districts and scenarios cleanly."""
    await db.execute(delete(PlayerResponse))
    await db.execute(delete(Assessment))
    await db.execute(delete(Badge))
    await db.execute(delete(CategoryMastery))
    await db.execute(delete(GameSession))
    await db.execute(delete(Participant))
    await db.execute(delete(ScenarioChoice))
    await db.execute(delete(ScenarioVariant))
    await db.execute(delete(Scenario))
    await db.execute(delete(District))
    await db.commit()

    # Re-seed fresh
    await seed_database(db)
