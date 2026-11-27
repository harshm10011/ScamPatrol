import { useEffect, useRef, useState } from 'react'
import { ShieldCheck } from 'lucide-react'
import { PhaserGame } from './game/PhaserGame'
import { EventBus, EVENTS } from './game/EventBus'
import { TopHud } from './components/TopHud'
import { PhoneCallModal } from './components/PhoneCallModal'
import { FeedbackModal } from './components/FeedbackModal'
import { CityMapModal } from './components/CityMapModal'
import { StartMenu } from './components/StartMenu'
import { RoundCompleteModal } from './components/RoundCompleteModal'
import { ExitConfirmModal } from './components/ExitConfirmModal'
import { round1Map } from './game/maps/round1Map'
import {
  getNextScenarioConfig,
  hasSavedProgress,
  loadHistory,
  recordAttempt,
  resetHistory,
  setCurrentRound,
} from './utils/adaptiveEngine'

const INITIAL_PLAYER_POSITION = {
  x: round1Map.spawn.x,
  y: round1Map.spawn.y,
  worldWidth: round1Map.worldWidth,
  worldHeight: round1Map.worldHeight,
  currentRound: round1Map.id,
  mapName: round1Map.name,
  landmarks: round1Map.landmarks,
  triggerZone: round1Map.triggerZone,
}

