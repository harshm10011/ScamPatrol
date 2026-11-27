import { Flag, Footprints, PhoneCall, Play, RotateCcw, ShieldCheck } from 'lucide-react'

const HOW_TO_PLAY_STEPS = [
  {
    icon: Footprints,
    color: 'text-[#002452] bg-[#BAE6FD] border-[#002452]',
    text: 'Explore each city district using WASD, Arrow keys, or the touch D-Pad.',
  },
  {
    icon: PhoneCall,
    color: 'text-[#002452] bg-[#FFDB45] border-[#002452]',
    text: 'Answer suspicious calls and messages across neighborhood hotspots.',
  },
  {
    icon: Flag,
    color: 'text-[#002452] bg-[#86EFAC] border-[#002452]',
    text: 'Spot red flags to protect your account, earn badges, and level up!',
  },
]

/**
 * Full-screen mobile-friendly title screen for Cyber Scam City matching Banks Never Ask That playful theme.
 */
export function StartMenu({
  hasContinue,
  savedRound = 1,
  savedScore = 50,
  onStartNewGame,
  onContinue,
}) {
  return (
    <div
      role="dialog"
      aria-label="Cyber Scam City Start Menu"
      data-testid="start-menu"
      className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto select-none"
    >
      <div className="relative w-full max-w-md rounded-3xl border-4 border-[#002452] bg-white p-6 sm:p-8 shadow-[10px_10px_0_#002452] text-[#002452] animate-modal-pop">
        <div className="text-center">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-[#FFDB45] border-3 border-[#002452] shadow-[3px_3px_0_#002452] flex items-center justify-center text-[#002452]">
            <ShieldCheck className="w-9 h-9 stroke-[2.8]" aria-hidden="true" />
          </div>
          <div className="mt-3 inline-block bg-[#FFDB45] text-[#002452] border-2 border-[#002452] px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider shadow-[2px_2px_0_#002452]">
            Digital Safety Simulation
          </div>
          <h1 className="mt-2 text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#002452]">
            ScamPatrol
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm font-bold text-[#002452]/80 leading-relaxed">
            Navigate 3 city districts and outsmart real-world digital fraud attempts.
          </p>
        </div>

        {/* How to Play card */}
        <div
          data-testid="how-to-play-card"
          className="mt-5 rounded-2xl border-3 border-[#002452] bg-[#FFF9ED] p-4 shadow-[3px_3px_0_#002452]"
        >
          <h2 className="text-xs font-black uppercase tracking-wider text-[#002452] mb-3 flex items-center gap-1.5">
            <span>🎮</span>
            <span>How to Play</span>
          </h2>
          <ul className="space-y-3 text-xs sm:text-sm text-[#002452] font-bold">
            {HOW_TO_PLAY_STEPS.map(({ icon: Icon, color, text }) => (
              <li key={text} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className={`mt-0.5 w-7 h-7 rounded-xl border-2 flex items-center justify-center shrink-0 shadow-sm ${color}`}
                >
                  <Icon className="w-4 h-4 stroke-[2.5]" />
                </span>
                <span className="leading-snug">{text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Menu actions */}
        <div className="mt-6 flex flex-col gap-3">
          {hasContinue && (
            <button
              type="button"
              data-testid="continue-game-btn"
              onClick={onContinue}
              className="w-full px-5 py-4 rounded-full bg-[#22C55E] hover:bg-emerald-600 active:scale-95 text-white text-sm font-black uppercase tracking-wider border-4 border-[#002452] shadow-[4px_4px_0_#002452] transition cursor-pointer flex items-center justify-between gap-2"
            >
              <span className="flex items-center gap-2">
                <Play className="w-5 h-5 fill-white stroke-none" aria-hidden="true" />
                <span>Continue Saved Game</span>
              </span>
              <span className="text-xs font-mono bg-[#002452] text-[#FFDB45] px-2.5 py-0.5 rounded-full border border-white">
                R{savedRound} • {savedScore}pts
              </span>
            </button>
          )}

          <button
            type="button"
            data-testid="start-new-game-btn"
            onClick={onStartNewGame}
            className="w-full px-5 py-4 rounded-full bg-[#002452] hover:bg-[#FFDB45] text-[#FFDB45] hover:text-[#002452] active:scale-95 text-sm font-black uppercase tracking-wider border-4 border-[#002452] shadow-[4px_4px_0_#002452] transition cursor-pointer flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5 stroke-[2.8]" aria-hidden="true" />
            <span>Start New Game</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default StartMenu
