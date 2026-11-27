import {
  AlertCircle,
  Building2,
  Bus,
  Coffee,
  Landmark,
  Mail,
  Monitor,
  Navigation,
  Package,
  Shield,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Sprout,
  Store,
  TrainFront,
  X,
} from 'lucide-react'

const LANDMARK_ICONS = {
  townhall: Building2,
  post: Mail,
  bank: Landmark,
  atm: Smartphone,
  tea: Coffee,
  sweet: Store,
  kirana: Store,
  recharge: Smartphone,
  veg: Sprout,
  cloth: ShoppingBag,
  grocery: ShoppingCart,
  metro: TrainFront,
  helpdesk: Shield,
  bus: Bus,
  cyber: Monitor,
  courier: Package,
}

const MAP_THEMES = {
  1: {
    bgClass: 'bg-[#FFF9ED]',
    titleColor: 'text-[#002452]',
    subtitle: 'Daytime Financial District',
    roads: [
      { top: '30.5%', height: '11%' },
      { top: '71%', height: '12.5%' },
    ],
    avenues: [{ left: '50%', top: '18.5%', height: '76%', width: '6.2%' }],
  },
  2: {
    bgClass: 'bg-[#FFF9ED]',
    titleColor: 'text-[#002452]',
    subtitle: 'Vibrant Market Square',
    roads: [{ top: '74.5%', height: '11.8%' }],
    avenues: [
      { left: '10%', top: '18.5%', height: '68.5%', width: '6.1%' },
      { left: '90%', top: '18.5%', height: '68.5%', width: '6.1%' },
    ],
  },
  3: {
    bgClass: 'bg-[#FFF9ED]',
    titleColor: 'text-[#002452]',
    subtitle: 'Dusk Transit & Cyber Hub',
    roads: [{ top: '66.5%', height: '14.5%' }],
    avenues: [
      { left: '36.4%', top: '18.5%', height: '67%', width: '5.8%' },
      { left: '63.6%', top: '18.5%', height: '67%', width: '5.8%' },
    ],
  },
}

/**
 * GPS-style standalone per-round City Map overlay in the Banks Never Ask That comic aesthetic.
 */
