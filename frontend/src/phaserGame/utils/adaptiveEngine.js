const STORAGE_KEY = 'cyber_scam_city_history_v1'

export const RED_FLAG_IDS = [
  'personal_number',
  'urgency_tactic',
  'link_phishing',
  'otp_sharing',
]

const CRITICAL_FLAGS = new Set(['otp_sharing', 'link_phishing'])

export function createDefaultHistory() {
  return {
    mistakes: {
      personal_number: 0,
      urgency_tactic: 0,
      link_phishing: 0,
      otp_sharing: 0,
    },
    safetyScore: 50,
    badges: [],
    currentRound: 1,
    lastAttempt: null,
  }
}

/**
 * Returns true if localStorage contains saved Cyber Scam City progress.
 */
export function hasSavedProgress() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return false
    const parsed = JSON.parse(raw)
    return Boolean(
      parsed?.lastAttempt ||
        (parsed?.currentRound ?? 1) > 1 ||
        (Array.isArray(parsed?.badges) && parsed.badges.length > 0),
    )
  } catch {
    return false
  }
}

/**
 * Clears saved progress from localStorage and returns a clean default history.
 */
export function resetHistory() {
  try {
    window.localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Ignore storage removal errors
  }
  return createDefaultHistory()
}

/**
 * Loads persisted mistake history, safety score, round, and badges from localStorage.
 */
export function loadHistory() {
  const fallback = createDefaultHistory()
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    return {
      mistakes: {
        ...fallback.mistakes,
        ...(parsed?.mistakes || {}),
      },
      safetyScore:
        typeof parsed?.safetyScore === 'number'
          ? Math.max(0, Math.min(100, parsed.safetyScore))
          : fallback.safetyScore,
      badges: Array.isArray(parsed?.badges) ? parsed.badges : [],
      currentRound:
        typeof parsed?.currentRound === 'number' && parsed.currentRound >= 1
          ? Math.min(3, parsed.currentRound)
          : 1,
      lastAttempt: parsed?.lastAttempt || null,
    }
  } catch {
    return fallback
  }
}

/**
 * Persists player mistake history and progression to localStorage.
 */
export function saveHistory(history) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(history))
  } catch {
    // Ignore storage quota / privacy mode failures gracefully
  }
}

/**
 * Updates and persists the player's current round number.
 */
export function setCurrentRound(history, roundNumber) {
  const nextHistory = {
    ...history,
    currentRound: Math.max(1, Math.min(3, Number(roundNumber) || 1)),
  }
  saveHistory(nextHistory)
  return nextHistory
}

/**
 * Records a completed scenario attempt, updates Safety Score & mistake counts,
 * and unlocks the "OTP Guardian" badge when passed with zero critical mistakes.
 */
export function recordAttempt(history, attempt) {
  const {
    scenarioId,
    difficulty = 1,
    variant = 'bank_kyc',
    passed = false,
    missedFlags = [],
    spottedFlags = [],
  } = attempt

  const nextMistakes = { ...history.mistakes }
  missedFlags.forEach((flag) => {
    if (Object.prototype.hasOwnProperty.call(nextMistakes, flag)) {
      nextMistakes[flag] += 1
    }
  })

  const criticalMistakes = missedFlags.filter((flag) => CRITICAL_FLAGS.has(flag)).length
  const delta = passed ? (criticalMistakes === 0 ? 20 : 10) : -15
  const prevScore = history.safetyScore ?? 50
  const nextScore = Math.max(0, Math.min(100, prevScore + delta))
  const scoreDelta = nextScore - prevScore

  const nextBadges = [...(history.badges || [])]
  const newlyUnlockedBadges = []
  if (passed && criticalMistakes === 0 && !nextBadges.includes('OTP Guardian')) {
    nextBadges.push('OTP Guardian')
    newlyUnlockedBadges.push('OTP Guardian')
  }

  const nextHistory = {
    mistakes: nextMistakes,
    safetyScore: nextScore,
    badges: nextBadges,
    currentRound: history.currentRound ?? 1,
    lastAttempt: {
      scenarioId,
      difficulty,
      variant,
      passed,
      missedFlags,
      spottedFlags,
      criticalMistakes,
      timestamp: Date.now(),
    },
  }

  saveHistory(nextHistory)
  return { nextHistory, newlyUnlockedBadges, criticalMistakes, scoreDelta }
}

/**
 * Determines the next scenario configuration based on player mistake history.
 */
export function getNextScenarioConfig(history) {
  const last = history?.lastAttempt
  const fellInDiff1 =
    last?.difficulty === 1 &&
    !last?.passed &&
    (last?.missedFlags?.includes('otp_sharing') ||
      last?.missedFlags?.includes('urgency_tactic'))

  const hasOtpOrUrgencyHistory =
    (history?.mistakes?.otp_sharing || 0) > 0 ||
    (history?.mistakes?.urgency_tactic || 0) > 0

  if (fellInDiff1 || hasOtpOrUrgencyHistory) {
    return {
      scenarioId: 'fake_bank_call',
      difficulty: 2,
      variant: 'refund_scam',
    }
  }

  return {
    scenarioId: 'fake_bank_call',
    difficulty: 1,
    variant: 'bank_kyc',
  }
}