export function App({ onNavigateToScreen } = {}) {
  const [gameState, setGameState] = useState('MENU')
  const gameStateRef = useRef(gameState)
  gameStateRef.current = gameState

  const [history, setHistory] = useState(() => loadHistory())
  const historyRef = useRef(history)
  historyRef.current = history

  const [canContinue, setCanContinue] = useState(() => hasSavedProgress())
  const [activeScenario, setActiveScenario] = useState(null)
  const [feedbackState, setFeedbackState] = useState(null)
  const [playerPosition, setPlayerPosition] = useState(INITIAL_PLAYER_POSITION)
  const [isMapOpen, setIsMapOpen] = useState(false)
  const [isExitConfirmOpen, setIsExitConfirmOpen] = useState(false)
  const [eventLog, setEventLog] = useState([])

  // Keep Phaser movement paused whenever in MENU or ROUND_COMPLETE
  useEffect(() => {
    if (gameState === 'MENU' || gameState === 'ROUND_COMPLETE') {
      EventBus.emit(EVENTS.PAUSE_CITY)
    }
  }, [gameState])

  useEffect(() => {
    const handleSceneReady = () => {
      if (gameStateRef.current === 'MENU' || gameStateRef.current === 'ROUND_COMPLETE') {
        EventBus.emit(EVENTS.PAUSE_CITY)
      }
    }

    const handleTriggerScenario = (payload) => {
      if (gameStateRef.current !== 'PLAYING') return

      const adaptiveConfig = getNextScenarioConfig(historyRef.current)
      const resolvedScenario = {
        ...payload,
        ...adaptiveConfig,
      }

      setFeedbackState(null)
      setIsMapOpen(false)
      setActiveScenario(resolvedScenario)
      setGameState('SCENARIO')
      setEventLog((prev) => [
        {
          scenarioId: resolvedScenario.scenarioId,
          difficulty: resolvedScenario.difficulty,
          variant: resolvedScenario.variant,
          source: payload?.source || 'unknown',
          at: new Date().toLocaleTimeString(),
        },
        ...prev.slice(0, 4),
      ])
    }

    const handlePlayerPosition = (pos) => {
      if (!pos) return
      setPlayerPosition(pos)
    }

    EventBus.on(EVENTS.SCENE_READY, handleSceneReady)
    EventBus.on(EVENTS.TRIGGER_SCENARIO, handleTriggerScenario)
    EventBus.on(EVENTS.PLAYER_POSITION, handlePlayerPosition)
    return () => {
      EventBus.off(EVENTS.SCENE_READY, handleSceneReady)
      EventBus.off(EVENTS.TRIGGER_SCENARIO, handleTriggerScenario)
      EventBus.off(EVENTS.PLAYER_POSITION, handlePlayerPosition)
    }
  }, [])

  // Esc toggles Exit Confirmation Modal during PLAYING or SCENARIO states
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return
      if (gameStateRef.current === 'PLAYING' || gameStateRef.current === 'SCENARIO') {
        setIsExitConfirmOpen((prev) => !prev)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const startRound = (roundNumber) => {
    setFeedbackState(null)
    setActiveScenario(null)
    setIsMapOpen(false)
    setGameState('PLAYING')
    EventBus.emit(EVENTS.START_ROUND, { roundNumber })
  }

  const handleStartNewGame = () => {
    const fresh = resetHistory()
    setHistory(fresh)
    setCanContinue(false)
    startRound(1)
  }

  const handleContinueGame = () => {
    const saved = loadHistory()
    setHistory(saved)
    startRound(saved.currentRound || 1)
  }

  const handleScenarioComplete = (attempt) => {
    const { nextHistory, newlyUnlockedBadges, scoreDelta } = recordAttempt(
      historyRef.current,
      attempt,
    )
    setHistory(nextHistory)
    setCanContinue(true)
    setActiveScenario(null)
    setFeedbackState({
      result: attempt,
      newlyUnlockedBadges,
      scoreDelta,
      roundNumber: playerPosition.currentRound || nextHistory.currentRound || 1,
    })
    setGameState('FEEDBACK')
  }

  const handleRetryAdaptive = () => {
    const nextConfig = getNextScenarioConfig(historyRef.current)
    setFeedbackState(null)
    setActiveScenario({
      ...nextConfig,
      source: 'adaptive_practice',
    })
    setGameState('SCENARIO')
    setEventLog((prev) => [
      {
        scenarioId: nextConfig.scenarioId,
        difficulty: nextConfig.difficulty,
        variant: nextConfig.variant,
        source: 'adaptive_practice',
        at: new Date().toLocaleTimeString(),
      },
      ...prev.slice(0, 4),
    ])
  }

  const handleCompleteRound = () => {
    setActiveScenario(null)
    setGameState('ROUND_COMPLETE')
  }

  const handleLeaveScenario = () => {
    const activeRound =
      playerPosition.currentRound || historyRef.current.currentRound || 1
    setActiveScenario(null)
    setFeedbackState(null)
    setIsMapOpen(false)
    setIsExitConfirmOpen(false)
    setGameState('PLAYING')
    EventBus.emit(EVENTS.LEAVE_SCENARIO, { roundNumber: activeRound })
  }

  const onExitToMenu = () => {
    setActiveScenario(null)
    setFeedbackState(null)
    setIsMapOpen(false)
    setIsExitConfirmOpen(false)
    setCanContinue(hasSavedProgress())
    EventBus.emit(EVENTS.EXIT_TO_MENU)
    setGameState('MENU')
  }

  const handleProceedNextRound = () => {
    const completedRound =
      feedbackState?.roundNumber || playerPosition.currentRound || history.currentRound || 1
    const nextRound = Math.min(3, completedRound + 1)
    const updated = setCurrentRound(historyRef.current, nextRound)
    setHistory(updated)
    setCanContinue(true)
    startRound(nextRound)
  }

  const handlePlayAgain = () => {
    handleStartNewGame()
  }

  const handleMainMenu = () => {
    onExitToMenu()
  }

  const completedRoundNum =
    feedbackState?.roundNumber || playerPosition.currentRound || history.currentRound || 1

  return (
    <div className="w-full max-w-5xl h-[760px] md:h-[820px] flex flex-col bg-[#FFF9ED] text-[#002452] rounded-3xl overflow-hidden border-4 border-[#002452] shadow-[10px_10px_0_#002452] relative mx-auto select-none">
      <header className="shrink-0 flex flex-wrap items-center justify-between gap-2 px-5 py-3 border-b-4 border-[#002452] bg-[#FFDB45] text-[#002452]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-white border-2 border-[#002452] shadow-[2px_2px_0_#002452] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5 text-[#002452] stroke-[2.8]" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-xs sm:text-sm font-black tracking-tight text-[#002452] uppercase leading-tight">
              Interactive City Simulation
            </h2>
            <p className="text-[10px] sm:text-[11px] font-bold text-[#002452]/80">
              Move with WASD / Arrows / Touch D-Pad • Explore districts & solve fraud traps
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs flex-wrap">
          <span
            data-testid="scenario-status"
            className={`px-3.5 py-1 rounded-full text-xs font-black uppercase border-2 border-[#002452] shadow-[2px_2px_0_#002452] ${
              gameState === 'SCENARIO'
                ? 'bg-red-500 text-white animate-pulse'
                : gameState === 'FEEDBACK' || gameState === 'ROUND_COMPLETE'
                  ? 'bg-orange-400 text-white'
                  : gameState === 'MENU'
                    ? 'bg-white text-[#002452]'
                    : 'bg-emerald-500 text-white'
            }`}
          >
            {gameState === 'MENU'
              ? 'Main Menu'
              : gameState === 'SCENARIO' && activeScenario
                ? `Scenario: ${activeScenario.scenarioId} (Lvl ${activeScenario.difficulty})`
                : gameState === 'FEEDBACK'
                  ? 'Reviewing Feedback'
                  : gameState === 'ROUND_COMPLETE'
                    ? `Round ${completedRoundNum} Cleared`
                    : `Round ${playerPosition.currentRound} • Exploring`}
          </span>
        </div>
      </header>

      <main className="relative flex-1 min-h-0 flex items-center justify-center p-2 sm:p-4">
        <div className="relative w-full h-full max-w-5xl max-h-[82vh]">
          <PhaserGame />
          <TopHud
            safetyScore={history.safetyScore}
            badges={history.badges}
            playerPosition={playerPosition}
            onOpenMap={() => setIsMapOpen(true)}
            onRequestExit={() => setIsExitConfirmOpen(true)}
          />
        </div>

        {gameState === 'SCENARIO' && activeScenario && (
          <PhoneCallModal
            scenarioConfig={activeScenario}
            onComplete={handleScenarioComplete}
            onLeaveScenario={handleLeaveScenario}
            onRequestExit={() => setIsExitConfirmOpen(true)}
          />
        )}

        {gameState === 'FEEDBACK' && feedbackState && (
          <FeedbackModal
            result={feedbackState.result}
            newlyUnlockedBadges={feedbackState.newlyUnlockedBadges}
            onRetryAdaptive={handleRetryAdaptive}
            onCompleteRound={handleCompleteRound}
            onLeaveScenario={handleLeaveScenario}
            onRequestExit={() => setIsExitConfirmOpen(true)}
          />
        )}

        <CityMapModal
          isOpen={isMapOpen && gameState === 'PLAYING'}
          playerPosition={playerPosition}
          onClose={() => setIsMapOpen(false)}
        />
      </main>

      {gameState === 'MENU' && (
        <StartMenu
          hasContinue={canContinue}
          savedRound={history.currentRound || 1}
          savedScore={history.safetyScore}
          onStartNewGame={handleStartNewGame}
          onContinue={handleContinueGame}
        />
      )}

      {gameState === 'ROUND_COMPLETE' && feedbackState && (
        <RoundCompleteModal
          roundNumber={completedRoundNum}
          safetyScore={history.safetyScore}
          scoreDelta={feedbackState.scoreDelta ?? 0}
          spottedCount={feedbackState.result?.spottedFlags?.length ?? 0}
          totalFlags={4}
          newlyUnlockedBadges={feedbackState.newlyUnlockedBadges}
          onProceedNextRound={handleProceedNextRound}
          onPlayAgain={handlePlayAgain}
          onMainMenu={handleMainMenu}
        />
      )}

      <ExitConfirmModal
        isOpen={isExitConfirmOpen}
        onCancel={() => setIsExitConfirmOpen(false)}
        onConfirm={onExitToMenu}
      />

      {eventLog.length > 0 && (
        <footer className="shrink-0 px-4 py-1.5 border-t border-slate-800/80 bg-slate-900/70 text-[11px] text-slate-400 flex items-center gap-2 overflow-x-auto">
          <span className="font-semibold text-slate-300 shrink-0">EventBus:</span>
          <span data-testid="event-log" className="font-mono text-emerald-300 truncate">
            {eventLog[0].scenarioId} (difficulty: {eventLog[0].difficulty}, variant: {eventLog[0].variant}) at {eventLog[0].at}
          </span>
        </footer>
      )}
    </div>
  )
}

export default App
