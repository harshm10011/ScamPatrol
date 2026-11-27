import {
  ArrowRight,
  Award,
  CheckCircle2,
  Home,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react'
import { RED_FLAG_META, getScenarioVariant } from '../data/scenario1'

/**
 * Post-scenario red-flag breakdown modal in the Banks Never Ask That comic aesthetic.
 */
export function FeedbackModal({
  result,
  newlyUnlockedBadges = [],
  onRetryAdaptive,
  onCompleteRound,
  onLeaveScenario,
  onRequestExit,
}) {
  if (!result) return null

  const { passed, spottedFlags = [], missedFlags = [], difficulty, variant } = result
  const scenario = getScenarioVariant({ difficulty, variant })

  return (
    <div
      role="dialog"
      aria-label="Scenario Feedback"
      data-testid="feedback-modal"
      className="absolute inset-0 z-40 flex items-center justify-center p-3 sm:p-4 bg-[#002452]/70 backdrop-blur-sm"
    >
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl border-4 border-[#002452] shadow-[10px_10px_0_#002452] bg-white text-[#002452] animate-modal-pop">
        {/* Comic Hero Outcome Header */}
        <div
          data-testid="feedback-outcome"
          className={`border-b-4 border-[#002452] p-4 sm:p-5 text-center ${
            passed ? 'bg-[#22C55E] text-white' : 'bg-[#EF4444] text-white'
          }`}
        >
          <div className="flex items-start justify-between gap-2 mb-2">
            <span className="text-[11px] font-black px-2.5 py-0.5 rounded-full bg-white text-[#002452] border-2 border-[#002452] shadow-[1px_1px_0_#002452]">
              {passed ? '✓ PASSED' : '✗ FAILED'}
            </span>
            <span className="text-[11px] font-mono font-black px-2.5 py-0.5 rounded-full bg-[#FFDB45] text-[#002452] border-2 border-[#002452] shadow-[1px_1px_0_#002452]">
              Difficulty {difficulty}
            </span>
          </div>

          <div className="w-12 h-12 rounded-2xl bg-white border-3 border-[#002452] flex items-center justify-center mx-auto mb-2 shadow-[2px_2px_0_#002452]">
            {passed ? (
              <ShieldCheck className="w-7 h-7 text-[#22C55E]" aria-hidden="true" />
            ) : (
              <ShieldAlert className="w-7 h-7 text-[#EF4444]" aria-hidden="true" />
            )}
          </div>

          <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight">
            {passed ? 'Scam Avoided!' : 'You Got Scammed — ₹15,000 Lost'}
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm font-bold text-white/95 leading-relaxed max-w-md mx-auto">
            {passed
              ? 'Great instincts! You refused to rush or share sensitive verification codes.'
              : 'Sharing an OTP or rushing under pressure lets fraudsters drain your account.'}
          </p>
        </div>

        {/* Body content in warm cream */}
        <div className="p-4 sm:p-5 space-y-4 bg-[#FFF9ED]">
          {newlyUnlockedBadges.length > 0 && (
            <div
              data-testid="badge-unlock-banner"
              className="rounded-2xl border-2 border-[#002452] bg-[#FFDB45] px-3.5 py-2.5 text-xs text-[#002452] font-black flex items-center gap-2 shadow-[2px_2px_0_#002452]"
            >
              <Award className="w-5 h-5 text-[#002452] shrink-0" aria-hidden="true" />
              <span>
                Badge Unlocked: <strong>{newlyUnlockedBadges.join(', ')}</strong> (0 critical mistakes!)
              </span>
            </div>
          )}

          {/* Red-Flag Checklist Cards */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-wider text-[#002452]/70 mb-2">
              Red-Flag Breakdown ({scenario.title})
            </h3>
            <ul className="space-y-2.5">
              {scenario.redFlags.map((flagId) => {
                const meta = RED_FLAG_META[flagId]
                const isSpotted = spottedFlags.includes(flagId) && !missedFlags.includes(flagId)
                return (
                  <li
                    key={flagId}
                    data-testid={`flag-item-${flagId}`}
                    className="rounded-2xl border-2 border-[#002452] bg-white p-3.5 shadow-[2px_2px_0_#002452]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-black text-[#002452]">
                        {meta?.label || flagId}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-black px-2.5 py-0.5 rounded-full border border-[#002452] shadow-[1px_1px_0_#002452] ${
                          isSpotted
                            ? 'bg-[#22C55E] text-white'
                            : 'bg-[#EF4444] text-white'
                        }`}
                      >
                        {isSpotted ? (
                          <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                        ) : (
                          <XCircle className="w-3 h-3" aria-hidden="true" />
                        )}
                        <span>{isSpotted ? 'Spotted' : 'Missed'}</span>
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs font-medium text-[#002452]/80 leading-relaxed">
                      {meta?.explanation}
                    </p>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="mt-4 pt-3 border-t-2 border-[#002452]/20 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
            <button
              type="button"
              data-testid="feedback-main-menu-btn"
              onClick={onRequestExit}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border-2 border-[#002452] bg-white hover:bg-[#FFDB45] text-[#002452] text-xs font-black shadow-[2px_2px_0_#002452] transition cursor-pointer"
            >
              <Home className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Main Menu</span>
            </button>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              {!passed ? (
                <>
                  <button
                    type="button"
                    data-testid="leave-feedback-btn"
                    onClick={onLeaveScenario}
                    className="w-full sm:w-auto px-4 py-2.5 rounded-full border-2 border-[#002452] bg-white hover:bg-gray-100 text-[#002452] text-xs sm:text-sm font-black shadow-[2px_2px_0_#002452] transition cursor-pointer"
                  >
                    Leave Task
                  </button>
                  <button
                    type="button"
                    data-testid="adaptive-practice-btn"
                    onClick={onRetryAdaptive}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full border-3 border-[#002452] bg-[#FFDB45] hover:bg-yellow-300 text-[#002452] text-xs sm:text-sm font-black shadow-[3px_3px_0_#002452] transition cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Try Harder Variant</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  data-testid="complete-round-btn"
                  onClick={onCompleteRound}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full border-3 border-[#002452] bg-[#22C55E] hover:bg-green-600 text-white text-xs sm:text-sm font-black shadow-[3px_3px_0_#002452] transition cursor-pointer"
                >
                  <span>Complete Round</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FeedbackModal
