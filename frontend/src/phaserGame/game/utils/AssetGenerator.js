/**
 * Procedural offscreen HTML5 Canvas asset generator for Cyber Scam City.
 * Produces a shaded, outlined 64x64 4x4 human spritesheet, grained roads/sidewalks,
 * layered 2.5D buildings with diagonal window streaks & drop shadows, detailed props,
 * additive glow halos, footstep dust puffs, and twilight vignette overlays.
 */

const OUTLINE = '#1e293b'

function registerCanvasTexture(scene, key, width, height, drawFn) {
  if (scene.textures.exists(key)) return
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  drawFn(ctx, width, height)
  scene.textures.addCanvas(key, canvas)
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const radius = typeof r === 'number' ? { tl: r, tr: r, br: r, bl: r } : r
  ctx.beginPath()
  ctx.moveTo(x + radius.tl, y)
  ctx.lineTo(x + w - radius.tr, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius.tr)
  ctx.lineTo(x + w, y + h - radius.br)
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius.br, y + h)
  ctx.lineTo(x + radius.bl, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius.bl)
  ctx.lineTo(x, y + radius.tl)
  ctx.quadraticCurveTo(x, y, x + radius.tl, y)
  ctx.closePath()
}

function generatePlayerSpritesheet(scene) {
  const key = 'player_human'
  if (scene.textures.exists(key)) return

  const frameSize = 64
  const cols = 4
  const rows = 4
  const canvas = document.createElement('canvas')
  canvas.width = frameSize * cols
  canvas.height = frameSize * rows
  const ctx = canvas.getContext('2d')

  const directions = ['down', 'left', 'right', 'up']

  directions.forEach((dir, rowIdx) => {
    for (let colIdx = 0; colIdx < cols; colIdx += 1) {
      const ox = colIdx * frameSize
      const oy = rowIdx * frameSize
      const stride = colIdx === 1 ? 1 : colIdx === 3 ? -1 : 0
      const bob = stride !== 0 ? -1.5 : 0

      ctx.save()
      ctx.translate(ox + 32, oy + 32 + bob)
      ctx.lineJoin = 'round'

      const skin = '#f3bf8d'
      const skinShade = '#dfa16b'
      const sleeve = '#0f766e'
      const backpackColor = '#334155'
      const backpackAccent = '#f59e0b'

      // Backpack behind character when facing down or side, and full pack when facing up
      if (dir === 'left' || dir === 'right') {
        const packX = dir === 'right' ? -13 : 5
        ctx.fillStyle = backpackColor
        drawRoundedRect(ctx, packX, -7, 8, 15, 3)
        ctx.fill()
        ctx.strokeStyle = OUTLINE
        ctx.lineWidth = 1.6
        ctx.stroke()
        ctx.fillStyle = backpackAccent
        ctx.fillRect(packX + 1.5, -2, 5, 2.5)
      }

      // Legs & Shoes with crisp #1e293b outlines
      if (dir === 'down' || dir === 'up') {
        const leftLegY = 10 + stride * 4.2
        const rightLegY = 10 - stride * 4.2

        ctx.lineWidth = 1.6
        ctx.strokeStyle = OUTLINE

        // Trousers
        ctx.fillStyle = '#334155'
        drawRoundedRect(ctx, -9, leftLegY - 5, 7, 11, 2.5)
        ctx.fill()
        ctx.stroke()
        drawRoundedRect(ctx, 2, rightLegY - 5, 7, 11, 2.5)
        ctx.fill()
        ctx.stroke()

        // Shoes + sole highlight
        ctx.fillStyle = '#0f172a'
        drawRoundedRect(ctx, -9.5, leftLegY + 4, 8, 5.5, 2.5)
        ctx.fill()
        ctx.stroke()
        drawRoundedRect(ctx, 1.5, rightLegY + 4, 8, 5.5, 2.5)
        ctx.fill()
        ctx.stroke()
      } else {
        const frontLegX = stride * 5.5
        const backLegX = -stride * 5.5

        ctx.lineWidth = 1.6
        ctx.strokeStyle = OUTLINE

        // Back leg
        ctx.fillStyle = '#1e293b'
        drawRoundedRect(ctx, backLegX - 3.2, 7, 6.4, 11, 2.5)
        ctx.fill()
        ctx.stroke()

        // Front leg
        ctx.fillStyle = '#334155'
        drawRoundedRect(ctx, frontLegX - 3.2, 7, 6.4, 11, 2.5)
        ctx.fill()
        ctx.stroke()

        // Shoes
        ctx.fillStyle = '#0f172a'
        drawRoundedRect(ctx, backLegX - 3.8, 16, 8, 5, 2.2)
        ctx.fill()
        ctx.stroke()
        drawRoundedRect(ctx, frontLegX - 3.8, 16, 8, 5, 2.2)
        ctx.fill()
        ctx.stroke()
      }

      // Down/Up arms
      if (dir === 'down' || dir === 'up') {
        const leftArmY = -5 - stride * 3.8
        const rightArmY = -5 + stride * 3.8

        ctx.lineWidth = 1.6
        ctx.strokeStyle = OUTLINE

        ctx.fillStyle = sleeve
        drawRoundedRect(ctx, -16, leftArmY, 6, 10, 2.5)
        ctx.fill()
        ctx.stroke()
        drawRoundedRect(ctx, 10, rightArmY, 6, 10, 2.5)
        ctx.fill()
        ctx.stroke()

        ctx.fillStyle = skin
        ctx.beginPath()
        ctx.arc(-13, leftArmY + 11, 3, 0, Math.PI * 2)
        ctx.fill()
        ctx.stroke()
        ctx.beginPath()
        ctx.arc(13, rightArmY + 11, 3, 0, Math.PI * 2)
        ctx.fill()
        ctx.stroke()
      }

      // Torso / Casual Shirt with shading & outline
      const shirtGrad = ctx.createLinearGradient(0, -8, 0, 11)
      shirtGrad.addColorStop(0, '#2dd4bf')
      shirtGrad.addColorStop(0.55, '#14b8a6')
      shirtGrad.addColorStop(1, '#0f766e')
      ctx.fillStyle = shirtGrad
      const torsoW = dir === 'left' || dir === 'right' ? 16 : 22
      drawRoundedRect(ctx, -torsoW / 2, -8, torsoW, 18, 5)
      ctx.fill()
      ctx.strokeStyle = OUTLINE
      ctx.lineWidth = 1.8
      ctx.stroke()

      // Backpack straps on Down, full backpack on Up
      if (dir === 'down') {
        ctx.fillStyle = '#f8fafc'
        ctx.beginPath()
        ctx.moveTo(-5, -8)
        ctx.lineTo(0, -3)
        ctx.lineTo(5, -8)
        ctx.closePath()
        ctx.fill()
        ctx.strokeStyle = OUTLINE
        ctx.lineWidth = 1.2
        ctx.stroke()

        // Backpack shoulder straps
        ctx.fillStyle = backpackColor
        ctx.fillRect(-8.5, -7.5, 2.8, 14)
        ctx.fillRect(5.7, -7.5, 2.8, 14)
      } else if (dir === 'up') {
        ctx.fillStyle = backpackColor
        drawRoundedRect(ctx, -8.5, -6, 17, 15, 4)
        ctx.fill()
        ctx.strokeStyle = OUTLINE
        ctx.lineWidth = 1.6
        ctx.stroke()
        ctx.fillStyle = backpackAccent
        drawRoundedRect(ctx, -6, -1, 12, 3, 1.5)
        ctx.fill()
      }

      // Side-facing front arm
      if (dir === 'left' || dir === 'right') {
        const armSwing = -stride * 5
        ctx.lineWidth = 1.6
        ctx.strokeStyle = OUTLINE
        ctx.fillStyle = sleeve
        drawRoundedRect(ctx, armSwing - 3, -5, 6, 10.5, 3)
        ctx.fill()
        ctx.stroke()
        ctx.fillStyle = skin
        ctx.beginPath()
        ctx.arc(armSwing, 7, 3, 0, Math.PI * 2)
        ctx.fill()
        ctx.stroke()
      }

      // Head with subtle cheek shade + outline
      const headGrad = ctx.createRadialGradient(-2, -18, 2, 0, -16, 12)
      headGrad.addColorStop(0, skin)
      headGrad.addColorStop(1, skinShade)
      ctx.fillStyle = headGrad
      ctx.beginPath()
      ctx.arc(0, -16, 10.5, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = OUTLINE
      ctx.lineWidth = 1.8
      ctx.stroke()

      // Hair & Face details
      ctx.fillStyle = '#1e1b4b'
      ctx.strokeStyle = OUTLINE
      ctx.lineWidth = 1.5
      if (dir === 'up') {
        ctx.beginPath()
        ctx.arc(0, -16.8, 11, 0, Math.PI * 2)
        ctx.fill()
        ctx.stroke()
        // Hair highlight arc
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)'
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.arc(0, -19, 6.5, 1.15 * Math.PI, 1.85 * Math.PI)
        ctx.stroke()
      } else if (dir === 'down') {
        ctx.beginPath()
        ctx.arc(0, -18.2, 10.8, Math.PI, Math.PI * 2)
        ctx.lineTo(10.8, -17)
        ctx.quadraticCurveTo(4, -20.5, 0, -17.5)
        ctx.quadraticCurveTo(-5, -20.5, -10.8, -17)
        ctx.closePath()
        ctx.fill()
        ctx.stroke()

        // Hair highlight
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)'
        ctx.lineWidth = 1.3
        ctx.beginPath()
        ctx.arc(-1.5, -21, 5.5, 1.15 * Math.PI, 1.75 * Math.PI)
        ctx.stroke()

        // Eyes with tiny white catchlights
        ctx.fillStyle = '#0f172a'
        ctx.beginPath()
        ctx.arc(-3.6, -14.8, 1.5, 0, Math.PI * 2)
        ctx.arc(3.6, -14.8, 1.5, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = '#ffffff'
        ctx.beginPath()
        ctx.arc(-4.1, -15.3, 0.55, 0, Math.PI * 2)
        ctx.arc(3.1, -15.3, 0.55, 0, Math.PI * 2)
        ctx.fill()

        // Gentle smile
        ctx.strokeStyle = '#7c2d12'
        ctx.lineWidth = 1.2
        ctx.beginPath()
        ctx.arc(0, -12, 2.8, 0.15 * Math.PI, 0.85 * Math.PI)
        ctx.stroke()
      } else {
        const faceDir = dir === 'right' ? 1 : -1
        ctx.beginPath()
        ctx.arc(-faceDir * 2, -17.8, 10.5, 0, Math.PI * 2)
        ctx.fill()
        ctx.stroke()

        ctx.fillStyle = skin
        ctx.beginPath()
        ctx.arc(faceDir * 3.2, -15, 7, 0, Math.PI * 2)
        ctx.fill()

        ctx.fillStyle = '#0f172a'
        ctx.beginPath()
        ctx.arc(faceDir * 6, -15.2, 1.5, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = '#ffffff'
        ctx.beginPath()
        ctx.arc(faceDir * 5.6, -15.7, 0.5, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.restore()
    }
  })

  scene.textures.addSpriteSheet(key, canvas, {
    frameWidth: frameSize,
    frameHeight: frameSize,
  })
}

function generateEnvironmentTiles(scene) {
  registerCanvasTexture(scene, 'road_asphalt', 128, 128, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, 0, h)
    grad.addColorStop(0, '#1e293b')
    grad.addColorStop(0.5, '#253247')
    grad.addColorStop(1, '#1e293b')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, w, h)

    for (let i = 0; i < 420; i += 1) {
      const gx = (i * 37) % w
      const gy = (i * 53) % h
      ctx.fillStyle =
        i % 3 === 0
          ? 'rgba(148,163,184,0.16)'
          : i % 2 === 0
            ? 'rgba(15,23,42,0.34)'
            : 'rgba(203,213,225,0.08)'
      ctx.fillRect(gx, gy, 2, 2)
    }
  })

  const makeSidewalk = (key, base, tileAlt, grout, highlight) => {
    registerCanvasTexture(scene, key, 64, 64, (ctx, w, h) => {
      ctx.fillStyle = base
      ctx.fillRect(0, 0, w, h)
      ctx.fillStyle = tileAlt
      ctx.fillRect(0, 0, 32, 32)
      ctx.fillRect(32, 32, 32, 32)

      // Subtle bevel highlights on pavers
      ctx.fillStyle = highlight
      ctx.fillRect(1, 1, 29, 2)
      ctx.fillRect(33, 33, 29, 2)
      ctx.fillRect(33, 1, 29, 2)
      ctx.fillRect(1, 33, 29, 2)

      // Subtle stone grain
      for (let i = 0; i < 48; i += 1) {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(15,23,42,0.05)' : 'rgba(255,255,255,0.09)'
        ctx.fillRect((i * 17) % w, (i * 23) % h, 2, 2)
      }

      ctx.strokeStyle = grout
      ctx.lineWidth = 1.6
      ctx.strokeRect(0.8, 0.8, 30.4, 30.4)
      ctx.strokeRect(32.8, 0.8, 30.4, 30.4)
      ctx.strokeRect(0.8, 32.8, 30.4, 30.4)
      ctx.strokeRect(32.8, 32.8, 30.4, 30.4)
    })
  }

  makeSidewalk('sidewalk_day', '#e2e8f0', '#eef2f6', '#cbd5e1', 'rgba(255,255,255,0.6)')
  makeSidewalk('sidewalk_market', '#fde68a', '#fed7aa', '#d9770644', 'rgba(255,251,235,0.55)')
  makeSidewalk('sidewalk_dusk', '#334155', '#3e4e68', '#1e293b', 'rgba(148,163,184,0.18)')

  const makeGrass = (key, base, blade, dot) => {
    registerCanvasTexture(scene, key, 64, 64, (ctx, w, h) => {
      ctx.fillStyle = base
      ctx.fillRect(0, 0, w, h)
      ctx.fillStyle = blade
      for (let i = 0; i < 28; i += 1) {
        const x = (i * 19 + 5) % (w - 5)
        const y = (i * 29 + 7) % (h - 5)
        ctx.fillRect(x, y, 2, 4)
        ctx.fillRect(x + 2, y + 1, 2, 3)
      }
      ctx.fillStyle = dot
      for (let i = 0; i < 8; i += 1) {
        ctx.fillRect((i * 23 + 9) % (w - 4), (i * 31 + 11) % (h - 4), 2, 2)
      }
    })
  }

  makeGrass('grass_park', '#22c55e', '#16a34a', '#86efac')
  makeGrass('grass_park_dusk', '#0f766e', '#115e59', '#2dd4bf44')
}

