import {
  BuildingSpec,
  TileType,
  TrafficVehicle,
  Pedestrian,
  ThreatLevel,
} from './types';
import { ChunkManager, TILE_W, TILE_H } from './ChunkManager';

interface IsoBoxColors {
  left: string;
  right: string;
  top: string;
  stroke?: string;
}

export class CityRenderer {
  /** Draw an isometric 3D box anchored at its front-bottom vertex (cx, groundY). */
  public static drawIsoBox(
    ctx: CanvasRenderingContext2D,
    cx: number,
    groundY: number,
    wLeft: number,
    wRight: number,
    height: number,
    colors: IsoBoxColors
  ) {
    const lx = cx - wLeft;
    const ly = groundY - wLeft * 0.5;
    const rx = cx + wRight;
    const ry = groundY - wRight * 0.5;
    const bx = cx + wRight - wLeft;
    const by = groundY - (wLeft + wRight) * 0.5;

    // Left face
    ctx.beginPath();
    ctx.moveTo(cx, groundY);
    ctx.lineTo(lx, ly);
    ctx.lineTo(lx, ly - height);
    ctx.lineTo(cx, groundY - height);
    ctx.closePath();
    ctx.fillStyle = colors.left;
    ctx.fill();
    if (colors.stroke) {
      ctx.strokeStyle = colors.stroke;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Right face
    ctx.beginPath();
    ctx.moveTo(cx, groundY);
    ctx.lineTo(rx, ry);
    ctx.lineTo(rx, ry - height);
    ctx.lineTo(cx, groundY - height);
    ctx.closePath();
    ctx.fillStyle = colors.right;
    ctx.fill();
    if (colors.stroke) {
      ctx.strokeStyle = colors.stroke;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Top face
    ctx.beginPath();
    ctx.moveTo(cx, groundY - height);
    ctx.lineTo(rx, ry - height);
    ctx.lineTo(bx, by - height);
    ctx.lineTo(lx, ly - height);
    ctx.closePath();
    ctx.fillStyle = colors.top;
    ctx.fill();
    if (colors.stroke) {
      ctx.strokeStyle = colors.stroke;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  /** Draw an isometric cylinder/column */
  public static drawIsoColumn(
    ctx: CanvasRenderingContext2D,
    cx: number,
    groundY: number,
    radius: number,
    height: number,
    fillLight: string,
    fillDark: string
  ) {
    ctx.beginPath();
    ctx.moveTo(cx - radius, groundY);
    ctx.lineTo(cx - radius, groundY - height);
    ctx.lineTo(cx + radius, groundY - height);
    ctx.lineTo(cx + radius, groundY);
    ctx.closePath();
    const grad = ctx.createLinearGradient(cx - radius, 0, cx + radius, 0);
    grad.addColorStop(0, fillDark);
    grad.addColorStop(0.5, fillLight);
    grad.addColorStop(1, fillDark);
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(cx, groundY - height, radius, radius * 0.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = fillLight;
    ctx.fill();
    ctx.strokeStyle = '#002452';
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }

  /** Draw Low-Poly Tree */
  public static drawTree(ctx: CanvasRenderingContext2D, cx: number, cy: number, isBlossom = false, time = 0) {
    const sway = Math.sin(time * 3 + cx) * 1.5;
    // Trunk
    ctx.fillStyle = '#78350F';
    ctx.fillRect(cx - 2.5, cy - 14, 5, 14);
    // Canopy
    ctx.beginPath();
    ctx.arc(cx + sway, cy - 20, 14, 0, Math.PI * 2);
    ctx.fillStyle = isBlossom ? '#F472B6' : '#22C55E';
    ctx.fill();
    ctx.strokeStyle = '#002452';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    if (isBlossom) {
      ctx.fillStyle = '#FCE7F3';
      ctx.beginPath();
      ctx.arc(cx + sway - 4, cy - 22, 4, 0, Math.PI * 2);
      ctx.arc(cx + sway + 4, cy - 18, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  /** Draw animated water fountain */
  public static drawFountain(ctx: CanvasRenderingContext2D, cx: number, cy: number, time: number) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, 18, 9, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#E2E8F0';
    ctx.fill();
    ctx.strokeStyle = '#002452';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(cx, cy, 14, 7, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#38BDF8';
    ctx.fill();

    const sprayH = 14 + Math.sin(time * 8) * 3;
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx, cy - sprayH);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx, cy - sprayH);
    ctx.lineTo(cx - 6, cy - sprayH + 6);
    ctx.moveTo(cx, cy - sprayH);
    ctx.lineTo(cx + 6, cy - sprayH + 6);
    ctx.stroke();
  }

  /** Draw marble lion statue */
  public static drawLionStatue(ctx: CanvasRenderingContext2D, cx: number, cy: number) {
    CityRenderer.drawIsoBox(ctx, cx, cy, 14, 14, 12, {
      left: '#94A3B8',
      right: '#CBD5E1',
      top: '#F1F5F9',
      stroke: '#002452',
    });
    CityRenderer.drawIsoBox(ctx, cx, cy - 12, 10, 10, 14, {
      left: '#CBD5E1',
      right: '#E2E8F0',
      top: '#FFFFFF',
      stroke: '#002452',
    });
    ctx.beginPath();
    ctx.arc(cx + 4, cy - 30, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#002452';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  /** Draw Pocket City Fairytale Castle with blue turrets */
  public static drawFairytaleCastle(ctx: CanvasRenderingContext2D, cx: number, cy: number) {
    CityRenderer.drawIsoBox(ctx, cx, cy, 34, 34, 32, {
      left: '#CBD5E1',
      right: '#E2E8F0',
      top: '#F8FAFC',
      stroke: '#002452',
    });

    // Entrance Archway
    ctx.fillStyle = '#002452';
    ctx.beginPath();
    ctx.arc(cx, cy - 8, 8, Math.PI, 0);
    ctx.rect(cx - 8, cy - 8, 16, 8);
    ctx.fill();

    const turretOffsets = [
      { x: cx - 28, y: cy - 14 },
      { x: cx + 28, y: cy - 14 },
      { x: cx, y: cy - 30 },
      { x: cx, y: cy + 2 },
    ];

    turretOffsets.forEach((pos) => {
      CityRenderer.drawIsoColumn(ctx, pos.x, pos.y, 6.5, 44, '#FFFFFF', '#94A3B8');
      ctx.beginPath();
      ctx.moveTo(pos.x - 8.5, pos.y - 44);
      ctx.lineTo(pos.x + 8.5, pos.y - 44);
      ctx.lineTo(pos.x, pos.y - 62);
      ctx.closePath();
      ctx.fillStyle = '#2563EB';
      ctx.fill();
      ctx.strokeStyle = '#002452';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    });

    // Central Grand Keep Tower
    CityRenderer.drawIsoBox(ctx, cx, cy - 16, 18, 18, 54, {
      left: '#94A3B8',
      right: '#CBD5E1',
      top: '#E2E8F0',
      stroke: '#002452',
    });
    ctx.beginPath();
    ctx.moveTo(cx - 18, cy - 70);
    ctx.lineTo(cx + 18, cy - 70);
    ctx.lineTo(cx, cy - 92);
    ctx.closePath();
    ctx.fillStyle = '#1D4ED8';
    ctx.fill();
    ctx.strokeStyle = '#002452';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  /** Draw Japanese Pagoda with tiered roofs */
  public static drawPagodaTemple(ctx: CanvasRenderingContext2D, cx: number, cy: number) {
    const tiers = 3;
    for (let i = 0; i < tiers; i++) {
      const w = 24 - i * 5;
      const h = 14;
      const yOff = cy - i * 18;
      CityRenderer.drawIsoBox(ctx, cx, yOff, w, w, h, {
        left: '#991B1B',
        right: '#DC2626',
        top: '#EF4444',
        stroke: '#002452',
      });
      ctx.beginPath();
      ctx.moveTo(cx - (w + 8), yOff - h);
      ctx.lineTo(cx + (w + 8), yOff - h);
      ctx.lineTo(cx, yOff - h - 10);
      ctx.closePath();
      ctx.fillStyle = '#1E3A8A';
      ctx.fill();
      ctx.strokeStyle = '#002452';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
  }

  /** Draw Neoclassical Bank with Columns */
  public static drawApexBank(ctx: CanvasRenderingContext2D, cx: number, cy: number) {
    CityRenderer.drawIsoBox(ctx, cx, cy, 28, 28, 8, {
      left: '#CBD5E1',
      right: '#E2E8F0',
      top: '#F8FAFC',
      stroke: '#002452',
    });
    CityRenderer.drawIsoBox(ctx, cx, cy - 8, 22, 22, 38, {
      left: '#E2E8F0',
      right: '#F1F5F9',
      top: '#FFFFFF',
      stroke: '#002452',
    });
    for (let c = -2; c <= 2; c++) {
      if (c === 0) continue;
      CityRenderer.drawIsoColumn(ctx, cx + c * 5.5, cy - 8, 2.5, 34, '#FFFFFF', '#CBD5E1');
    }
    ctx.beginPath();
    ctx.moveTo(cx - 24, cy - 46);
    ctx.lineTo(cx + 24, cy - 46);
    ctx.lineTo(cx, cy - 64);
    ctx.closePath();
    ctx.fillStyle = '#F59E0B';
    ctx.fill();
    ctx.strokeStyle = '#002452';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.font = 'bold 16px sans-serif';
    ctx.fillStyle = '#002452';
    ctx.textAlign = 'center';
    ctx.fillText('$', cx, cy - 48);
  }

  /** Draw Cyber Observation Spire HQ */
  public static drawCyberObservationHQ(ctx: CanvasRenderingContext2D, cx: number, cy: number, time: number) {
    CityRenderer.drawIsoBox(ctx, cx, cy, 24, 24, 62, {
      left: '#1E40AF',
      right: '#3B82F6',
      top: '#60A5FA',
      stroke: '#002452',
    });
    CityRenderer.drawIsoColumn(ctx, cx, cy - 62, 19, 15, '#93C5FD', '#1D4ED8');

    ctx.strokeStyle = '#002452';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 77);
    ctx.lineTo(cx, cy - 108);
    ctx.stroke();

    const pulseR = 5 + Math.sin(time * 6) * 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy - 108, pulseR, 0, Math.PI * 2);
    ctx.fillStyle = '#22C55E';
    ctx.shadowColor = '#4ADE80';
    ctx.shadowBlur = 15;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = '#002452';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  /** Draw Marketplace Stalls */
  public static drawBazaarMarketplace(ctx: CanvasRenderingContext2D, cx: number, cy: number) {
    const stallData = [
      { ox: -12, oy: 0, awning: '#F97316' },
      { ox: 12, oy: 0, awning: '#3B82F6' },
      { ox: 0, oy: -14, awning: '#EF4444' },
    ];
    stallData.forEach((s) => {
      CityRenderer.drawIsoBox(ctx, cx + s.ox, cy + s.oy, 10, 10, 12, {
        left: '#D97706',
        right: '#F59E0B',
        top: '#FDE68A',
        stroke: '#002452',
      });
      ctx.beginPath();
      ctx.moveTo(cx + s.ox - 12, cy + s.oy - 12);
      ctx.lineTo(cx + s.ox + 12, cy + s.oy - 12);
      ctx.lineTo(cx + s.ox, cy + s.oy - 22);
      ctx.closePath();
      ctx.fillStyle = s.awning;
      ctx.fill();
      ctx.strokeStyle = '#002452';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    });
  }

  /** Draw Residential Cottages */
  public static drawTownhouses(ctx: CanvasRenderingContext2D, cx: number, cy: number) {
    CityRenderer.drawIsoBox(ctx, cx - 12, cy, 12, 12, 16, {
      left: '#F1F5F9',
      right: '#FFFFFF',
      top: '#E2E8F0',
      stroke: '#002452',
    });
    ctx.beginPath();
    ctx.moveTo(cx - 24, cy - 16);
    ctx.lineTo(cx, cy - 16);
    ctx.lineTo(cx - 12, cy - 28);
    ctx.closePath();
    ctx.fillStyle = '#2563EB';
    ctx.fill();
    ctx.stroke();

    CityRenderer.drawIsoBox(ctx, cx + 12, cy, 12, 12, 16, {
      left: '#FEF3C7',
      right: '#FFFBEB',
      top: '#FDE68A',
      stroke: '#002452',
    });
    ctx.beginPath();
    ctx.moveTo(cx, cy - 16);
    ctx.lineTo(cx + 24, cy - 16);
    ctx.lineTo(cx + 12, cy - 28);
    ctx.closePath();
    ctx.fillStyle = '#EA580C';
    ctx.fill();
    ctx.stroke();
  }

  /** Draw Corporate Tower */
  public static drawCorporateTower(ctx: CanvasRenderingContext2D, cx: number, cy: number, height = 48) {
    CityRenderer.drawIsoBox(ctx, cx, cy, 20, 20, height, {
      left: '#0369A1',
      right: '#0284C7',
      top: '#38BDF8',
      stroke: '#002452',
    });
    // Windows grid
    ctx.fillStyle = '#BAE6FD';
    for (let r = 0; r < Math.floor(height / 12); r++) {
      for (let c = 0; c < 2; c++) {
        const wx = cx - 14 + c * 8;
        const wy = cy - 10 - r * 10;
        ctx.fillRect(wx, wy, 5, 6);
      }
    }
  }

  /** Draw Streetlight with warm cone */
  public static drawStreetLight(ctx: CanvasRenderingContext2D, cx: number, cy: number) {
    ctx.fillStyle = '#334155';
    ctx.fillRect(cx - 1, cy - 16, 2, 16);
    ctx.beginPath();
    ctx.arc(cx, cy - 16, 3, 0, Math.PI * 2);
    ctx.fillStyle = '#FDE047';
    ctx.shadowColor = '#FACC15';
    ctx.shadowBlur = 8;
    ctx.fill();
    ctx.shadowBlur = 0;
  }

  /** Draw mini car */
  public static drawMiniCar(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    color: string,
    axis: 'x' | 'y'
  ) {
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(x, y + 2, 9, 4.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.fill();

    ctx.fillStyle = color;
    ctx.strokeStyle = '#002452';
    ctx.lineWidth = 1;
    ctx.fillRect(x - 7, y - 5, 14, 6);
    ctx.strokeRect(x - 7, y - 5, 14, 6);

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(x - 3.5, y - 8, 7, 3.5);
    ctx.strokeRect(x - 3.5, y - 8, 7, 3.5);
    ctx.restore();
  }

  /** Draw tiny pedestrian */
  public static drawPedestrian(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    color: string,
    legPhase: number
  ) {
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(x, y + 1, 3.5, 1.8, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.fill();

    // Body
    ctx.fillStyle = color;
    ctx.fillRect(x - 2, y - 8, 4, 6);
    // Head
    ctx.beginPath();
    ctx.arc(x, y - 10.5, 2.5, 0, Math.PI * 2);
    ctx.fillStyle = '#FDBA74';
    ctx.fill();
    ctx.restore();
  }

  /** Draw Player Mayor Detective Avatar */
  public static drawPlayerMayorAvatar(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    time: number,
    isPaused: boolean
  ) {
    const legSwing = isPaused ? 0 : Math.sin(time * 14) * 6;

    ctx.save();
    // Drop Shadow
    ctx.beginPath();
    ctx.ellipse(x, y + 4, 12, 6, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 36, 82, 0.35)';
    ctx.fill();

    // Yellow Cape waving behind
    ctx.beginPath();
    ctx.moveTo(x - 4, y - 22);
    ctx.lineTo(x - 16 + (isPaused ? 0 : Math.sin(time * 8) * 3), y - 12);
    ctx.lineTo(x - 12, y - 2);
    ctx.lineTo(x - 4, y - 10);
    ctx.closePath();
    ctx.fillStyle = '#FFDB45';
    ctx.fill();
    ctx.strokeStyle = '#002452';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Body (Navy jacket)
    ctx.fillStyle = '#002452';
    ctx.fillRect(x - 7, y - 22, 14, 16);
    ctx.strokeStyle = '#001833';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x - 7, y - 22, 14, 16);

    // Legs
    ctx.fillStyle = '#334155';
    ctx.fillRect(x - 6, y - 6, 5, 10 + legSwing);
    ctx.fillRect(x + 1, y - 6, 5, 10 - legSwing);

    // Head
    ctx.beginPath();
    ctx.arc(x, y - 30, 10, 0, Math.PI * 2);
    ctx.fillStyle = '#FDBA74';
    ctx.fill();
    ctx.strokeStyle = '#002452';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Eyes
    ctx.fillStyle = '#002452';
    ctx.beginPath();
    ctx.arc(x + 2, y - 31, 1.8, 0, Math.PI * 2);
    ctx.arc(x + 6, y - 31, 1.8, 0, Math.PI * 2);
    ctx.fill();

    // Detective Fedora Hat
    ctx.fillStyle = '#002452';
    ctx.fillRect(x - 14, y - 38, 28, 4);
    ctx.fillRect(x - 9, y - 48, 18, 11);
    ctx.strokeStyle = '#FFDB45';
    ctx.lineWidth = 2;
    ctx.strokeRect(x - 9, y - 39, 18, 2.5);

    // Speech bubble when investigating
    if (isPaused) {
      const bubbleY = y - 62 + Math.sin(time * 6) * 3;
      ctx.beginPath();
      ctx.arc(x + 12, bubbleY, 12, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = '#002452';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.font = 'bold 15px sans-serif';
      ctx.fillStyle = '#E8572A';
      ctx.textAlign = 'center';
      ctx.fillText('!', x + 12, bubbleY + 5);
    }
    ctx.restore();
  }

  /** Draw building selection highlight & threat beacon */
  public static drawBuildingHighlight(
    ctx: CanvasRenderingContext2D,
    building: BuildingSpec,
    isSelected: boolean,
    isHovered: boolean,
    time: number
  ) {
    const pos = ChunkManager.toIso(
      building.gridPos.gx + building.size.w / 2,
      building.gridPos.gy + building.size.h / 2
    );

    ctx.save();
    ctx.translate(pos.x, pos.y);

    // Ground Selection Ring
    if (isSelected || isHovered) {
      ctx.beginPath();
      ctx.ellipse(0, 10, building.size.w * 22, building.size.h * 12, 0, 0, Math.PI * 2);
      ctx.fillStyle = isSelected
        ? 'rgba(255, 219, 69, 0.45)'
        : 'rgba(56, 189, 248, 0.35)';
      ctx.fill();
      ctx.strokeStyle = isSelected ? '#FFDB45' : '#002452';
      ctx.lineWidth = 3;
      ctx.stroke();
    }

    // Floating Threat Beacon for mission buildings
    if (building.hasMission) {
      const pulse = Math.sin(time * 4 + building.gridPos.gx) * 6;
      const beaconY = -building.height - 35 + pulse;

      // Diamond
      ctx.beginPath();
      ctx.moveTo(0, beaconY - 10);
      ctx.lineTo(10, beaconY);
      ctx.lineTo(0, beaconY + 10);
      ctx.lineTo(-10, beaconY);
      ctx.closePath();

      const color =
        building.threatLevel === 'BOSS'
          ? '#8B5CF6'
          : building.threatLevel === 'ADVANCED'
          ? '#EF4444'
          : building.threatLevel === 'INTERMEDIATE'
          ? '#F59E0B'
          : '#38BDF8';

      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 12;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Threat Level Pill
      ctx.font = '900 10px Inter, sans-serif';
      const lvlText = building.threatLevel;
      const textW = ctx.measureText(lvlText).width;
      ctx.fillStyle = '#002452';
      ctx.beginPath();
      ctx.roundRect(-textW / 2 - 7, beaconY - 26, textW + 14, 16, 5);
      ctx.fill();
      ctx.strokeStyle = '#FFDB45';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#FFDB45';
      ctx.textAlign = 'center';
      ctx.fillText(lvlText, 0, beaconY - 14);
    }

    ctx.restore();
  }
}