export function CityMapModal({ isOpen, playerPosition, onClose }) {
  if (!isOpen) return null

  const worldW = playerPosition?.worldWidth || 1400
  const worldH = playerPosition?.worldHeight || 1000
  const currentRound = playerPosition?.currentRound || 1
  const mapName = playerPosition?.mapName || 'Financial Street'
  const landmarks = playerPosition?.landmarks || []
  const triggerZone = playerPosition?.triggerZone

  const theme = MAP_THEMES[currentRound] || MAP_THEMES[1]

  const playerLeftPct = Math.max(2, Math.min(98, ((playerPosition?.x ?? worldW / 2) / worldW) * 100))
  const playerTopPct = Math.max(4, Math.min(96, ((playerPosition?.y ?? worldH / 2) / worldH) * 100))

  const zoneLeftPct = triggerZone ? (triggerZone.x / worldW) * 100 : 50
  const zoneTopPct = triggerZone ? (triggerZone.y / worldH) * 100 : 50

  return (
    <div
      role="dialog"
      aria-label="Cyber Scam City Map"
      data-testid="city-map-modal"
      className="absolute inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#002452]/75 backdrop-blur-sm"
    >
      <div className="w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl border-4 border-[#002452] bg-white p-4 sm:p-5 shadow-[10px_10px_0_#002452] text-[#002452] animate-modal-pop">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-[#FFDB45] border-2 border-[#002452] flex items-center justify-center shrink-0 shadow-[2px_2px_0_#002452]">
              <Navigation className="w-5 h-5 text-[#002452]" aria-hidden="true" />
            </div>
            <div>
              <h2
                data-testid="map-title"
                className="text-sm sm:text-base font-black text-[#002452] leading-tight"
              >
                Round {currentRound} Map — {mapName}
              </h2>
              <p className="text-[11px] sm:text-xs text-[#002452]/70 font-bold font-mono">
                {theme.subtitle} • Player ({playerPosition?.x ?? 0}, {playerPosition?.y ?? 0})
              </p>
            </div>
          </div>

          <button
            type="button"
            data-testid="close-map-btn"
            onClick={onClose}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white hover:bg-[#FFDB45] border-2 border-[#002452] text-xs font-black text-[#002452] shadow-[2px_2px_0_#002452] transition cursor-pointer"
          >
            <span>Close</span>
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* 7:5 scaled 1400x1000 GPS Navigation Canvas */}
        <div
          className={`relative w-full aspect-[7/5] rounded-2xl overflow-hidden border-3 border-[#002452] bg-[#FFF9ED] shadow-[3px_3px_0_#002452]`}
        >
          {/* Subtle grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#002452_1px,transparent_1px),linear-gradient(to_bottom,#002452_1px,transparent_1px)] bg-[size:10%_14%]"
          />

          <div className="absolute top-2.5 left-3 z-10 pointer-events-none">
            <span className="px-3 py-1 rounded-full bg-[#FFDB45] border-2 border-[#002452] text-xs font-black text-[#002452] shadow-[2px_2px_0_#002452]">
              {mapName}
            </span>
          </div>

          {/* Standalone comic road lines */}
          {theme.roads.map((road, idx) => (
            <div
              key={`r-${idx}`}
              className="absolute inset-x-0 bg-slate-300 border-y-2 border-[#002452]/60"
              style={{ top: road.top, height: road.height }}
            />
          ))}
          {theme.avenues.map((av, idx) => (
            <div
              key={`a-${idx}`}
              className="absolute -translate-x-1/2 bg-slate-300 border-x-2 border-[#002452]/60"
              style={{ left: av.left, top: av.top, height: av.height, width: av.width }}
            />
          ))}

          {/* Custom vector landmark pins */}
          {landmarks.map((lm) => {
            const Icon = LANDMARK_ICONS[lm.id] || Building2
            return (
              <div
                key={lm.id}
                data-testid={`map-landmark-${lm.id}`}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none"
                style={{
                  left: `${(lm.x / worldW) * 100}%`,
                  top: `${(lm.y / worldH) * 100}%`,
                }}
              >
                <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white border-2 border-[#002452] flex items-center justify-center shadow-[2px_2px_0_#002452]">
                  <Icon className="w-3.5 h-3.5 text-[#002452]" aria-hidden="true" />
                </span>
                <span className="mt-1 text-[9px] sm:text-[10px] font-black text-[#002452] bg-[#FFDB45] px-2 py-0.5 rounded-full whitespace-nowrap border border-[#002452] shadow-[1px_1px_0_#002452]">
                  {lm.label}
                </span>
              </div>
            )
          })}

          {/* Animated red alert pin for active scam zone */}
          {triggerZone && (
            <div
              data-testid="map-active-zone"
              title={`Active Scam Zone: ${triggerZone.label}`}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none z-10"
              style={{ left: `${zoneLeftPct}%`, top: `${zoneTopPct}%` }}
            >
              <span className="relative flex h-8 w-8 items-center justify-center">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#EF4444] opacity-50" />
                <span className="relative inline-flex items-center justify-center rounded-full h-7 w-7 bg-[#EF4444] border-2 border-[#002452] text-white shadow-lg">
                  <AlertCircle className="w-4 h-4" aria-hidden="true" />
                </span>
              </span>
            </div>
          )}

          {/* Pulsing radar ring + live player dot */}
          <div
            data-testid="map-player-dot"
            title="Your live position"
            className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none z-20 transition-all duration-150"
            style={{ left: `${playerLeftPct}%`, top: `${playerTopPct}%` }}
          >
            <span className="relative flex h-8 w-8 items-center justify-center">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#002452]/40" />
              <span className="absolute inline-flex h-6 w-6 rounded-full border-2 border-[#002452] bg-[#FFDB45]/40" />
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#002452] border-2 border-white shadow-md" />
            </span>
            <span className="px-2 py-0.5 rounded-full bg-[#002452] border border-white text-[9px] font-black text-[#FFDB45] shadow">
              YOU
            </span>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[#002452] font-black">
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-3 h-3 rounded-full bg-[#002452] border-2 border-[#FFDB45]" />
            Live Player Position
          </span>
          {triggerZone && (
            <span className="flex items-center gap-1.5">
              <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#EF4444] text-white">
                <AlertCircle className="w-3 h-3" aria-hidden="true" />
              </span>
              Active Zone ({triggerZone.label})
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export default CityMapModal
