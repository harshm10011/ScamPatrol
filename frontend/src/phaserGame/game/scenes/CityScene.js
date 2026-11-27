import Phaser from 'phaser'
import { EventBus, EVENTS } from '../EventBus'
import { generateCityAssets } from '../utils/AssetGenerator'
import { getMapForRound } from '../maps'

const VIEW_WIDTH = 800
const VIEW_HEIGHT = 600
const PLAYER_SPEED = 240
const POSITION_EMIT_INTERVAL_MS = 150

export class CityScene extends Phaser.Scene {
  constructor() {
    super('CityScene')
    this.roundNumber = 1
    this.startPaused = true
    this.activeMap = null
    this.isTransitioning = false

    this.player = null
    this.playerShadow = null
    this.playerLabel = null
    this.facing = 'down'
    this.colliders = null
    this.cursors = null
    this.wasd = null
    this.touchInput = { up: false, down: false, left: false, right: false }
    this.isMovementPaused = true
    this.scenarioTriggered = false
    this.canReTriggerZone = true
    this.zoneCooldownUntil = 0
    this.lastPositionEmit = 0
    this.lastDustTime = 0

    this.phoneIconContainer = null
    this.phoneGlow = null
    this.phonePromptShown = false
    this.phoneDelayEvent = null
    this.ringingBanner = null
    this.pulseTimer = null
    this.environmentTint = null
    this.objectiveRing = null
    this.objectiveArrow = null
    this.objectiveLabel = null
  }

  init(data) {
    this.roundNumber = Number(data?.roundNumber) || 1
    this.startPaused = data?.startPaused !== undefined ? Boolean(data.startPaused) : true
    this.isTransitioning = false
  }

  preload() {
    generateCityAssets(this)
  }

  create() {
    this.activeMap = getMapForRound(this.roundNumber)
    const { worldWidth, worldHeight, spawn, triggerZone } = this.activeMap

    this.isMovementPaused = this.startPaused
    this.scenarioTriggered = false
    this.canReTriggerZone = true
    this.zoneCooldownUntil = 0
    this.phonePromptShown = false
    this.facing = 'down'
    this.lastPositionEmit = 0
    this.lastDustTime = 0
    this.touchInput = { up: false, down: false, left: false, right: false }

    this.physics.world.setBounds(0, 0, worldWidth, worldHeight)
    this.colliders = this.physics.add.staticGroup()

    this.activeMap.build(this)
    this.createObjectiveMarker(triggerZone)
    this.createPlayerAnimations()
    this.createPlayer(spawn)
    this.physics.add.collider(this.player, this.colliders)
    this.setupCamera(worldWidth, worldHeight, spawn)
    this.setupKeyboardControls()
    this.createEnvironmentTint(
      this.activeMap.tintColor,
      this.activeMap.tintAlpha,
      Boolean(this.activeMap.hasVignette),
    )
    this.createTouchControls()
    this.createPhoneRingingIcon()
    this.createRingingBanner()

    this.cameras.main.fadeIn(200, 15, 23, 42)
    this.emitPlayerPosition(0)

    if (!this.isMovementPaused) {
      this.schedulePhonePrompt()
    }

    EventBus.on(EVENTS.RESUME_MOVEMENT, this.handleResumeMovement, this)
    EventBus.on(EVENTS.RESUME_CITY, this.handleResumeMovement, this)
    EventBus.on(EVENTS.LEAVE_SCENARIO, this.handleLeaveScenario, this)
    EventBus.on(EVENTS.PAUSE_CITY, this.handlePauseCity, this)
    EventBus.on(EVENTS.EXIT_TO_MENU, this.handleExitToMenu, this)
    EventBus.on(EVENTS.START_ROUND, this.handleStartRound, this)
    this.events.once('shutdown', this.cleanupListeners, this)
    this.events.once('destroy', this.cleanupListeners, this)

    EventBus.emit(EVENTS.SCENE_READY, this)
  }

  cleanupListeners() {
    EventBus.off(EVENTS.RESUME_MOVEMENT, this.handleResumeMovement, this)
    EventBus.off(EVENTS.RESUME_CITY, this.handleResumeMovement, this)
    EventBus.off(EVENTS.LEAVE_SCENARIO, this.handleLeaveScenario, this)
    EventBus.off(EVENTS.PAUSE_CITY, this.handlePauseCity, this)
    EventBus.off(EVENTS.EXIT_TO_MENU, this.handleExitToMenu, this)
    EventBus.off(EVENTS.START_ROUND, this.handleStartRound, this)
    this.clearPhonePromptTimer()
    this.stopPulseLoop()
  }

