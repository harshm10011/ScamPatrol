import { useEffect, useRef } from 'react'
import Phaser from 'phaser'
import { CityScene } from './scenes/CityScene'

/**
 * Responsive React wrapper that mounts and cleanly destroys the Phaser 3 game instance.
 */
export function PhaserGame() {
  const containerRef = useRef(null)
  const gameRef = useRef(null)

  useEffect(() => {
    const parent = containerRef.current
    if (!parent || gameRef.current) return undefined

    const config = {
      type: Phaser.AUTO,
      parent,
      width: 800,
      height: 600,
      backgroundColor: '#0f172a',
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
      },
      input: {
        activePointers: 3,
      },
      physics: {
        default: 'arcade',
        arcade: {
          gravity: { x: 0, y: 0 },
          debug: false,
        },
      },
      scene: [CityScene],
    }

    const game = new Phaser.Game(config)
    gameRef.current = game

    return () => {
      if (gameRef.current) {
        gameRef.current.destroy(true)
        gameRef.current = null
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      id="phaser-container"
      className="w-full h-full rounded-2xl overflow-hidden shadow-2xl border border-slate-800 bg-slate-900"
    />
  )
}

export default PhaserGame
