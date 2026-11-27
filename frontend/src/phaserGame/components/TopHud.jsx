import { Award, Compass, LogOut, Map as MapIcon, ShieldCheck } from 'lucide-react'

/**
 * Comic Banks Never Ask That HUD bar over the top of the Phaser canvas showing
 * Round Name, Safety Score, Earned Badges, clickable Mini-map + "Map" toggle, and "Menu / Exit".
 */
export function TopHud({ safetyScore, badges = [], playerPosition, onOpenMap, onRequestExit }) {
  const worldW = playerPosition?.worldWidth || 1400
  const worldH = playerPosition?.worldHeight || 1000
  const currentRound = playerPosition?.currentRound || 1
  const mapName = playerPosition?.mapName || 'Financial Street'
  const dotLeftPct = Math.max(8, Math.min(92, ((playerPosition?.x ?? worldW / 2) / worldW) * 100))
  const dotTopPct = Math.max(12, Math.min(88, ((playerPosition?.y ?? worldH / 2) / worldH) * 100))

  return (
    <div
      data-testid="top-hud"
      className="pointer-events-none absolute top-3 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2"
    >
      <div className="flex flex-wrap items-center gap-2">
        <div
          data-testid="hud-round-name"
          className="px-3 py-1.5 rounded-full border-2 border-[#002452] bg-white text-[11px] sm:text-xs font-black text-[#002452] shadow-[2px_2px_0_#002452] flex items-center gap-1.5 uppercase"
        >
          <Compass className="w-3.5 h-3.5 text-[#002452] stroke-[2.8]" aria-hidden="true" />
          <span className="truncate max-w-[130px] sm:max-w-none">
            R{currentRound} • {mapName}
          </span>
        </div>

        <div
          data-testid="hud-safety-score"
          className="px-3.5 py-1.5 rounded-full border-2 border-[#002452] bg-[#FFDB45] text-[11px] sm:text-xs font-black text-[#002452] shadow-[2px_2px_0_#002452] flex items-center gap-1.5 uppercase"
        >
          <ShieldCheck className="w-3.5 h-3.5 text-[#002452] stroke-[2.8]" aria-hidden="true" />
          <span>Safety Score: {safetyScore}/100</span>
        </div>

        <div
          data-testid="hud-badges"
          className="px-3 py-1.5 rounded-full border-2 border-[#002452] bg-white text-[11px] sm:text-xs text-[#002452] shadow-[2px_2px_0_#002452] flex flex-wrap items-center gap-1.5 font-black uppercase"
        >
          <span className="text-[#002452]/70">Badges:</span>
          {badges.length > 0 ? (
            badges.map((badge) => (
              <span
                key={badge}
                className="px-2 py-0.5 rounded-full bg-[#FFDB45] text-[#002452] border border-[#002452] font-black text-[10px] inline-flex items-center gap-1"
              >
                <Award className="w-3 h-3 text-[#002452] stroke-[2.5]" aria-hidden="true" />
                <span>{badge}</span>
              </span>
            ))
          ) : (
            <span className="text-[#002452]/50 text-[11px]">None yet</span>
          )}
        </div>
      </div>

      {/* Live Mini-map preview + Map toggle + Menu / Exit */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          data-testid="open-map-btn"
          onClick={onOpenMap}
          className="pointer-events-auto flex items-center gap-1.5 px-3 py-1.5 rounded-full border-2 border-[#002452] bg-[#FFDB45] text-[#002452] shadow-[2px_2px_0_#002452] hover:scale-105 active:scale-95 text-[11px] sm:text-xs font-black uppercase transition cursor-pointer"
        >
          <span
            aria-hidden="true"
            className="relative w-7 h-4 rounded border border-[#002452] bg-white overflow-hidden shrink-0"
          >
            <span
              className="absolute w-2 h-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500 border border-[#002452]"
              style={{ left: `${dotLeftPct}%`, top: `${dotTopPct}%` }}
            />
          </span>
          <MapIcon className="w-3.5 h-3.5 text-[#002452] stroke-[2.8]" aria-hidden="true" />
          <span>Map</span>
        </button>

        <button
          type="button"
          data-testid="hud-menu-exit-btn"
          onClick={onRequestExit}
          className="pointer-events-auto flex items-center gap-1 px-3 py-1.5 rounded-full border-2 border-[#002452] bg-white hover:bg-red-500 hover:text-white text-[11px] sm:text-xs font-black text-[#002452] shadow-[2px_2px_0_#002452] hover:scale-105 active:scale-95 transition cursor-pointer uppercase"
        >
          <LogOut className="w-3.5 h-3.5 stroke-[2.8]" aria-hidden="true" />
          <span>Exit</span>
        </button>
      </div>
    </div>
  )
}

export default TopHud
