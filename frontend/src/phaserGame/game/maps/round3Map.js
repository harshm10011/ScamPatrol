import Phaser from 'phaser'
import {
  addMapPerimeter,
  drawHorizontalRoad,
  drawSkyAndBase,
  drawVerticalRoad,
  placeMapBuilding,
  placeMapProp,
} from './mapHelpers'

export const round3Map = {
  id: 3,
  name: 'Transit & Cyber Hub',
  worldWidth: 1400,
  worldHeight: 1000,
  spawn: { x: 890, y: 595 },
  tintColor: 0x1e1b4b,
  tintAlpha: 0.18,
  hasVignette: true,
  theme: {
    bgClass: 'bg-indigo-500/20 border-indigo-400/35',
    titleColor: 'text-cyan-300',
    badgeLabel: 'Dusk Transit & Cyber Hub',
  },
  landmarks: [
    { id: 'metro', label: 'Metro Gate', emoji: '🚇', x: 360, y: 245 },
    { id: 'helpdesk', label: 'Cyber Helpdesk', emoji: '🛡️', x: 1040, y: 245 },
    { id: 'bus', label: 'City Bus Stand', emoji: '🚌', x: 310, y: 470 },
    { id: 'cyber', label: 'Cyber Cafe', emoji: '💻', x: 700, y: 455 },
    { id: 'courier', label: 'Express Courier', emoji: '📦', x: 1090, y: 470 },
  ],
  triggerZone: {
    x: 700,
    y: 555,
    radius: 78,
    label: 'CYBER CAFE ZONE',
    scenarioId: 'fake_bank_call',
    difficulty: 1,
  },
  build(scene) {
    const g = drawSkyAndBase(scene, {
      width: this.worldWidth,
      height: this.worldHeight,
      skyTop: 0x1e1b4b,
      skyBot: 0x312e81,
      sidewalkKey: 'sidewalk_dusk',
      grassKey: 'grass_park_dusk',
      parkTopY: 855,
      title: 'ROUND 3 • TRANSIT & CYBER HUB',
      bannerBg: '#0f172a',
      bannerFg: '#38bdf8',
    })

    // Dusk/evening moon & stars
    scene.add.text(160, 56, '🌙', { fontSize: '40px' }).setOrigin(0.5).setDepth(2)
    scene.add.text(460, 52, '✨', { fontSize: '26px' }).setOrigin(0.5).setDepth(2)
    scene.add.text(980, 62, '✨', { fontSize: '28px' }).setOrigin(0.5).setDepth(2)
    scene.add.text(1240, 50, '✨', { fontSize: '24px' }).setOrigin(0.5).setDepth(2)

    // Dual Transit Highway & Twin Connector Lanes
    drawVerticalRoad(scene, 510, 185, 670, 82)
    drawVerticalRoad(scene, 890, 185, 670, 82)
    drawHorizontalRoad(scene, g, this.worldWidth, 665, 145, [310, 700, 1090])

    addMapPerimeter(scene, this.worldWidth, this.worldHeight)

    // Upper Metro & Cyber Helpdesk
    placeMapBuilding(scene, 'bldg_north_metro', 360, 245, 58)
    placeMapBuilding(scene, 'bldg_north_helpdesk', 1040, 245, 58)

    // Transit & Cyber Hub Main Strip
    placeMapBuilding(scene, 'bldg_bus', 310, 470, 72)
    placeMapBuilding(scene, 'bldg_cyber', 700, 455, 76)
    placeMapBuilding(scene, 'bldg_courier', 1090, 470, 72)

    // Cyber Cafe neon signboard additive halo
    const cyberGlow = scene.add
      .image(700, 430, 'prop_halo_cyan')
      .setDepth(440)
      .setScale(1.25)
      .setBlendMode(Phaser.BlendModes.ADD)
    scene.tweens.add({
      targets: cyberGlow,
      alpha: { from: 0.55, to: 0.95 },
      duration: 1100,
      yoyo: true,
      repeat: -1,
    })

    // Warm additive glowing evening streetlights
    ;[200, 565, 835, 1200].forEach((lx) => {
      placeMapProp(scene, 'prop_streetlight', lx, 385, 14, 14, 42)
      scene.add
        .image(lx, 355, 'prop_halo_warm')
        .setDepth(428)
        .setBlendMode(Phaser.BlendModes.ADD)
        .setAlpha(0.82)
      placeMapProp(scene, 'prop_streetlight', lx, 628, 14, 14, 42)
      scene.add
        .image(lx, 598, 'prop_halo_warm')
        .setDepth(672)
        .setBlendMode(Phaser.BlendModes.ADD)
        .setAlpha(0.82)
    })

    // Auto-rickshaws waiting by the Bus Stand and Transit curb
    placeMapProp(scene, 'prop_autorickshaw', 210, 595, 66, 22, 16)
    placeMapProp(scene, 'prop_autorickshaw', 395, 595, 66, 22, 16)
    placeMapProp(scene, 'prop_scooter', 1175, 595, 46, 18, 12)

    // Dusk park trees, benches, dustbins
    ;[120, 700, 1280].forEach((tx) => {
      placeMapProp(scene, 'prop_tree', tx, 905, 26, 20, 36)
    })
    ;[340, 1060].forEach((bx) => {
      placeMapProp(scene, 'prop_bench', bx, 905, 54, 18, 12)
      placeMapProp(scene, 'prop_dustbin', bx + 56, 907, 20, 14, 14)
    })
  },
}

export default round3Map
