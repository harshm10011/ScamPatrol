import { ArrowRight, Award, Compass, Home, ShieldCheck, Sparkles, Trophy } from 'lucide-react'

const ROUND_DETAILS = {
  1: {
    districtName: 'Financial Street',
    nextDestination: 'Local Market (Bazaar)',
    nextPreview: 'Watch out for recharge and cashback lures in the busy market.',
  },
  2: {
    districtName: 'Local Market (Bazaar)',
    nextDestination: 'Transit & Cyber Hub',
    nextPreview: 'Navigate the dusk cyber hub and protect your credentials.',
  },
  3: {
    districtName: 'Transit & Cyber Hub',
    nextDestination: null,
    nextPreview: null,
  },
}

/**
 * Round completion summary screen in the Banks Never Ask That comic aesthetic.
 */
export function RoundCompleteModal({
  roundNumber = 1,
  safetyScore = 50,
  scoreDelta = 20,
  spottedCount = 0,
  totalFlags = 4,
  newlyUnlockedBadges = [],
  onProceedNextRound,
  onPlayAgain,
  onMainMenu,
}) {
  const details = ROUND_DETAILS[roundNumber] || ROUND_DETAILS[1]
  const isFinalRound = roundNumber >= 3

  return (
    <div
      role="dialog"
      aria-label="Round Complete"
      data-testid="round-complete-modal"
      className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-[#002452]/75 backdrop-blur-md overflow-y-auto"
    >
      <div className="w-full max-w-md rounded-3xl border-4 border-[#002452] bg-white shadow-[10px_10px_0_#002452] overflow-hidden text-[#002452] animate-modal-pop">
        {/* Comic Header Banner */}
        <div
          data-testid="round-complete-banner"
          className="bg-[#FFDB45] border-b-4 border-[#002452] p-5 text-center"
        >
          <div className="mx-auto mb-2 w-14 h-14 rounded-2xl bg-white border-3 border-[#002452] flex items-center justify-center text-[#002452] shadow-[3px_3px_0_#002452]">
            {isFinalRound ? (
              <Trophy className="w-8 h-8 text-[#002452]" aria-hidden="true" />
            ) : (
              <ShieldCheck className="w-8 h-8 text-[#22C55E]" aria-hidden="true" />
            )}
          </div>
          <p className="text-[11px] font-black uppercase tracking-widest text-[#002452]/80">
            {isFinalRound ? 'All Districts Cleared' : 'District Defended'}
          </p>
          <h2 className="mt-1 text-xl sm:text-2xl font-black text-[#002452] uppercase">
            {isFinalRound
              ? 'City Protected!'
              : `Round ${roundNumber}: ${details.districtName}`}
          </h2>
          {isFinalRound && (
            <p className="mt-1 text-xs font-bold text-[#002452]">
              You defended all 3 districts of ScamPatrol against digital fraud!
            </p>
          )}
        </div>

        {/* Round Stats in warm cream container */}
        <div className="p-5 space-y-3.5 bg-[#FFF9ED]">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border-2 border-[#002452] bg-white p-3.5 shadow-[2px_2px_0_#002452]">
              <p className="text-[11px] font-black uppercase text-[#002452]/70">Score Earned</p>
              <p data-testid="round-score-stat" className="mt-0.5 text-base sm:text-lg font-black text-[#22C55E]">
                +{scoreDelta} pts <span className="text-xs text-[#002452] font-semibold">({safetyScore}/100)</span>
              </p>
            </div>
            <div className="rounded-2xl border-2 border-[#002452] bg-white p-3.5 shadow-[2px_2px_0_#002452]">
              <p className="text-[11px] font-black uppercase text-[#002452]/70">Flags Spotted</p>
              <p data-testid="round-flags-stat" className="mt-0.5 text-base sm:text-lg font-black text-[#002452]">
                {spottedCount} / {totalFlags}
              </p>
            </div>
          </div>

          {newlyUnlockedBadges.length > 0 && (
            <div
              data-testid="round-badges-unlocked"
              className="rounded-2xl border-2 border-[#002452] bg-[#FFDB45] px-3.5 py-2.5 text-xs text-[#002452] font-black flex items-center gap-2 shadow-[2px_2px_0_#002452]"
            >
              <Award className="w-5 h-5 text-[#002452] shrink-0" aria-hidden="true" />
              <span>
                Unlocked Badge: <strong>{newlyUnlockedBadges.join(', ')}</strong>
              </span>
            </div>
          )}

          {!isFinalRound && details.nextDestination && (
            <div
              data-testid="next-destination-preview"
              className="rounded-2xl border-2 border-[#002452] bg-white p-3.5 shadow-[2px_2px_0_#002452]"
            >
              <p className="text-[11px] font-black uppercase tracking-wider text-[#002452] flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-[#002452]" aria-hidden="true" />
                <span>Next Destination: {details.nextDestination}</span>
              </p>
              <p className="mt-1 text-xs text-[#002452]/80 font-medium">{details.nextPreview}</p>
            </div>
          )}

          <div className="mt-5 pt-3 border-t-2 border-[#002452]/20 flex flex-col gap-2.5">
            {!isFinalRound ? (
              <button
                type="button"
                data-testid="proceed-next-round-btn"
                onClick={onProceedNextRound}
                className="w-full px-5 py-3.5 rounded-full border-3 border-[#002452] bg-[#22C55E] hover:bg-green-600 text-white text-sm font-black shadow-[3px_3px_0_#002452] transition cursor-pointer flex items-center justify-center gap-2 uppercase tracking-wide"
              >
                <span>Proceed to Round {roundNumber + 1}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                data-testid="play-again-btn"
                onClick={onPlayAgain}
                className="w-full px-5 py-3.5 rounded-full border-3 border-[#002452] bg-[#FFDB45] hover:bg-yellow-300 text-[#002452] text-sm font-black shadow-[3px_3px_0_#002452] transition cursor-pointer flex items-center justify-center gap-2 uppercase tracking-wide"
              >
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>City Protected! Play Again</span>
              </button>
            )}

            <button
              type="button"
              data-testid="round-main-menu-btn"
              onClick={onMainMenu}
              className="w-full px-4 py-2.5 rounded-full border-2 border-[#002452] bg-white hover:bg-gray-100 text-[#002452] text-xs sm:text-sm font-black shadow-[2px_2px_0_#002452] transition cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Home className="w-4 h-4" aria-hidden="true" />
              <span>Main Menu</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RoundCompleteModal
