import {
  addMapPerimeter,
  drawHorizontalRoad,
  drawSkyAndBase,
  drawVerticalRoad,
  placeMapBuilding,
  placeMapProp,
} from './mapHelpers'

export const round2Map = {
  id: 2,
  name: 'Local Market / Bazaar',
  worldWidth: 1400,
  worldHeight: 1000,
  spawn: { x: 700, y: 650 },
  tintColor: 0xfdba74,
  tintAlpha: 0.07,
  hasVignette: false,
  theme: {
    bgClass: 'bg-amber-500/15 border-amber-400/35',
    titleColor: 'text-amber-300',
    badgeLabel: 'Vibrant Market Square',
  },
  landmarks: [
    { id: 'sweet', label: 'Sweet Mart', emoji: '🍮', x: 700, y: 235 },
    { id: 'kirana', label: 'Kirana Store', emoji: '🏪', x: 350, y: 425 },
    { id: 'recharge', label: 'Mobile Recharge', emoji: '📱', x: 700, y: 390 },
    { id: 'veg', label: 'Vegetable Stall', emoji: '🥬', x: 1050, y: 425 },
    { id: 'cloth', label: 'Cloth Bazaar', emoji: '👗', x: 350, y: 650 },
    { id: 'grocery', label: 'Fresh Grocery', emoji: '🛒', x: 1050, y: 650 },
  ],
  triggerZone: {
    x: 700,
    y: 492,
    radius: 78,
    label: 'RECHARGE SCAM ZONE',
    scenarioId: 'fake_bank_call',
    difficulty: 1,
  },
  build(scene) {
    const g = drawSkyAndBase(scene, {
      width: this.worldWidth,
      height: this.worldHeight,
      skyTop: 0xf59e0b,
      skyBot: 0xfde68a,
      sidewalkKey: 'sidewalk_market',
      grassKey: 'grass_park',
      parkTopY: 870,
      title: 'ROUND 2 • LOCAL MARKET / BAZAAR',
      bannerBg: '#b45309',
      bannerFg: '#fffbeb',
    })

    // Warm market sky
    scene.add.text(170, 62, '🌤️', { fontSize: '44px' }).setOrigin(0.5).setDepth(2)
    scene.add.text(1180, 68, '☁️', { fontSize: '36px' }).setOrigin(0.5).setDepth(2)

    // Distinct Market Courtyard Loop Layout (outer perimeter roads + central pedestrian bazaar)
    drawVerticalRoad(scene, 140, 185, 685, 86)
    drawVerticalRoad(scene, 1260, 185, 685, 86)
    drawHorizontalRoad(scene, g, this.worldWidth, 745, 118, [460, 700, 940])

    addMapPerimeter(scene, this.worldWidth, this.worldHeight)

    // Bazaar shops clustered around the central square
    placeMapBuilding(scene, 'bldg_north_sweet', 700, 235, 58)
    placeMapBuilding(scene, 'bldg_kirana', 350, 425, 72)
    placeMapBuilding(scene, 'bldg_recharge', 700, 390, 76)
    placeMapBuilding(scene, 'bldg_veg_stall', 1050, 425, 72)
    placeMapBuilding(scene, 'bldg_north_cloth', 350, 650, 58)
    placeMapBuilding(scene, 'bldg_grocery', 1050, 650, 72)

    // Hanging festive buntings overhead with subtle wind sway
    ;[525, 700, 875].forEach((bx, idx) => {
      const topBunting = scene.add.image(bx, 465, 'prop_bunting').setDepth(960)
      const botBunting = scene.add.image(bx, 585, 'prop_bunting').setDepth(960)
      scene.tweens.add({
        targets: [topBunting, botBunting],
        angle: { from: -1.4, to: 1.4 },
        y: '+=2',
        duration: 1800 + idx * 250,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      })
    })

    // Market trees, benches, dustbins & scooters
    ;[235, 1165].forEach((tx) => {
      placeMapProp(scene, 'prop_tree', tx, 275, 26, 20, 36)
      placeMapProp(scene, 'prop_tree', tx, 905, 26, 20, 36)
    })

    ;[520, 880].forEach((lx) => {
      placeMapProp(scene, 'prop_streetlight', lx, 330, 14, 14, 42)
      placeMapProp(scene, 'prop_streetlight', lx, 700, 14, 14, 42)
    })

    ;[530, 870].forEach((bx) => {
      placeMapProp(scene, 'prop_bench', bx, 910, 54, 18, 12)
      placeMapProp(scene, 'prop_dustbin', bx + 56, 912, 20, 14, 14)
    })

    placeMapProp(scene, 'prop_scooter', 515, 545, 46, 18, 12)
    placeMapProp(scene, 'prop_scooter', 895, 545, 46, 18, 12)
  },
}

export default round2Map