function drawShopBuilding(ctx, w, h, opts) {
  const {
    roofTop,
    roofBottom,
    wallColor,
    wallShade,
    trimColor,
    doorColor,
    signBg,
    signBorder,
    signText,
    signTextColor = '#ffffff',
    awningPrimary,
    awningSecondary = '#fffbeb',
    isNeon = false,
  } = opts

  ctx.lineJoin = 'round'

  // Soft angled ground drop shadow
  ctx.fillStyle = 'rgba(15, 23, 42, 0.30)'
  ctx.beginPath()
  ctx.moveTo(10, h - 18)
  ctx.lineTo(w - 6, h - 18)
  ctx.lineTo(w, h - 2)
  ctx.lineTo(16, h - 2)
  ctx.closePath()
  ctx.fill()

  // Main 2.5D front facade with subtle vertical shade
  const wallGrad = ctx.createLinearGradient(0, 34, 0, h - 10)
  wallGrad.addColorStop(0, wallColor)
  wallGrad.addColorStop(1, wallShade || wallColor)
  ctx.fillStyle = wallGrad
  drawRoundedRect(ctx, 8, 34, w - 16, h - 44, 6)
  ctx.fill()
  ctx.strokeStyle = OUTLINE
  ctx.lineWidth = 2
  ctx.stroke()

  // Wall base plinth / skirting
  ctx.fillStyle = trimColor
  ctx.fillRect(9, h - 18, w - 18, 7)

  // Layered 2.5D roof with parapet edge
  const roofGrad = ctx.createLinearGradient(0, 4, 0, 40)
  roofGrad.addColorStop(0, roofTop)
  roofGrad.addColorStop(1, roofBottom)
  ctx.fillStyle = roofGrad
  drawRoundedRect(ctx, 2, 4, w - 4, 36, { tl: 10, tr: 10, bl: 4, br: 4 })
  ctx.fill()
  ctx.strokeStyle = OUTLINE
  ctx.lineWidth = 2
  ctx.stroke()

  // Roof parapet bevel & highlight rim
  ctx.fillStyle = 'rgba(255,255,255,0.2)'
  ctx.fillRect(8, 8, w - 16, 4)
  ctx.fillStyle = 'rgba(15,23,42,0.28)'
  ctx.fillRect(4, 34, w - 8, 5)

  // Shaded striped awning + shadow cast onto wall below
  if (awningPrimary) {
    ctx.fillStyle = 'rgba(15,23,42,0.22)'
    ctx.fillRect(11, 56, w - 22, 5)

    const stripeCount = 8
    const awX = 10
    const awW = w - 20
    const stripeW = awW / stripeCount
    for (let i = 0; i < stripeCount; i += 1) {
      ctx.fillStyle = i % 2 === 0 ? awningPrimary : awningSecondary
      ctx.fillRect(awX + i * stripeW, 40, stripeW, 17)
      // Scallop trim
      ctx.beginPath()
      ctx.arc(awX + i * stripeW + stripeW / 2, 57, stripeW / 2, 0, Math.PI)
      ctx.fill()
    }
    ctx.strokeStyle = OUTLINE
    ctx.lineWidth = 1.6
    ctx.strokeRect(awX, 40, awW, 17)
  }

  // Recessed glass windows with diagonal reflection streaks
  const winY = 66
  const winW = 34
  const winH = 28
  ;[18, w - 18 - winW].forEach((wx) => {
    ctx.fillStyle = OUTLINE
    drawRoundedRect(ctx, wx - 2.5, winY - 2.5, winW + 5, winH + 5, 4)
    ctx.fill()

    const glass = ctx.createLinearGradient(wx, winY, wx, winY + winH)
    glass.addColorStop(0, isNeon ? '#22d3ee' : '#bae6fd')
    glass.addColorStop(1, isNeon ? '#1e3a8a' : '#0284c7')
    ctx.fillStyle = glass
    ctx.fillRect(wx, winY, winW, winH)

    // Diagonal reflection streaks
    ctx.save()
    ctx.beginPath()
    ctx.rect(wx, winY, winW, winH)
    ctx.clip()
    ctx.fillStyle = 'rgba(255, 255, 255, 0.42)'
    ctx.beginPath()
    ctx.moveTo(wx + 4, winY + winH)
    ctx.lineTo(wx + 16, winY)
    ctx.lineTo(wx + 23, winY)
    ctx.lineTo(wx + 11, winY + winH)
    ctx.closePath()
    ctx.fill()
    ctx.fillStyle = 'rgba(255, 255, 255, 0.24)'
    ctx.beginPath()
    ctx.moveTo(wx + 20, winY + winH)
    ctx.lineTo(wx + 31, winY)
    ctx.lineTo(wx + 34, winY)
    ctx.lineTo(wx + 24, winY + winH)
    ctx.closePath()
    ctx.fill()
    ctx.restore()

    // Window pane frame
    ctx.strokeStyle = OUTLINE
    ctx.lineWidth = 1.8
    ctx.beginPath()
    ctx.moveTo(wx + winW / 2, winY)
    ctx.lineTo(wx + winW / 2, winY + winH)
    ctx.moveTo(wx, winY + winH / 2)
    ctx.lineTo(wx + winW, winY + winH / 2)
    ctx.stroke()
  })

  // Recessed central entrance doorway + step
  const doorW = 42
  const doorH = 48
  const doorX = w / 2 - doorW / 2
  const doorY = h - 11 - doorH
  ctx.fillStyle = OUTLINE
  drawRoundedRect(ctx, doorX - 3, doorY - 3, doorW + 6, doorH + 3, { tl: 6, tr: 6, bl: 0, br: 0 })
  ctx.fill()
  ctx.fillStyle = doorColor
  drawRoundedRect(ctx, doorX, doorY, doorW, doorH, { tl: 4, tr: 4, bl: 0, br: 0 })
  ctx.fill()

  ctx.strokeStyle = 'rgba(255,255,255,0.45)'
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.moveTo(w / 2, doorY + 4)
  ctx.lineTo(w / 2, doorY + doorH)
  ctx.stroke()

  // Crisp painted signboard mounted on roof fascia
  const signW = w - 28
  const signH = 22
  const signX = 14
  const signY = 12
  ctx.fillStyle = signBg
  drawRoundedRect(ctx, signX, signY, signW, signH, 5)
  ctx.fill()
  ctx.strokeStyle = isNeon ? signBorder : OUTLINE
  ctx.lineWidth = isNeon ? 2.2 : 1.8
  ctx.stroke()

  ctx.fillStyle = signTextColor
  ctx.font = 'bold 12px system-ui, -apple-system, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(signText, w / 2, signY + signH / 2 + 0.5)
}