  addStaticCollider(x, y, width, height) {
    const box = this.add.rectangle(x, y, width, height, 0x000000, 0)
    this.physics.add.existing(box, true)
    this.colliders.add(box)
  }

  createObjectiveMarker(triggerZone) {
    const beaconGlow = this.add
      .image(triggerZone.x, triggerZone.y, 'prop_halo_cyan')
      .setDepth(5)
      .setScale(1.1)
      .setBlendMode(Phaser.BlendModes.ADD)
      .setAlpha(0.65)

    this.tweens.add({
      targets: beaconGlow,
      scale: { from: 0.95, to: 1.28 },
      alpha: { from: 0.35, to: 0.85 },
      duration: 1100,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    })

    this.objectiveRing = this.add.circle(
      triggerZone.x,
      triggerZone.y,
      triggerZone.radius,
      0x38bdf8,
      0.16,
    )
    this.objectiveRing.setStrokeStyle(3, 0xfef08a, 0.9)
    this.objectiveRing.setDepth(6)

    this.tweens.add({
      targets: this.objectiveRing,
      scale: { from: 0.94, to: 1.08 },
      alpha: { from: 0.55, to: 1 },
      duration: 900,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    })

    this.objectiveArrow = this.add
      .text(triggerZone.x, triggerZone.y - 54, '⬇️', { fontSize: '30px' })
      .setOrigin(0.5)
      .setDepth(1800)

    this.tweens.add({
      targets: this.objectiveArrow,
      y: triggerZone.y - 66,
      duration: 550,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    })

    this.objectiveLabel = this.add
      .text(triggerZone.x, triggerZone.y + 42, triggerZone.label, {
        fontFamily: 'system-ui, sans-serif',
        fontSize: '11px',
        fontStyle: 'bold',
        color: '#fef08a',
        backgroundColor: '#991b1b',
        padding: { x: 8, y: 3 },
      })
      .setOrigin(0.5)
      .setDepth(1800)
  }

  createPlayerAnimations() {
    const dirs = [
      { key: 'down', row: 0 },
      { key: 'left', row: 1 },
      { key: 'right', row: 2 },
      { key: 'up', row: 3 },
    ]

    dirs.forEach(({ key, row }) => {
      const start = row * 4
      if (!this.anims.exists(`walk-${key}`)) {
        this.anims.create({
          key: `walk-${key}`,
          frames: this.anims.generateFrameNumbers('player_human', {
            frames: [start, start + 1, start + 2, start + 3],
          }),
          frameRate: 8,
          repeat: -1,
        })
      }
      if (!this.anims.exists(`idle-${key}`)) {
        this.anims.create({
          key: `idle-${key}`,
          frames: [{ key: 'player_human', frame: start }],
          frameRate: 1,
          repeat: 0,
        })
      }
    })
  }

  createPlayer(spawn) {
    this.playerShadow = this.add.ellipse(spawn.x, spawn.y + 22, 34, 12, 0x0f172a, 0.35)
    this.player = this.physics.add.sprite(spawn.x, spawn.y, 'player_human', 0)
    this.player.body.setSize(26, 14)
    this.player.body.setOffset(19, 40)
    this.player.setCollideWorldBounds(true)
    this.player.play('idle-down')

    this.playerLabel = this.add
      .text(spawn.x, spawn.y - 34, 'YOU', {
        fontFamily: 'system-ui, sans-serif',
        fontSize: '10px',
        fontStyle: 'bold',
        color: '#ffffff',
        backgroundColor: '#0f172a',
        padding: { x: 5, y: 1 },
      })
      .setOrigin(0.5)

    this.syncPlayerAttachments()
  }

  syncPlayerAttachments(isWalking = false, time = 0) {
    if (!this.player) return
    const footDepth = this.player.y + 22
    this.player.setDepth(footDepth)
    if (this.playerShadow) {
      this.playerShadow.setPosition(this.player.x, this.player.y + 22)
      this.playerShadow.setDepth(footDepth - 1)
      if (isWalking) {
        const pulse = 1 - Math.abs(Math.sin(time * 0.012)) * 0.14
        this.playerShadow.setScale(pulse, 0.92 + (1 - pulse) * 0.4)
      } else {
        this.playerShadow.setScale(1, 1)
      }
    }
    if (this.playerLabel) {
      this.playerLabel.setPosition(this.player.x, this.player.y - 34)
      this.playerLabel.setDepth(footDepth + 1)
    }
  }

