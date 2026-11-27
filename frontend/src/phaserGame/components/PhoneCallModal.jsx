import { useEffect, useState } from 'react'
import {
  Battery,
  Clock,
  LogOut,
  MessageSquareWarning,
  PhoneIncoming,
  PhoneOff,
  Signal,
  Wifi,
} from 'lucide-react'
import { getScenarioVariant } from '../data/scenario1'

const INITIAL_URGENCY_SECONDS = 45

/**
 * Smartphone-framed incoming scam-call dialogue modal in the Banks Never Ask That comic aesthetic.
 */
export function PhoneCallModal({
  scenarioConfig,
  onComplete,
  onLeaveScenario,
  onRequestExit,
}) {
  const scenario = getScenarioVariant(scenarioConfig)
  const [nodeId, setNodeId] = useState(scenario.startNode)
  const [spottedSet, setSpottedSet] = useState(() => new Set())
  const [missedSet, setMissedSet] = useState(() => new Set())
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_URGENCY_SECONDS)

  useEffect(() => {
    const freshScenario = getScenarioVariant(scenarioConfig)
    setNodeId(freshScenario.startNode)
    setSpottedSet(new Set())
    setMissedSet(new Set())
    setSecondsLeft(INITIAL_URGENCY_SECONDS)

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)

    return () => {
      window.clearInterval(timer)
    }
  }, [scenarioConfig])

  const currentNode = scenario.nodes[nodeId] || scenario.nodes[scenario.startNode]
  const formattedTimer = `00:${String(secondsLeft).padStart(2, '0')}`
  const isStage3 = nodeId === 'otp_push' || nodeId === 'otp_final_lure'

  const smsAlert =
    scenario.variant === 'refund_scam'
      ? {
          sender: 'JD-PAYREF • NOW',
          body: 'OTP 739204 to authorize ₹15,000 UPI DEBIT. Never share OTP to receive refunds!',
        }
      : {
          sender: 'VM-BANKTX • NOW',
          body: 'OTP 482910 for Debit Card TXN of ₹15,000. Do NOT share this code with callers.',
        }

  const handleChoice = (choice) => {
    const nextSpotted = new Set(spottedSet)
    const nextMissed = new Set(missedSet)

    ;(choice.spotted || []).forEach((flag) => {
      if (!nextMissed.has(flag)) nextSpotted.add(flag)
    })
    ;(choice.missed || []).forEach((flag) => {
      nextSpotted.delete(flag)
      nextMissed.add(flag)
    })

    if (choice.outcome) {
      const passed = choice.outcome === 'pass'
      scenario.redFlags.forEach((flag) => {
        if (!nextSpotted.has(flag) && !nextMissed.has(flag)) {
          if (passed) {
            nextSpotted.add(flag)
          } else {
            nextMissed.add(flag)
          }
        }
      })

      onComplete({
        scenarioId: scenario.scenarioId,
        difficulty: scenario.difficulty,
        variant: scenario.variant,
        passed,
        spottedFlags: Array.from(nextSpotted),
        missedFlags: Array.from(nextMissed),
      })
      return
    }

    setSpottedSet(nextSpotted)
    setMissedSet(nextMissed)
    setNodeId(choice.nextNode)
  }

  return (
    <div
      role="dialog"
      aria-label="Incoming Scam Call Scenario"
      data-testid="scenario-modal"
      className="absolute inset-x-2.5 bottom-2.5 sm:inset-x-auto sm:bottom-4 sm:right-4 sm:w-[27.5rem] max-h-[calc(100%-3.75rem)] z-30 animate-phone-slide-up flex flex-col"
    >
      {/* Comic Smartphone Bezel */}
      <div className="rounded-[2.4rem] border-4 border-[#002452] bg-[#002452] p-2 shadow-[8px_8px_0_#002452] flex flex-col max-h-full overflow-hidden">
        <div className="rounded-[1.8rem] border-2 border-[#002452] bg-[#FFF9ED] flex flex-col max-h-full overflow-hidden relative text-[#002452]">
          {/* Smartphone Top Status Bar & Speaker Notch */}
          <div className="shrink-0 flex items-center justify-between px-4 pt-2.5 pb-2 bg-[#FFDB45] border-b-2 border-[#002452] text-[10px] font-black text-[#002452]">
            <span>9:41</span>
            <div
              aria-hidden="true"
              className="w-20 h-3.5 rounded-full bg-[#002452] border border-[#002452] flex items-center justify-center gap-1.5"
            >
              <span className="w-7 h-1 rounded-full bg-white/40" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#FFDB45]" />
            </div>
            <div className="flex items-center gap-1.5 text-[#002452]" aria-hidden="true">
              <Signal className="w-3 h-3" />
              <Wifi className="w-3 h-3" />
              <Battery className="w-3.5 h-3.5 text-[#002452]" />
            </div>
          </div>

          {/* Stage 3 Drop-Down SMS Notification Banner */}
          {isStage3 && (
            <div
              data-testid="sms-notification-banner"
              className="mx-3 mt-2 rounded-2xl border-2 border-[#002452] bg-[#FFDB45] px-3.5 py-2.5 shadow-[3px_3px_0_#002452] animate-sms-drop"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-[#002452]">
                  <MessageSquareWarning className="w-3.5 h-3.5 text-[#EF4444]" aria-hidden="true" />
                  <span>{smsAlert.sender}</span>
                </span>
                <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-[#EF4444] text-white border border-[#002452]">
                  SMS Alert
                </span>
              </div>
              <p className="mt-1 text-[11px] text-[#002452] font-bold leading-snug">{smsAlert.body}</p>
            </div>
          )}

          {/* Scrollable Phone Screen Body */}
          <div className="p-3.5 sm:p-4 overflow-y-auto">
            {/* Incoming Call Header */}
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-11 h-11 flex items-center justify-center shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#EF4444]/40" />
                  <span className="relative w-10 h-10 rounded-full bg-[#EF4444] border-2 border-[#002452] flex items-center justify-center shadow">
                    <PhoneIncoming className="w-5 h-5 text-white" aria-hidden="true" />
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] font-black uppercase tracking-wider bg-[#FFDB45] text-[#002452] border border-[#002452] px-2 py-0.5 rounded-full">
                      Diff {scenario.difficulty}
                    </span>
                    <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-white text-[#002452] border border-[#002452]">
                      {scenario.variant}
                    </span>
                    <span
                      data-testid="scam-urgency-timer"
                      className="inline-flex items-center gap-1 text-[10px] font-mono font-black px-2 py-0.5 rounded-full bg-[#EF4444] text-white border border-[#002452]"
                    >
                      <Clock className="w-2.5 h-2.5" aria-hidden="true" />
                      <span>{formattedTimer}</span>
                    </span>
                  </div>
                  <h2 className="text-sm font-black text-[#002452] leading-snug mt-1">
                    {scenario.title}
                  </h2>
                  <p className="text-[11px] text-[#EF4444] font-bold font-mono truncate">
                    {scenario.callerNumber} • {scenario.callerTag}
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-end gap-1 shrink-0">
                <button
                  type="button"
                  data-testid="leave-task-btn"
                  onClick={onLeaveScenario}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border-2 border-[#002452] bg-white hover:bg-[#FFDB45] text-[10px] sm:text-[11px] font-black text-[#002452] shadow-[2px_2px_0_#002452] transition cursor-pointer"
                >
                  <PhoneOff className="w-3 h-3 text-[#002452]" aria-hidden="true" />
                  <span>Leave Task</span>
                </button>
                <button
                  type="button"
                  data-testid="scam-exit-menu-btn"
                  onClick={onRequestExit}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border-2 border-[#002452] bg-[#EF4444] hover:bg-[#DC2626] text-[10px] sm:text-[11px] font-black text-white shadow-[2px_2px_0_#002452] transition cursor-pointer"
                >
                  <LogOut className="w-3 h-3 text-white" aria-hidden="true" />
                  <span>Exit Menu</span>
                </button>
              </div>
            </div>

            {/* Caller Speech Bubble */}
            <div className="mt-3 rounded-2xl bg-white border-2 border-[#002452] p-3 shadow-[3px_3px_0_#002452]">
              <p className="text-[10px] font-black uppercase tracking-wider text-[#002452]/70 mb-1">
                {scenario.callerName} says:
              </p>
              <p className="text-xs sm:text-sm font-semibold leading-relaxed text-[#002452]">
                {currentNode.text}
              </p>
            </div>

            {/* Tactile Comic Choice Cards */}
            <div className="mt-3 space-y-2">
              <p className="text-[11px] font-black uppercase tracking-wider text-[#002452]/80">Choose your response:</p>
              {currentNode.choices.map((choice) => (
                <button
                  key={choice.id}
                  type="button"
                  data-testid={`choice-${choice.id}`}
                  onClick={() => handleChoice(choice)}
                  className="w-full text-left px-3.5 py-2.5 rounded-2xl border-2 border-[#002452] bg-white hover:bg-[#FFDB45] active:translate-x-0.5 active:translate-y-0.5 text-xs font-black text-[#002452] shadow-[2px_2px_0_#002452] transition cursor-pointer"
                >
                  {choice.label}
                </button>
              ))}
            </div>

            {/* Footer Leave Task + Phone Home Indicator */}
            <div className="mt-3 pt-2.5 border-t-2 border-[#002452]/20 flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-[#002452]/70">Want to explore first?</span>
              <button
                type="button"
                data-testid="leave-task-footer-btn"
                onClick={onLeaveScenario}
                className="px-3 py-1.5 rounded-full border-2 border-[#002452] bg-white hover:bg-[#FFDB45] text-xs font-black text-[#002452] shadow-[2px_2px_0_#002452] transition cursor-pointer"
              >
                Leave Task
              </button>
            </div>

            <div aria-hidden="true" className="mt-2.5 flex justify-center">
              <span className="w-24 h-1.5 rounded-full bg-[#002452]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PhoneCallModal
