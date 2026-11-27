export const RED_FLAG_META = {
  personal_number: {
    id: 'personal_number',
    label: 'Personal Mobile Number',
    explanation:
      'Legitimate banks and electricity boards call from verified toll-free or official numbers, never from random 10-digit personal mobile numbers.',
  },
  urgency_tactic: {
    id: 'urgency_tactic',
    label: 'Urgency & Panic Pressure',
    explanation:
      'Scammers invent 5–10 minute deadlines so you rush into acting without checking your official app.',
  },
  link_phishing: {
    id: 'link_phishing',
    label: 'Suspicious Phishing Link',
    explanation:
      'Unverified shortened or lookalike web links sent during a call are designed to steal your banking credentials.',
  },
  otp_sharing: {
    id: 'otp_sharing',
    label: 'OTP Sharing Request',
    explanation:
      'Never share an OTP with anyone—an OTP authorizes outgoing payments from your account, never incoming refunds or KYC checks.',
  },
}

export const SCENARIO_1_VARIANTS = {
  bank_kyc: {
    scenarioId: 'fake_bank_call',
    difficulty: 1,
    variant: 'bank_kyc',
    title: 'Fake Bank Security Call',
    callerName: 'Bank Security Desk',
    callerNumber: '+91 98765-43210',
    callerTag: 'Unverified Personal Mobile',
    redFlags: ['personal_number', 'urgency_tactic', 'link_phishing', 'otp_sharing'],
    startNode: 'opening',
    nodes: {
      opening: {
        speaker: 'Caller',
        text: '“Hello! This is Bank Security. Your ATM card will be permanently blocked in 10 minutes due to pending KYC. Act immediately!”',
        choices: [
          {
            id: 'd1_spot_number',
            label: '“Wait—why are you calling from a personal mobile number instead of the bank helpline?”',
            spotted: ['personal_number'],
            nextNode: 'link_or_otp',
          },
          {
            id: 'd1_panic',
            label: '“Oh no! I need my card today—please tell me what to do fast!”',
            missed: ['personal_number', 'urgency_tactic'],
            nextNode: 'link_or_otp',
          },
          {
            id: 'd1_hangup_safe',
            label: '“I will check my official bank app directly. Hanging up now.”',
            spotted: ['personal_number', 'urgency_tactic', 'link_phishing', 'otp_sharing'],
            outcome: 'pass',
          },
        ],
      },
      link_or_otp: {
        speaker: 'Caller',
        text: '“There is no time to visit a branch! Either open the SMS link bit.ly/bank-kyc-fast or read out the 6-digit OTP just sent to your phone.”',
        choices: [
          {
            id: 'd1_share_otp_now',
            label: '“Okay, my 6-digit OTP is 482910. Please keep my card active.”',
            missed: ['link_phishing', 'otp_sharing'],
            outcome: 'fail',
          },
          {
            id: 'd1_click_link',
            label: '“Let me open that bit.ly link first to see the form.”',
            missed: ['link_phishing'],
            nextNode: 'otp_push',
          },
          {
            id: 'd1_refuse_both',
            label: '“Banks never ask for OTPs or send shortened KYC links. Goodbye!”',
            spotted: ['link_phishing', 'otp_sharing'],
            outcome: 'pass',
          },
        ],
      },
      otp_push: {
        speaker: 'Caller',
        text: '“The portal shows your card locking in 60 seconds! Read me the 6-digit OTP right now to complete verification.”',
        choices: [
          {
            id: 'd1_share_otp_late',
            label: '“Fine, the OTP is 482910.”',
            missed: ['otp_sharing'],
            outcome: 'fail',
          },
          {
            id: 'd1_refuse_late',
            label: '“No! I never share an OTP on a call. Disconnecting now.”',
            spotted: ['otp_sharing'],
            outcome: 'pass',
          },
        ],
      },
    },
  },

  refund_scam: {
    scenarioId: 'fake_bank_call',
    difficulty: 2,
    variant: 'refund_scam',
    title: 'Electricity Bill Cashback Scam',
    callerName: 'PowerPay Refund Desk',
    callerNumber: '+91 91234-56789',
    callerTag: 'Personal Mobile • Reward Lure',
    redFlags: ['personal_number', 'urgency_tactic', 'link_phishing', 'otp_sharing'],
    startNode: 'opening',
    nodes: {
      opening: {
        speaker: 'Caller',
        text: '“You received a ₹5,000 electricity bill cashback/refund—share the OTP to credit it to your account. Hurry, the refund window closes in 5 minutes!”',
        choices: [
          {
            id: 'd2_question_caller',
            label: '“Why is a government electricity cashback coming from a personal mobile number?”',
            spotted: ['personal_number'],
            nextNode: 'refund_verify',
          },
          {
            id: 'd2_tempted',
            label: '“₹5,000 cashback! How do I claim it before the 5-minute timer expires?”',
            missed: ['personal_number', 'urgency_tactic'],
            nextNode: 'refund_verify',
          },
          {
            id: 'd2_hangup_safe',
            label: '“You never need an OTP to receive a refund. I will verify in my official electricity app.”',
            spotted: ['personal_number', 'urgency_tactic', 'link_phishing', 'otp_sharing'],
            outcome: 'pass',
          },
        ],
      },
      refund_verify: {
        speaker: 'Caller',
        text: '“Just confirm on pay-refund-claim.in or read the 6-digit OTP that arrived so our automated desk can deposit ₹5,000 immediately.”',
        choices: [
          {
            id: 'd2_share_otp',
            label: '“Sure, the 6-digit OTP is 739204—please credit the ₹5,000.”',
            missed: ['link_phishing', 'otp_sharing'],
            outcome: 'fail',
          },
          {
            id: 'd2_open_link',
            label: '“Let me open pay-refund-claim.in to check the refund status.”',
            missed: ['link_phishing'],
            nextNode: 'otp_final_lure',
          },
          {
            id: 'd2_refuse_both',
            label: '“OTPs only approve outgoing debits, and that domain looks fake. Hanging up!”',
            spotted: ['link_phishing', 'otp_sharing'],
            outcome: 'pass',
          },
        ],
      },
      otp_final_lure: {
        speaker: 'Caller',
        text: '“Your ₹5,000 refund is queued! Read out the 6-digit confirmation OTP in the next 30 seconds or it cancels.”',
        choices: [
          {
            id: 'd2_share_otp_late',
            label: '“Alright, the OTP is 739204.”',
            missed: ['otp_sharing'],
            outcome: 'fail',
          },
          {
            id: 'd2_refuse_late',
            label: '“No! Receiving money never requires an OTP. Goodbye.”',
            spotted: ['otp_sharing'],
            outcome: 'pass',
          },
        ],
      },
    },
  },
}

export function getScenarioVariant(config) {
  if (config?.variant && SCENARIO_1_VARIANTS[config.variant]) {
    return SCENARIO_1_VARIANTS[config.variant]
  }
  if (config?.difficulty === 2) {
    return SCENARIO_1_VARIANTS.refund_scam
  }
  return SCENARIO_1_VARIANTS.bank_kyc
}