  emitFootstepDust(time) {
    if (!this.player || time - this.lastDustTime < 165) return
    this.lastDustTime = time
    const jitterX = (Math.random() - 0.5) * 10
    const puff = this.add
      .image(this.player.x + jitterX, this.player.y + 21, 'dust_puff')
      .setDepth(this.player.y + 19)
      .setScale(0.75)
      .setAlpha(0.65)

    this.tweens.add({
      targets: puff,
      y: puff.y - 7,
      scale: 1.4,
      alpha: 0,
      duration: 320,
      ease: 'Cubic.easeOut',
      onComplete: () => puff.destroy(),
    })
  }

  snapPlayerIdle() {
    if (!this.player) return
    this.player.anims.play(`idle-${this.facing}`, true)
  }

  setupCamera(worldWidth, worldHeight, spawn) {
    this.cameras.main.setBounds(0, 0, worldWidth, worldHeight)
    this.cameras.main.startFollow(this.player, true, 0.1, 0.1)
    this.cameras.main.centerOn(spawn.x, spawn.y)
  }

  createEnvironmentTint(color, alpha, hasVignette = false) {
    this.environmentTint = this.add
      .rectangle(VIEW_WIDTH / 2, VIEW_HEIGHT / 2, VIEW_WIDTH, VIEW_HEIGHT, color, alpha)
      .setScrollFactor(0)
      .setDepth(1900)

    if (hasVignette) {
      this.add
        .image(VIEW_WIDTH / 2, VIEW_HEIGHT / 2, 'vignette_twilight')
        .setScrollFactor(0)
        .setDepth(1901)
    }
  }

  setupKeyboardControls() {
    this.cursors = this.input.keyboard.createCursorKeys()
    this.wasd = this.input.keyboard.addKeys({
      up: Phaser.Input.Keyboard.KeyCodes.W,
      down: Phaser.Input.Keyboard.KeyCodes.S,
      left: Phaser.Input.Keyboard.KeyCodes.A,
      right: Phaser.Input.Keyboard.KeyCodes.D,
    })
  }

  createTouchControls() {
    const baseX = 96
    const baseY = 506
    const step = 46

    const buttons = [
      { dir: 'up', x: baseX, y: baseY - step, label: '▲' },
      { dir: 'down', x: baseX, y: baseY + step, label: '▼' },
      { dir: 'left', x: baseX - step, y: baseY, label: '◀' },
      { dir: 'right', x: baseX + step, y: baseY, label: '▶' },
    ]

    buttons.forEach(({ dir, x, y, label }) => {
      const bg = this.add
        .rectangle(x, y, 42, 42, 0x0f172a, 0.72)
        .setStrokeStyle(2, 0x38bdf8, 0.85)
        .setScrollFactor(0)
        .setDepth(2050)
        .setInteractive({ useHandCursor: true })

      const txt = this.add
        .text(x, y, label, {
          fontFamily: 'system-ui, sans-serif',
          fontSize: '18px',
          color: '#f8fafc',
        })
        .setOrigin(0.5)
        .setScrollFactor(0)
        .setDepth(2051)

      const press = () => {
        this.touchInput[dir] = true
        bg.setFillStyle(0x0284c7, 0.95)
        bg.setScale(0.93)
        txt.setScale(0.93)
      }

      const release = () => {
        this.touchInput[dir] = false
        bg.setFillStyle(0x0f172a, 0.72)
        bg.setScale(1)
        txt.setScale(1)
      }

      bg.on('pointerdown', press)
      bg.on('pointerup', release)
      bg.on('pointerout', release)
      bg.on('pointerupoutside', release)
    })
  }

  createPhoneRingingIcon() {
    const x = 718
    const y = 114

    this.phoneGlow = this.add.circle(0, 0, 34, 0xf59e0b, 0.35)
    const circle = this.add.circle(0, 0, 26, 0xef4444, 1)
    circle.setStrokeStyle(3, 0xfef08a, 1)
    const emoji = this.add.text(0, -1, '📞', { fontSize: '26px' }).setOrigin(0.5)
    const caption = this.add
      .text(0, 36, 'Phone Ringing!', {
        fontFamily: 'system-ui, sans-serif',
        fontSize: '11px',
        fontStyle: 'bold',
        color: '#fef08a',
        backgroundColor: '#7f1d1d',
        padding: { x: 6, y: 2 },
      })
      .setOrigin(0.5)

    this.phoneIconContainer = this.add.container(x, y, [this.phoneGlow, circle, emoji, caption])
    this.phoneIconContainer.setScrollFactor(0)
    this.phoneIconContainer.setDepth(2060)
    this.phoneIconContainer.setSize(68, 68)
    this.phoneIconContainer.setVisible(false)
    this.phoneIconContainer.setInteractive({ useHandCursor: true })

    this.phoneIconContainer.on('pointerdown', () => {
      this.triggerActiveRoundScenario('phone_click')
    })
  }

