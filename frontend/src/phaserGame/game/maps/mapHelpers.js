/**
 * Shared builders for standalone 1400x1000 district map modules.
 */

export function drawSkyAndBase(
  scene,
  { width, height, skyTop, skyBot, sidewalkKey, grassKey, parkTopY, title, bannerBg, bannerFg },
) {
  const g = scene.add.graphics().setDepth(1)

  g.fillStyle(skyTop, 1)
  g.fillRect(0, 0, width, 100)
  g.fillStyle(skyBot, 1)
  g.fillRect(0, 100, width, 80)

  scene.add.tileSprite(width / 2, (180 + parkTopY) / 2, width, parkTopY - 180, sidewalkKey).setDepth(0)
  scene.add.tileSprite(width / 2, (parkTopY + height) / 2, width, height - parkTopY, grassKey).setDepth(0)

  g.fillStyle(0x1e293b, 0.85)
  g.fillRect(0, 178, width, 5)
  g.fillRect(0, parkTopY - 4, width, 6)

  scene.add
    .text(width / 2, 142, title, {
      fontFamily: 'system-ui, sans-serif',
      fontSize: '18px',
      fontStyle: 'bold',
      color: bannerFg,
      backgroundColor: bannerBg,
      padding: { x: 16, y: 6 },
    })
    .setOrigin(0.5)
    .setDepth(5)

  return g
}

function drawCurbStrip(g, width, y) {
  const segW = 28
  for (let x = 0; x < width; x += segW) {
    const isLight = Math.floor(x / segW) % 2 === 0
    g.fillStyle(isLight ? 0xf8fafc : 0x1e293b, 0.95)
    g.fillRect(x, y, Math.min(segW, width - x), 6)
  }
  g.lineStyle(1, 0x0f172a, 0.85)
  g.strokeRect(0, y, width, 6)
}

export function drawHorizontalRoad(scene, g, width, y, height, crosswalkXs = []) {
  scene.add.tileSprite(width / 2, y + height / 2, width, height, 'road_asphalt').setDepth(1)

  // Painted black-and-white curb stones along top and bottom road edges
  drawCurbStrip(g, width, y - 6)
  drawCurbStrip(g, width, y + height)

  g.fillStyle(0xfacc15, 0.92)
  for (let x = 28; x < width - 28; x += 68) {
    g.fillRoundedRect(x, y + height / 2 - 3.5, 38, 7, 3)
  }

  g.fillStyle(0xf8fafc, 0.9)
  crosswalkXs.forEach((cx) => {
    for (let cy = y + 12; cy < y + height - 12; cy += 24) {
      g.fillRoundedRect(cx - 26, cy, 52, 13, 2)
    }
  })
}

export function drawVerticalRoad(scene, x, topY, height, width = 84) {
  scene.add.tileSprite(x, topY + height / 2, width, height, 'road_asphalt').setDepth(1).setAlpha(0.92)
}

export function addMapPerimeter(scene, width, height) {
  scene.add.tileSprite(width / 2, 184, width - 48, 22, 'prop_fence').setDepth(188)
  scene.add.tileSprite(width / 2, height - 18, width - 48, 22, 'prop_fence').setDepth(height - 12)

  const g = scene.add.graphics().setDepth(4)
  g.fillStyle(0x334155, 0.95)
  g.fillRect(0, 178, 26, height - 178)
  g.fillRect(width - 26, 178, 26, height - 178)

  scene.addStaticCollider(width / 2, 176, width, 24)
  scene.addStaticCollider(width / 2, height - 12, width, 24)
  scene.addStaticCollider(14, height / 2, 28, height)
  scene.addStaticCollider(width - 14, height / 2, 28, height)
}

export function placeMapBuilding(scene, key, x, y, colliderHeight = 72) {
  const sprite = scene.add.image(x, y, key)
  const baseY = y + sprite.height / 2 - 8
  sprite.setDepth(baseY)
  scene.addStaticCollider(x, baseY - colliderHeight / 2, sprite.width - 20, colliderHeight)
  return sprite
}

export function placeMapProp(scene, key, x, y, colliderW, colliderH, baseOffset) {
  const baseY = y + baseOffset

  if (key === 'prop_tree') {
    const tree = scene.add.image(x, baseY, key).setOrigin(0.5, 0.875)
    tree.setDepth(baseY)
    if (colliderW && colliderH) {
      scene.addStaticCollider(x, baseY - colliderH / 2, colliderW, colliderH)
    }
    scene.tweens.add({
      targets: tree,
      angle: { from: -1.6, to: 1.6 },
      duration: 2400 + (x % 5) * 220,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    })
    return tree
  }

  const img = scene.add.image(x, y, key)
  img.setDepth(baseY)
  if (colliderW && colliderH) {
    scene.addStaticCollider(x, baseY - colliderH / 2, colliderW, colliderH)
  }
  return img
}