function generateBuildings(scene) {
  const specs = [
    {
      key: 'bldg_bank',
      w: 190,
      h: 136,
      roofTop: '#1e3a8a',
      roofBottom: '#172554',
      wallColor: '#f1f5f9',
      wallShade: '#cbd5e1',
      trimColor: '#475569',
      doorColor: '#1d4ed8',
      signBg: '#1e40af',
      signBorder: '#93c5fd',
      signText: 'LOCAL BANK',
    },
    {
      key: 'bldg_tea',
      w: 186,
      h: 132,
      roofTop: '#92400e',
      roofBottom: '#78350f',
      wallColor: '#fef3c7',
      wallShade: '#fde68a',
      trimColor: '#b45309',
      doorColor: '#7c2d12',
      signBg: '#fffbeb',
      signBorder: '#b45309',
      signText: 'CHAI & TEA STALL',
      signTextColor: '#78350f',
      awningPrimary: '#ef4444',
    },
    {
      key: 'bldg_grocery',
      w: 186,
      h: 132,
      roofTop: '#15803d',
      roofBottom: '#14532d',
      wallColor: '#dcfce7',
      wallShade: '#bbf7d0',
      trimColor: '#16a34a',
      doorColor: '#166534',
      signBg: '#166534',
      signBorder: '#86efac',
      signText: 'FRESH GROCERY',
      awningPrimary: '#22c55e',
    },
    {
      key: 'bldg_veg_stall',
      w: 184,
      h: 130,
      roofTop: '#166534',
      roofBottom: '#14532d',
      wallColor: '#ecfccb',
      wallShade: '#d9f99d',
      trimColor: '#65a30d',
      doorColor: '#3f6212',
      signBg: '#365314',
      signBorder: '#bef264',
      signText: 'VEGETABLE STALL',
      awningPrimary: '#84cc16',
    },
    {
      key: 'bldg_recharge',
      w: 192,
      h: 136,
      roofTop: '#c2410c',
      roofBottom: '#7c2d12',
      wallColor: '#ffedd5',
      wallShade: '#fed7aa',
      trimColor: '#ea580c',
      doorColor: '#9a3412',
      signBg: '#ea580c',
      signBorder: '#fef08a',
      signText: 'MOBILE RECHARGE',
      awningPrimary: '#f97316',
    },
    {
      key: 'bldg_kirana',
      w: 182,
      h: 132,
      roofTop: '#b45309',
      roofBottom: '#78350f',
      wallColor: '#fef9c3',
      wallShade: '#fef08a',
      trimColor: '#ca8a04',
      doorColor: '#854d0e',
      signBg: '#a16207',
      signBorder: '#fde047',
      signText: 'KIRANA STORE',
      awningPrimary: '#eab308',
    },
    {
      key: 'bldg_bus',
      w: 186,
      h: 132,
      roofTop: '#0f766e',
      roofBottom: '#134e4a',
      wallColor: '#475569',
      wallShade: '#334155',
      trimColor: '#14b8a6',
      doorColor: '#0f172a',
      signBg: '#0f766e',
      signBorder: '#5eead4',
      signText: 'CITY BUS STAND',
    },
    {
      key: 'bldg_cyber',
      w: 194,
      h: 136,
      roofTop: '#3730a3',
      roofBottom: '#1e1b4b',
      wallColor: '#1e293b',
      wallShade: '#0f172a',
      trimColor: '#6366f1',
      doorColor: '#020617',
      signBg: '#0f172a',
      signBorder: '#22d3ee',
      signText: 'CYBER CAFE 24x7',
      signTextColor: '#67e8f9',
      isNeon: true,
    },
    {
      key: 'bldg_courier',
      w: 182,
      h: 132,
      roofTop: '#6d28d9',
      roofBottom: '#4c1d95',
      wallColor: '#312e81',
      wallShade: '#1e1b4b',
      trimColor: '#a855f7',
      doorColor: '#1e1b4b',
      signBg: '#5b21b6',
      signBorder: '#d8b4fe',
      signText: 'EXPRESS COURIER',
    },
  ]

  specs.forEach((s) => {
    registerCanvasTexture(scene, s.key, s.w, s.h, (ctx, w, h) => {
      drawShopBuilding(ctx, w, h, s)
    })
  })

  // Dedicated 2.5D ATM Kiosk with angled drop shadow & glass reflection
  registerCanvasTexture(scene, 'bldg_atm', 72, 108, (ctx, w, h) => {
    ctx.fillStyle = 'rgba(15,23,42,0.32)'
    drawRoundedRect(ctx, 8, h - 14, w - 8, 12, 5)
    ctx.fill()

    ctx.fillStyle = '#0f172a'
    drawRoundedRect(ctx, 8, 12, w - 16, h - 20, 8)
    ctx.fill()
    ctx.strokeStyle = '#38bdf8'
    ctx.lineWidth = 2
    ctx.stroke()

    ctx.fillStyle = '#0369a1'
    drawRoundedRect(ctx, 4, 6, w - 8, 22, 6)
    ctx.fill()
    ctx.strokeStyle = OUTLINE
    ctx.lineWidth = 1.6
    ctx.stroke()

    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 12px system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('ATM', w / 2, 17)

    // Glowing screen + reflection streak
    ctx.fillStyle = '#22d3ee'
    drawRoundedRect(ctx, 18, 36, w - 36, 26, 4)
    ctx.fill()
    ctx.fillStyle = 'rgba(255,255,255,0.4)'
    ctx.beginPath()
    ctx.moveTo(22, 62)
    ctx.lineTo(32, 36)
    ctx.lineTo(38, 36)
    ctx.lineTo(28, 62)
    ctx.closePath()
    ctx.fill()

    ctx.fillStyle = '#64748b'
    ctx.fillRect(20, 68, w - 40, 10)
    ctx.fillStyle = '#334155'
    ctx.fillRect(18, 84, w - 36, 6)
  })

  const northSpecs = [
    { key: 'bldg_north_townhall', signText: 'TOWN HALL', signBg: '#334155', roofTop: '#475569' },
    { key: 'bldg_north_post', signText: 'POST OFFICE', signBg: '#b91c1c', roofTop: '#991b1b' },
    { key: 'bldg_north_cloth', signText: 'CLOTH BAZAAR', signBg: '#d97706', roofTop: '#b45309' },
    { key: 'bldg_north_sweet', signText: 'SWEET MART', signBg: '#be185d', roofTop: '#9d174d' },
    { key: 'bldg_north_metro', signText: 'METRO GATE', signBg: '#0369a1', roofTop: '#075985' },
    { key: 'bldg_north_helpdesk', signText: 'CYBER HELPDESK', signBg: '#0f766e', roofTop: '#115e59' },
  ]

  northSpecs.forEach((n) => {
    registerCanvasTexture(scene, n.key, 160, 114, (ctx, w, h) => {
      drawShopBuilding(ctx, w, h, {
        roofTop: n.roofTop,
        roofBottom: '#1e293b',
        wallColor: '#f1f5f9',
        wallShade: '#cbd5e1',
        trimColor: '#64748b',
        doorColor: '#334155',
        signBg: n.signBg,
        signBorder: '#e2e8f0',
        signText: n.signText,
      })
    })
  })
}