  showPhoneRingingIcon() {
    if (this.phonePromptShown || !this.phoneIconContainer) return
    this.phonePromptShown = true
    this.phoneIconContainer.setVisible(true)
    this.phoneIconContainer.setScale(0.4)

    this.tweens.add({
      targets: this.phoneIconContainer,
      scale: 1,
      duration: 300,
      ease: 'Back.easeOut',
    })

    this.tweens.add({
      targets: this.phoneGlow,
      scale: { from: 0.95, to: 1.45 },
      alpha: { from: 0.55, to: 0.12 },
      duration: 700,
      yoyo: true,
      repeat: -1,
    })

    this.tweens.add({
      targets: this.phoneIconContainer,
      angle: { from: -7, to: 7 },
      duration: 140,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    })
  }

  createRingingBanner() {
    this.ringingBanner = this.add
      .text(VIEW_WIDTH / 2, 72, '📞 Incoming Call... Movement Paused', {
        fontFamily: 'system-ui, sans-serif',
        fontSize: '14px',
        fontStyle: 'bold',
        color: '#fef9c3',
        backgroundColor: '#991b1b',
        padding: { x: 12, y: 6 },
      })
      .setOrigin(0.5)
      .setScrollFactor(0)
      .setDepth(2065)
      .setVisible(false)
  }

  spawnPulseRing(x, y, color = 0xf59e0b, scrollFactor = 1) {
    const ring = this.add.circle(x, y, 22, color, 0)
    ring.setStrokeStyle(3, color, 0.9)
    ring.setScrollFactor(scrollFactor)
    ring.setDepth(2055)

    this.tweens.add({
      targets: ring,
      scale: 2.5,
      alpha: 0,
      duration: 950,
      ease: 'Cubic.easeOut',
      onComplete: () => ring.destroy(),
    })
  }

  startPulseLoop() {
    this.stopPulseLoop()
    const emitRings = () => {
      if (!this.scene.isActive() || !this.isMovementPaused) return
      if (this.player) {
        this.spawnPulseRing(this.player.x, this.player.y, 0xef4444, 1)
      }
      if (this.phoneIconContainer?.visible) {
        this.spawnPulseRing(
          this.phoneIconContainer.x,
          this.phoneIconContainer.y,
          0xfacc15,
          0,
        )
      }
    }

    emitRings()
    this.pulseTimer = this.time.addEvent({
      delay: 750,
      callback: emitRings,
      loop: true,
    })
  }

  stopPulseLoop() {
    if (this.pulseTimer) {
      this.pulseTimer.remove(false)
      this.pulseTimer = null
    }
  }

  clearPhonePromptTimer() {
    if (this.phoneDelayEvent) {
      this.phoneDelayEvent.remove(false)
      this.phoneDelayEvent = null
    }
  }

  schedulePhonePrompt() {
    this.clearPhonePromptTimer()
    this.phoneDelayEvent = this.time.delayedCall(3000, () => {
      if (!this.scene.isActive() || this.isMovementPaused || this.scenarioTriggered) return
      this.showPhoneRingingIcon()
    })
  }

