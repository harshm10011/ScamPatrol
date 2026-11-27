import Phaser from 'phaser'
import {
  addMapPerimeter,
  drawHorizontalRoad,
  drawSkyAndBase,
  drawVerticalRoad,
  placeMapBuilding,
  placeMapProp,
} from './mapHelpers'

export const round1Map = {
  id: 1,
  name: 'Financial Street',
  worldWidth: 1400,
  worldHeight: 1000,
  spawn: { x: 700, y: 645 },
  tintColor: 0xfef3c7,
  tintAlpha: 0.06,
  hasVignette: false,
  theme: {
    bgClass: 'bg-sky-500/15 border-sky-400/35',
    titleColor: 'text-sky-300',
    badgeLabel: 'Daytime Financial District',
  },
  landmarks: [
    { id: 'townhall', label: 'Town Hall', emoji: '🏛️', x: 340, y: 245 },
    { id: 'post', label: 'Post Office', emoji: '📮', x: 1060, y: 245 },
    { id: 'bank', label: 'Local Bank', emoji: '🏦', x: 330, y: 500 },
    { id: 'atm', label: 'ATM Kiosk', emoji: '🏧', x: 525, y: 514 },
    { id: 'tea', label: 'Tea Stall', emoji: '☕', x: 1020, y: 502 },
  ],
  triggerZone: {
    x: 525,
    y: 604,
    radius: 78,
    label: 'ATM SCAM ZONE',
    scenarioId: 'fake_bank_call',
    difficulty: 1,
  },
  build(scene) {
    const g = drawSkyAndBase(scene, {
      width: this.worldWidth,
      height: this.worldHeight,
      skyTop: 0x38bdf8,
      skyBot: 0x7dd3fc,
      sidewalkKey: 'sidewalk_day',
      grassKey: 'grass_park',
      parkTopY: 840,
      title: 'ROUND 1 • FINANCIAL STREET',
      bannerBg: '#1e3a8a',
      bannerFg: '#ffffff',
    })

    // Sunny sky props
    scene.add.text(130, 56, '☀️', { fontSize: '46px' }).setOrigin(0.5).setDepth(2)
    scene.add.text(460, 68, '☁️', { fontSize: '38px' }).setOrigin(0.5).setDepth(2)
    scene.add.text(980, 62, '☁️', { fontSize: '40px' }).setOrigin(0.5).setDepth(2)

    // Financial Street horizontal boulevards + central avenue
    drawVerticalRoad(scene, 700, 185, 760, 88)
    drawHorizontalRoad(scene, g, this.worldWidth, 305, 110, [480, 960])
    drawHorizontalRoad(scene, g, this.worldWidth, 710, 125, [525, 960])

    addMapPerimeter(scene, this.worldWidth, this.worldHeight)

    // Civic buildings on north block
    placeMapBuilding(scene, 'bldg_north_townhall', 340, 245, 58)
    placeMapBuilding(scene, 'bldg_north_post', 1060, 245, 58)

    // Main Financial Street buildings
    placeMapBuilding(scene, 'bldg_bank', 330, 500, 76)
    placeMapBuilding(scene, 'bldg_atm', 525, 514, 56)
    placeMapBuilding(scene, 'bldg_tea', 1020, 502, 72)

    // Zone 1 ATM additive cyan glow & potted plants flanking entrances
    const atmGlow = scene.add
      .image(525, 522, 'prop_halo_cyan')
      .setDepth(490)
      .setBlendMode(Phaser.BlendModes.ADD)
      .setAlpha(0.75)
    scene.tweens.add({
      targets: atmGlow,
      alpha: { from: 0.45, to: 0.9 },
      scale: { from: 0.92, to: 1.08 },
      duration: 1300,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    })

    ;[215, 445, 910, 1130].forEach((px) => {
      placeMapProp(scene, 'prop_potted_plant', px, 552, 22, 16, 16)
    })

    // Trees, streetlights, benches, dustbins & parked scooters
    ;[120, 830, 1260].forEach((tx) => {
      placeMapProp(scene, 'prop_tree', tx, 252, 26, 20, 36)
      placeMapProp(scene, 'prop_tree', tx, 892, 26, 20, 36)
    })

    ;[260, 620, 880, 1180].forEach((lx) => {
      placeMapProp(scene, 'prop_streetlight', lx, 442, 14, 14, 42)
      placeMapProp(scene, 'prop_streetlight', lx, 672, 14, 14, 42)
    })

    ;[360, 1020].forEach((bx) => {
      placeMapProp(scene, 'prop_bench', bx, 880, 54, 18, 12)
      placeMapProp(scene, 'prop_dustbin', bx + 54, 882, 20, 14, 14)
    })

    placeMapProp(scene, 'prop_scooter', 190, 650, 46, 18, 12)
    placeMapProp(scene, 'prop_scooter', 1175, 650, 46, 18, 12)
  },
}

export default round1Map