function generatePropsAndHalos(scene) {
  // Multi-tone layered tree canopy with dappled highlights, outline & shadow
  registerCanvasTexture(scene, 'prop_tree', 84, 96, (ctx) => {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.30)'
    ctx.beginPath()
    ctx.ellipse(44, 83, 28, 10, 0, 0, Math.PI * 2)
    ctx.fill()

    // Trunk with outline
    ctx.fillStyle = '#78350f'
    drawRoundedRect(ctx, 36, 52, 12, 32, 4)
    ctx.fill()
    ctx.strokeStyle = OUTLINE
    ctx.lineWidth = 1.6
    ctx.stroke()
    ctx.fillStyle = '#92400e'
    ctx.fillRect(38, 54, 4, 28)

    // Foliage base silhouette + outline
    const clusters = [
      { x: 42, y: 40, r: 26, c: '#15803d', outline: true },
      { x: 25, y: 42, r: 19, c: '#166534', outline: true },
      { x: 59, y: 42, r: 19, c: '#166534', outline: true },
      { x: 42, y: 28, r: 22, c: '#16a34a', outline: true },
      { x: 35, y: 22, r: 14, c: '#4ade80', outline: false },
      { x: 49, y: 26, r: 9, c: '#86efac', outline: false },
    ]
    clusters.forEach((cl) => {
      ctx.fillStyle = cl.c
      ctx.beginPath()
      ctx.arc(cl.x, cl.y, cl.r, 0, Math.PI * 2)
      ctx.fill()
      if (cl.outline) {
        ctx.strokeStyle = OUTLINE
        ctx.lineWidth = 1.5
        ctx.stroke()
      }
    })
  })

  // Streetlight with crisp outline
  registerCanvasTexture(scene, 'prop_streetlight', 40, 96, (ctx) => {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.28)'
    ctx.beginPath()
    ctx.ellipse(20, 88, 10, 4, 0, 0, Math.PI * 2)
    ctx.fill()

    ctx.strokeStyle = OUTLINE
    ctx.lineWidth = 1.5
    ctx.fillStyle = '#334155'
    ctx.fillRect(17, 22, 6, 66)
    ctx.strokeRect(17, 22, 6, 66)
    ctx.fillStyle = '#475569'
    drawRoundedRect(ctx, 14, 80, 12, 9, 2)
    ctx.fill()
    ctx.stroke()

    ctx.fillStyle = '#0f172a'
    drawRoundedRect(ctx, 10, 12, 20, 10, 4)
    ctx.fill()
    ctx.stroke()
    ctx.fillStyle = '#fef08a'
    drawRoundedRect(ctx, 12, 18, 16, 6, 3)
    ctx.fill()
  })

  // Wooden bench with slatted wood & outline
  registerCanvasTexture(scene, 'prop_bench', 68, 40, (ctx) => {
    ctx.fillStyle = 'rgba(15,23,42,0.24)'
    drawRoundedRect(ctx, 6, 28, 56, 8, 4)
    ctx.fill()

    ctx.strokeStyle = OUTLINE
    ctx.lineWidth = 1.5
    ctx.fillStyle = '#334155'
    ctx.fillRect(12, 20, 6, 13)
    ctx.fillRect(50, 20, 6, 13)

    ctx.fillStyle = '#92400e'
    drawRoundedRect(ctx, 6, 8, 56, 10, 3)
    ctx.fill()
    ctx.stroke()
    ctx.fillStyle = '#b45309'
    drawRoundedRect(ctx, 6, 19, 56, 9, 3)
    ctx.fill()
    ctx.stroke()

    ctx.fillStyle = 'rgba(254,243,199,0.25)'
    ctx.fillRect(9, 10, 50, 2)
  })

  // Dustbin
  registerCanvasTexture(scene, 'prop_dustbin', 32, 42, (ctx) => {
    ctx.fillStyle = 'rgba(15,23,42,0.25)'
    ctx.beginPath()
    ctx.ellipse(16, 36, 11, 4, 0, 0, Math.PI * 2)
    ctx.fill()

    ctx.strokeStyle = OUTLINE
    ctx.lineWidth = 1.5
    ctx.fillStyle = '#15803d'
    drawRoundedRect(ctx, 7, 12, 18, 24, 3)
    ctx.fill()
    ctx.stroke()
    ctx.fillStyle = '#166534'
    drawRoundedRect(ctx, 5, 8, 22, 6, 3)
    ctx.fill()
    ctx.stroke()
  })

  // Detailed Parked Scooter
  registerCanvasTexture(scene, 'prop_scooter', 64, 44, (ctx) => {
    ctx.fillStyle = 'rgba(15,23,42,0.28)'
    ctx.beginPath()
    ctx.ellipse(32, 34, 24, 7, 0, 0, Math.PI * 2)
    ctx.fill()

    ctx.strokeStyle = OUTLINE
    ctx.lineWidth = 1.6

    // Wheels + rims
    ctx.fillStyle = '#0f172a'
    ctx.beginPath()
    ctx.arc(16, 30, 7, 0, Math.PI * 2)
    ctx.arc(48, 30, 7, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#94a3b8'
    ctx.beginPath()
    ctx.arc(16, 30, 3, 0, Math.PI * 2)
    ctx.arc(48, 30, 3, 0, Math.PI * 2)
    ctx.fill()

    // Body + seat + front shield
    ctx.fillStyle = '#0284c7'
    drawRoundedRect(ctx, 12, 18, 38, 12, 6)
    ctx.fill()
    ctx.stroke()

    ctx.fillStyle = '#1e293b'
    drawRoundedRect(ctx, 14, 15, 18, 6, 3)
    ctx.fill()
    ctx.stroke()

    ctx.fillStyle = '#38bdf8'
    drawRoundedRect(ctx, 41, 10, 9, 18, 4)
    ctx.fill()
    ctx.stroke()

    // Headlight
    ctx.fillStyle = '#fef08a'
    ctx.beginPath()
    ctx.arc(49, 15, 2.5, 0, Math.PI * 2)
    ctx.fill()
  })

  // Detailed Yellow & Green Auto-rickshaw
  registerCanvasTexture(scene, 'prop_autorickshaw', 88, 58, (ctx) => {
    ctx.fillStyle = 'rgba(15,23,42,0.30)'
    ctx.beginPath()
    ctx.ellipse(44, 48, 36, 9, 0, 0, Math.PI * 2)
    ctx.fill()

    ctx.strokeStyle = OUTLINE
    ctx.lineWidth = 1.8

    ctx.fillStyle = '#0f172a'
    ctx.beginPath()
    ctx.arc(20, 44, 8, 0, Math.PI * 2)
    ctx.arc(68, 44, 8, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#cbd5e1'
    ctx.beginPath()
    ctx.arc(20, 44, 3, 0, Math.PI * 2)
    ctx.arc(68, 44, 3, 0, Math.PI * 2)
    ctx.fill()

    ctx.fillStyle = '#16a34a'
    drawRoundedRect(ctx, 10, 22, 66, 22, 6)
    ctx.fill()
    ctx.stroke()

    ctx.fillStyle = '#facc15'
    drawRoundedRect(ctx, 12, 6, 56, 20, { tl: 10, tr: 12, bl: 2, br: 2 })
    ctx.fill()
    ctx.stroke()

    ctx.fillStyle = '#bae6fd'
    drawRoundedRect(ctx, 56, 12, 16, 14, 3)
    ctx.fill()
    ctx.stroke()

    // Headlight
    ctx.fillStyle = '#fef08a'
    ctx.beginPath()
    ctx.arc(74, 32, 3, 0, Math.PI * 2)
    ctx.fill()
  })

  // Potted plant (Zone 1)
  registerCanvasTexture(scene, 'prop_potted_plant', 32, 40, (ctx) => {
    ctx.fillStyle = 'rgba(15,23,42,0.24)'
    ctx.beginPath()
    ctx.ellipse(16, 35, 10, 4, 0, 0, Math.PI * 2)
    ctx.fill()

    ctx.strokeStyle = OUTLINE
    ctx.lineWidth = 1.4
    ctx.fillStyle = '#c2410c'
    drawRoundedRect(ctx, 9, 22, 14, 13, 3)
    ctx.fill()
    ctx.stroke()

    ctx.fillStyle = '#16a34a'
    ctx.beginPath()
    ctx.arc(16, 16, 9, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()
    ctx.fillStyle = '#4ade80'
    ctx.beginPath()
    ctx.arc(14, 14, 4.5, 0, Math.PI * 2)
    ctx.fill()
  })

  // Hanging festive buntings (Zone 2)
  registerCanvasTexture(scene, 'prop_bunting', 220, 42, (ctx, w) => {
    ctx.strokeStyle = '#78350f'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(0, 6)
    ctx.quadraticCurveTo(w / 2, 18, w, 6)
    ctx.stroke()

    const colors = ['#ef4444', '#facc15', '#22c55e', '#38bdf8', '#ec4899', '#f97316']
    const count = 11
    for (let i = 0; i < count; i += 1) {
      const t = (i + 0.5) / count
      const fx = t * w
      const fy = 6 + 4 * t * (1 - t) * 12
      ctx.fillStyle = colors[i % colors.length]
      ctx.beginPath()
      ctx.moveTo(fx - 7, fy)
      ctx.lineTo(fx + 7, fy)
      ctx.lineTo(fx, fy + 16)
      ctx.closePath()
      ctx.fill()
      ctx.strokeStyle = OUTLINE
      ctx.lineWidth = 1
      ctx.stroke()
    }
  })

  // Radial glow halos (used with Phaser.BlendModes.ADD)
  const makeHalo = (key, size, inner, outer) => {
    registerCanvasTexture(scene, key, size, size, (ctx) => {
      const r = size / 2
      const grad = ctx.createRadialGradient(r, r, 4, r, r, r)
      grad.addColorStop(0, inner)
      grad.addColorStop(1, outer)
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, size, size)
    })
  }

  makeHalo('prop_halo_warm', 148, 'rgba(253, 224, 71, 0.55)', 'rgba(253, 224, 71, 0)')
  makeHalo('prop_halo_cyan', 176, 'rgba(34, 211, 238, 0.50)', 'rgba(34, 211, 238, 0)')

  // Footstep dust-puff particle texture
  registerCanvasTexture(scene, 'dust_puff', 16, 16, (ctx) => {
    const grad = ctx.createRadialGradient(8, 8, 1, 8, 8, 7.5)
    grad.addColorStop(0, 'rgba(241, 245, 249, 0.85)')
    grad.addColorStop(1, 'rgba(241, 245, 249, 0)')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, 16, 16)
  })

  // Round 3 cool twilight vignette overlay (800x600 viewport)
  registerCanvasTexture(scene, 'vignette_twilight', 800, 600, (ctx, w, h) => {
    const grad = ctx.createRadialGradient(w / 2, h / 2, 160, w / 2, h / 2, 480)
    grad.addColorStop(0, 'rgba(15, 23, 42, 0)')
    grad.addColorStop(1, 'rgba(15, 23, 42, 0.44)')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, w, h)
  })
}

/**
 * Generates all procedural spritesheets, ground tiles, 2.5D buildings, props, and lighting halos.
 */
export function generateCityAssets(scene) {
  generatePlayerSpritesheet(scene)
  generateEnvironmentTiles(scene)
  generateBuildings(scene)
  generatePropsAndHalos(scene)
}

export default generateCityAssets