  handleStartRound(payload) {
    const roundNumber = Number(payload?.roundNumber) || 1
    if (this.isTransitioning) return

    this.isTransitioning = true
    this.isMovementPaused = true
    this.touchInput = { up: false, down: false, left: false, right: false }
    this.clearPhonePromptTimer()
    this.stopPulseLoop()

    if (this.player?.body) {
      this.player.body.setVelocity(0, 0)
      this.snapPlayerIdle()
    }

    this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, () => {
      this.scene.restart({ roundNumber, startPaused: false })
    })
    this.cameras.main.fadeOut(160, 15, 23, 42)
  }

  resetPhoneAndRingingVisuals() {
    this.clearPhonePromptTimer()
    this.stopPulseLoop()
    this.phonePromptShown = false

    if (this.ringingBanner) {
      this.ringingBanner.setVisible(false)
    }

    if (this.phoneIconContainer) {
      this.tweens.killTweensOf(this.phoneIconContainer)
      this.tweens.killTweensOf(this.phoneGlow)
      this.phoneIconContainer.setVisible(false)
      this.phoneIconContainer.setAngle(0)
      this.phoneIconContainer.setScale(1)
    }
  }

  handlePauseCity() {
    this.isMovementPaused = true
    this.touchInput = { up: false, down: false, left: false, right: false }
    this.resetPhoneAndRingingVisuals()
    if (this.player?.body) {
      this.player.body.setVelocity(0, 0)
      this.snapPlayerIdle()
    }
  }

  handleExitToMenu() {
    this.scenarioTriggered = false
    this.canReTriggerZone = true
    this.zoneCooldownUntil = 0
    this.handlePauseCity()
  }

  triggerActiveRoundScenario(source) {
    if (this.scenarioTriggered || !this.activeMap) return

    const { triggerZone } = this.activeMap
    this.scenarioTriggered = true
    this.isMovementPaused = true
    this.touchInput = { up: false, down: false, left: false, right: false }

    if (this.player?.body) {
      this.player.body.setVelocity(0, 0)
      this.snapPlayerIdle()
    }

    if (!this.phonePromptShown) {
      this.showPhoneRingingIcon()
    }

    if (this.ringingBanner) {
      this.ringingBanner.setVisible(true)
    }

    this.startPulseLoop()

    EventBus.emit(EVENTS.TRIGGER_SCENARIO, {
      scenarioId: triggerZone.scenarioId,
      difficulty: triggerZone.difficulty,
      roundNumber: this.activeMap.id,
      source,
    })
  }

  handleResumeMovement() {
    if (!this.activeMap) return
    this.isMovementPaused = false
    this.scenarioTriggered = false
    this.stopPulseLoop()

    if (this.ringingBanner) {
      this.ringingBanner.setVisible(false)
    }

    const { triggerZone } = this.activeMap
    if (this.player) {
      const dist = Phaser.Math.Distance.Between(
        this.player.x,
        this.player.y,
        triggerZone.x,
        triggerZone.y,
      )
      this.canReTriggerZone = dist >= triggerZone.radius + 12
    }

    if (!this.phonePromptShown) {
      this.schedulePhonePrompt()
    }
  }

  handleLeaveScenario() {
    this.zoneCooldownUntil = this.time.now + 3500
    this.handleResumeMovement()
  }

  emitPlayerPosition(time) {
    if (!this.player || !this.activeMap) return
    this.lastPositionEmit = time
    EventBus.emit(EVENTS.PLAYER_POSITION, {
      x: Math.round(this.player.x),
      y: Math.round(this.player.y),
      worldWidth: this.activeMap.worldWidth,
      worldHeight: this.activeMap.worldHeight,
      currentRound: this.activeMap.id,
      mapName: this.activeMap.name,
      landmarks: this.activeMap.landmarks,
      triggerZone: this.activeMap.triggerZone,
    })
  }

  update(time) {
    if (!this.player?.body || !this.activeMap) return

    if (time - this.lastPositionEmit >= POSITION_EMIT_INTERVAL_MS) {
      this.emitPlayerPosition(time)
    }

    if (this.isMovementPaused) {
      this.player.body.setVelocity(0, 0)
      this.snapPlayerIdle()
      this.syncPlayerAttachments()
      return
    }

    let vx = 0
    let vy = 0

    if (this.cursors.left.isDown || this.wasd.left.isDown || this.touchInput.left) vx -= 1
    if (this.cursors.right.isDown || this.wasd.right.isDown || this.touchInput.right) vx += 1
    if (this.cursors.up.isDown || this.wasd.up.isDown || this.touchInput.up) vy -= 1
    if (this.cursors.down.isDown || this.wasd.down.isDown || this.touchInput.down) vy += 1

    if (vx !== 0 && vy !== 0) {
      const norm = Math.SQRT1_2
      vx *= norm
      vy *= norm
    }

    this.player.body.setVelocity(vx * PLAYER_SPEED, vy * PLAYER_SPEED)

    const isWalking = vx !== 0 || vy !== 0
    if (isWalking) {
      if (Math.abs(vx) >= Math.abs(vy)) {
        this.facing = vx < 0 ? 'left' : 'right'
      } else {
        this.facing = vy < 0 ? 'up' : 'down'
      }
      this.player.anims.play(`walk-${this.facing}`, true)
      this.emitFootstepDust(time)
    } else {
      this.snapPlayerIdle()
    }

    this.syncPlayerAttachments(isWalking, time)

    const { triggerZone } = this.activeMap
    const distToZone = Phaser.Math.Distance.Between(
      this.player.x,
      this.player.y,
      triggerZone.x,
      triggerZone.y,
    )

    if (!this.canReTriggerZone && distToZone >= triggerZone.radius + 14) {
      this.canReTriggerZone = true
    }

    if (
      this.canReTriggerZone &&
      time >= this.zoneCooldownUntil &&
      distToZone <= triggerZone.radius
    ) {
      this.triggerActiveRoundScenario('zone_proximity')
    }
  }
}

export default CityScene
