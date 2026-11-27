import React, { useRef, useEffect, useState, useCallback, useMemo } from 'react';
import { District, Scenario } from '../types';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Compass,
  Sparkles,
  ShieldAlert,
  ChevronRight,
  X,
  Play,
  Crosshair,
} from 'lucide-react';

interface Props {
  districts: District[];
  scenarios?: Scenario[];
  activeDistrict: District | null;
  onSelectDistrict: (district: District) => void;
  onLaunchScenario?: (scen: Scenario) => void;
  recommendedCategory?: string;
}

interface BuildingPOI {
  id: string;
  name: string;
  districtId: string;
  category: string;
  worldX: number;
  worldY: number;
  radius: number;
  type:
    | 'CASTLE'
    | 'TEMPLE_BANK'
    | 'OBSERVATORY_TECH'
    | 'MARKET_STORES'
    | 'HARBOR_BOAT'
    | 'WINDMILL_FARM'
    | 'SPACE_NEEDLE'
    | 'AMPHITHEATER'
    | 'WATERFALL_RUINS'
    | 'GREENHOUSE';
  threatLevel: 'ROOKIE' | 'INTERMEDIATE' | 'ADVANCED' | 'BOSS';
  incidentTitle: string;
  incidentType: string;
  hasIncident: boolean;
}

export const PixarInfiniteCityCanvas: React.FC<Props> = ({
  districts,
  scenarios = [],
  activeDistrict,
  onSelectDistrict,
  onLaunchScenario,
  recommendedCategory,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Camera State: World coordinates (0, 0 is Kingdom Center Castle)
  const cameraRef = useRef<{ x: number; y: number; zoom: number }>({
    x: 0,
    y: 0,
    zoom: 0.82,
  });

  const [zoomDisplay, setZoomDisplay] = useState(82);
  const [selectedPOI, setSelectedPOI] = useState<BuildingPOI | null>(null);
  const [hoveredPOI, setHoveredPOI] = useState<BuildingPOI | null>(null);
  const [coordDisplay, setCoordDisplay] = useState({ x: 0, y: 0 });

  // Drag interaction
  const isDragging = useRef(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const hasMoved = useRef(false);

  // Character walking animation along paths
  const charProgress = useRef(0);
  const windmillAngle = useRef(0);
  const fountainPulse = useRef(0);
  const waterfallOffset = useRef(0);

  // Core Landmark POIs matching the Pixar Theme Park reference
  const corePOIs = useMemo<BuildingPOI[]>(() => {
    return [
      {
        id: 'poi-castle-center',
        name: "Grand Cyber Citadel",
        districtId: 'dist-public-info',
        category: 'CIVIC_CYBER',
        worldX: 0,
        worldY: 0,
        radius: 80,
        type: 'CASTLE',
        threatLevel: 'BOSS',
        incidentTitle: "The 'Digital Arrest' Fake Police Interrogation",
        incidentType: 'DIGITAL_ARREST',
        hasIncident: true,
      },
      {
        id: 'poi-temple-bank',
        name: "First Federal Bank of Scam City",
        districtId: 'dist-banking',
        category: 'BANKING',
        worldX: 0,
        worldY: -320,
        radius: 70,
        type: 'TEMPLE_BANK',
        threatLevel: 'ROOKIE',
        incidentTitle: 'Urgent Bank KYC Account Freeze Alert',
        incidentType: 'SMS',
        hasIncident: true,
      },
      {
        id: 'poi-tech-observatory',
        name: "Cyber Intelligence Observatory",
        districtId: 'dist-employment',
        category: 'EMPLOYMENT',
        worldX: -360,
        worldY: -300,
        radius: 65,
        type: 'OBSERVATORY_TECH',
        threatLevel: 'INTERMEDIATE',
        incidentTitle: 'Voice Call OTP Audio Intercept',
        incidentType: 'PHONE_CALL',
        hasIncident: true,
      },
      {
        id: 'poi-shopping-bazaar',
        name: "Grand Promenade Marketplace",
        districtId: 'dist-shopping',
        category: 'SHOPPING',
        worldX: -370,
        worldY: -70,
        radius: 75,
        type: 'MARKET_STORES',
        threatLevel: 'INTERMEDIATE',
        incidentTitle: 'Reverse QR Code Marketplace Trap',
        incidentType: 'QR_CODE',
        hasIncident: true,
      },
      {
        id: 'poi-waterfront-harbor',
        name: "Swan Lagoon Pier & Customs",
        districtId: 'dist-shopping',
        category: 'SHOPPING',
        worldX: -340,
        worldY: 260,
        radius: 65,
        type: 'HARBOR_BOAT',
        threatLevel: 'ADVANCED',
        incidentTitle: 'Courier Narcotics Detainment Scam',
        incidentType: 'PHONE_CALL',
        hasIncident: true,
      },
      {
        id: 'poi-greenhouse-conservatory',
        name: "Botanical Conservatory Gardens",
        districtId: 'dist-residential',
        category: 'RESIDENTIAL',
        worldX: -50,
        worldY: 300,
        radius: 60,
        type: 'GREENHOUSE',
        threatLevel: 'INTERMEDIATE',
        incidentTitle: 'Fake Electricity Cutoff SMS Trap',
        incidentType: 'SMS',
        hasIncident: true,
      },
      {
        id: 'poi-windmill-farm',
        name: "Heritage Windmill & Orchard",
        districtId: 'dist-residential',
        category: 'RESIDENTIAL',
        worldX: 180,
        worldY: 320,
        radius: 65,
        type: 'WINDMILL_FARM',
        threatLevel: 'ROOKIE',
        incidentTitle: 'WhatsApp KBC Prize Lottery Hoax',
        incidentType: 'SMS',
        hasIncident: true,
      },
      {
        id: 'poi-space-needle',
        name: "Apex Cyber Observation Tower",
        districtId: 'dist-employment',
        category: 'EMPLOYMENT',
        worldX: 430,
        worldY: 230,
        radius: 70,
        type: 'SPACE_NEEDLE',
        threatLevel: 'ADVANCED',
        incidentTitle: 'Telegram Task & YouTube Escrow Trap',
        incidentType: 'JOB_ESCROW',
        hasIncident: true,
      },
      {
        id: 'poi-amphitheater-pegasus',
        name: "Pegasus Colosseum & Forum",
        districtId: 'dist-public-info',
        category: 'CIVIC_CYBER',
        worldX: 410,
        worldY: -40,
        radius: 75,
        type: 'AMPHITHEATER',
        threatLevel: 'ADVANCED',
        incidentTitle: 'AI Voice Clone Relative Emergency',
        incidentType: 'PHONE_CALL',
        hasIncident: true,
      },
      {
        id: 'poi-waterfall-ruins',
        name: "Highland Cascade & Colonnade",
        districtId: 'dist-public-info',
        category: 'CIVIC_CYBER',
        worldX: 320,
        worldY: -280,
        radius: 70,
        type: 'WATERFALL_RUINS',
        threatLevel: 'INTERMEDIATE',
        incidentTitle: 'WhatsApp VIP Crypto Insider Syndicate',
        incidentType: 'SMS',
        hasIncident: true,
      },
    ];
  }, []);

  // Procedural infinite chunk generation helper
  const getChunkPOIs = useCallback(
    (cx: number, cy: number): BuildingPOI[] => {
      if (cx === 0 && cy === 0) return corePOIs;

      // Seeded deterministic layout for infinite outer chunks
      const chunkSeed = Math.sin(cx * 9301 + cy * 49297) * 233280;
      const rnd = (chunkSeed - Math.floor(chunkSeed));

      const offsetX = cx * 1000;
      const offsetY = cy * 1000;

      const types: BuildingPOI['type'][] = [
        'TEMPLE_BANK',
        'MARKET_STORES',
        'WINDMILL_FARM',
        'SPACE_NEEDLE',
        'OBSERVATORY_TECH',
        'GREENHOUSE',
      ];

      const pois: BuildingPOI[] = [];
      const subCount = 3;

      for (let i = 0; i < subCount; i++) {
        const subRnd = ((rnd * (i + 1) * 7.13) % 1);
        const type = types[Math.floor(subRnd * types.length)];
        const px = offsetX - 300 + subRnd * 600;
        const py = offsetY - 300 + ((subRnd * 13.7) % 1) * 600;

        pois.push({
          id: `poi-chunk-${cx}-${cy}-${i}`,
          name: `${type.replace(/_/g, ' ')} Annex ${Math.abs(cx + cy) * 10 + i}`,
          districtId: 'dist-banking',
          category: 'BANKING',
          worldX: px,
          worldY: py,
          radius: 55,
          type,
          threatLevel: i % 2 === 0 ? 'INTERMEDIATE' : 'ADVANCED',
          incidentTitle: `Peripheral Threat Sector [${cx}, ${cy}]`,
          incidentType: 'SMS',
          hasIncident: true,
        });
      }

      return pois;
    },
    [corePOIs]
  );

  // Collect all visible POIs based on camera viewport
  const getVisiblePOIs = useCallback(() => {
    const cam = cameraRef.current;
    const minCx = Math.floor((cam.x - 1200 / cam.zoom) / 1000);
    const maxCx = Math.ceil((cam.x + 1200 / cam.zoom) / 1000);
    const minCy = Math.floor((cam.y - 800 / cam.zoom) / 1000);
    const maxCy = Math.ceil((cam.y + 800 / cam.zoom) / 1000);

    const list: BuildingPOI[] = [];
    for (let cx = minCx; cx <= maxCx; cx++) {
      for (let cy = minCy; cy <= maxCy; cy++) {
        list.push(...getChunkPOIs(cx, cy));
      }
    }
    return list;
  }, [getChunkPOIs]);

  // Main 60FPS Pixar Canvas Rendering Engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const handleResize = () => {
      const container = containerRef.current;
      if (!container) return;
      canvas.width = container.clientWidth * window.devicePixelRatio;
      canvas.height = container.clientHeight * window.devicePixelRatio;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      const dpr = window.devicePixelRatio || 1;
      const cam = cameraRef.current;

      windmillAngle.current += 0.02;
      fountainPulse.current += 0.04;
      waterfallOffset.current = (waterfallOffset.current + 1.2) % 30;
      charProgress.current = (charProgress.current + 0.003) % 1;

      ctx.save();
      ctx.clearRect(0, 0, w, h);

      // World Camera Transformation
      ctx.translate(w / 2, h / 2);
      ctx.scale(cam.zoom * dpr, cam.zoom * dpr);
      ctx.translate(-cam.x, -cam.y);

      // 1. BASE TERRAIN (Lush Emerald Green Rolling Grass)
      const visibleRange = 2500 / cam.zoom;
      const startX = Math.floor((cam.x - visibleRange) / 200) * 200;
      const endX = Math.ceil((cam.x + visibleRange) / 200) * 200;
      const startY = Math.floor((cam.y - visibleRange) / 200) * 200;
      const endY = Math.ceil((cam.y + visibleRange) / 200) * 200;

      // Primary Grass Field
      ctx.fillStyle = '#68C038';
      ctx.fillRect(startX, startY, endX - startX, endY - startY);

      // Soft Lawn Bevel Checker Grid (Subtle Pixar stylized hill shading)
      for (let x = startX; x < endX; x += 180) {
        for (let y = startY; y < endY; y += 180) {
          if (((x + y) / 180) % 2 === 0) {
            ctx.fillStyle = '#73C940';
            ctx.beginPath();
            ctx.roundRect(x + 6, y + 6, 168, 168, 18);
            ctx.fill();
          }
        }
      }

      // 2. WATER BODIES (Central Moat, Serpentine Lagoons & Canals)
      // Central Castle Moat
      ctx.save();
      ctx.beginPath();
      ctx.arc(0, 0, 160, 0, Math.PI * 2);
      ctx.fillStyle = '#0284C7';
      ctx.fill();
      ctx.lineWidth = 14;
      ctx.strokeStyle = '#38BDF8';
      ctx.stroke();
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#BAE6FD';
      ctx.stroke();

      // Southwest Swan Lagoon
      ctx.beginPath();
      ctx.arc(-260, 200, 140, 0, Math.PI * 2);
      ctx.arc(-160, 140, 90, 0, Math.PI * 2);
      ctx.fillStyle = '#0284C7';
      ctx.fill();
      ctx.lineWidth = 12;
      ctx.strokeStyle = '#38BDF8';
      ctx.stroke();

      // Northeast Waterfall Lagoon
      ctx.beginPath();
      ctx.arc(280, -220, 110, 0, Math.PI * 2);
      ctx.arc(200, -240, 80, 0, Math.PI * 2);
      ctx.fillStyle = '#0284C7';
      ctx.fill();
      ctx.lineWidth = 12;
      ctx.strokeStyle = '#38BDF8';
      ctx.stroke();

      // Animated Water Shimmer Waves
      const shimmer = Math.sin(fountainPulse.current) * 4;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 130 + shimmer, 0.2, 1.4);
      ctx.arc(0, 0, 140 - shimmer, 3.2, 4.5);
      ctx.stroke();
      ctx.restore();

      // 3. CURVED COBBLESTONE PATHWAY NETWORK (Winding organic roads)
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Outer Stone Curb Border
      ctx.strokeStyle = '#C4B18C';
      ctx.lineWidth = 42;
      ctx.beginPath();
      // Ring around castle moat
      ctx.arc(0, 0, 210, 0, Math.PI * 2);
      // North to Temple
      ctx.moveTo(0, -160);
      ctx.lineTo(0, -280);
      // West to Market
      ctx.moveTo(-160, 0);
      ctx.lineTo(-300, -40);
      // East to Colosseum
      ctx.moveTo(160, 0);
      ctx.lineTo(340, -20);
      // South to Greenhouse & Windmill
      ctx.moveTo(0, 160);
      ctx.lineTo(0, 260);
      // Loop to Observatory
      ctx.moveTo(-200, -120);
      ctx.quadraticCurveTo(-320, -220, -360, -270);
      // Loop to Waterfall
      ctx.moveTo(200, -120);
      ctx.quadraticCurveTo(280, -180, 310, -250);
      // Loop to Needle
      ctx.moveTo(200, 120);
      ctx.quadraticCurveTo(340, 180, 420, 210);
      // Loop to Swan Harbor
      ctx.moveTo(-200, 120);
      ctx.quadraticCurveTo(-280, 200, -320, 240);
      ctx.stroke();

      // Inner Cobblestone Sand Core
      ctx.strokeStyle = '#EAD9B8';
      ctx.lineWidth = 32;
      ctx.stroke();

      // Cobblestone Center dashed trail
      ctx.strokeStyle = '#F5E9CE';
      ctx.lineWidth = 4;
      ctx.setLineDash([12, 16]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // 4. ARCHED STONE BRIDGES (Crossing into Central Castle Island)
      const drawBridge = (bx: number, by: number, rot: number) => {
        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(rot);
        ctx.fillStyle = '#CBD5E1';
        ctx.strokeStyle = '#002452';
        ctx.lineWidth = 3;
        ctx.fillRect(-18, -45, 36, 90);
        ctx.strokeRect(-18, -45, 36, 90);
        // Stone parapet railings
        ctx.fillStyle = '#94A3B8';
        ctx.fillRect(-22, -45, 4, 90);
        ctx.fillRect(18, -45, 4, 90);
        ctx.restore();
      };
      drawBridge(0, -160, 0); // North Bridge
      drawBridge(-160, 0, Math.PI / 2); // West Bridge
      drawBridge(160, 0, Math.PI / 2); // East Bridge
      drawBridge(0, 160, 0); // South Bridge

      // 5. CENTRAL CASTLE ISLAND (Grand Fairytale Citadel)
      // Island Grass Platform
      ctx.save();
      ctx.beginPath();
      ctx.arc(0, 0, 110, 0, Math.PI * 2);
      ctx.fillStyle = '#58A82C';
      ctx.fill();
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 6;
      ctx.stroke();

      // Castle Main Keep Walls (Alabaster stone)
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#002452';
      ctx.lineWidth = 4;
      ctx.fillRect(-50, -45, 100, 80);
      ctx.strokeRect(-50, -45, 100, 80);

      // Castle Grand Archway Gate
      ctx.fillStyle = '#D97706';
      ctx.beginPath();
      ctx.arc(0, 35, 16, Math.PI, 0);
      ctx.fill();
      ctx.stroke();

      // 4 Corner Towers with Azure Blue Conical Roofs
      const towers = [
        { tx: -45, ty: -40, r: 18 },
        { tx: 45, ty: -40, r: 18 },
        { tx: -35, ty: 25, r: 16 },
        { tx: 35, ty: 25, r: 16 },
      ];
      towers.forEach(({ tx, ty, r }) => {
        // Tower cylinder
        ctx.fillStyle = '#F8FAFC';
        ctx.beginPath();
        ctx.arc(tx, ty, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Blue Conical Spires
        ctx.fillStyle = '#2563EB';
        ctx.beginPath();
        ctx.moveTo(tx - r, ty);
        ctx.lineTo(tx + r, ty);
        ctx.lineTo(tx, ty - 45);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Gold Finials
        ctx.fillStyle = '#F59E0B';
        ctx.beginPath();
        ctx.arc(tx, ty - 46, 3.5, 0, Math.PI * 2);
        ctx.fill();
      });

      // Tall Central High Keep Tower & Spire
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(0, -20, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1D4ED8';
      ctx.beginPath();
      ctx.moveTo(-24, -20);
      ctx.lineTo(24, -20);
      ctx.lineTo(0, -95);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Gold Castle Flag
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.arc(0, -96, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 6. NORTH: NEOCLASSICAL TEMPLE BANK WITH GOLDEN LIONS
      ctx.save();
      ctx.translate(0, -320);
      // Temple steps platform
      ctx.fillStyle = '#F1F5F9';
      ctx.strokeStyle = '#002452';
      ctx.lineWidth = 3;
      ctx.fillRect(-70, -35, 140, 70);
      ctx.strokeRect(-70, -35, 140, 70);
      // 6 White Marble Columns
      for (let c = -55; c <= 55; c += 22) {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(c - 4, -25, 8, 48);
        ctx.strokeRect(c - 4, -25, 8, 48);
      }
      // Triangular Pediment Roof
      ctx.fillStyle = '#B45309';
      ctx.beginPath();
      ctx.moveTo(-75, -25);
      ctx.lineTo(75, -25);
      ctx.lineTo(0, -70);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Two Golden Lions on entrance pedestals
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.arc(-80, 15, 12, 0, Math.PI * 2);
      ctx.arc(80, 15, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Temple Courtyard Circular Fountain
      ctx.save();
      ctx.translate(0, -230);
      ctx.beginPath();
      ctx.arc(0, 0, 26, 0, Math.PI * 2);
      ctx.fillStyle = '#0284C7';
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#FFFFFF';
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 10 + Math.sin(fountainPulse.current) * 2, 0, Math.PI * 2);
      ctx.fillStyle = '#BAE6FD';
      ctx.fill();
      ctx.restore();

      // 7. NORTHWEST: OBSERVATORY & SATELLITE DISH
      ctx.save();
      ctx.translate(-360, -300);
      // Observatory Dome Building
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#002452';
      ctx.lineWidth = 3;
      ctx.fillRect(-45, -30, 90, 60);
      ctx.strokeRect(-45, -30, 90, 60);
      // Dome
      ctx.beginPath();
      ctx.arc(0, -30, 36, Math.PI, 0);
      ctx.fillStyle = '#CBD5E1';
      ctx.fill();
      ctx.stroke();
      // Telescope slit
      ctx.fillStyle = '#002452';
      ctx.fillRect(-4, -64, 8, 34);
      // Satellite Dish Tower
      ctx.translate(65, 10);
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, 20);
      ctx.lineTo(0, -25);
      ctx.stroke();
      // Dish Arc
      ctx.beginPath();
      ctx.arc(0, -25, 20, 0.4 * Math.PI, 1.3 * Math.PI);
      ctx.lineWidth = 5;
      ctx.strokeStyle = '#E2E8F0';
      ctx.stroke();
      ctx.restore();

      // 8. WEST: COLORFUL MARKETPLACE SHOPS (Striped Awnings)
      ctx.save();
      ctx.translate(-370, -70);
      const shops = [
        { sx: -40, sy: -30, color: '#DC2626', awning: '#EF4444' },
        { sx: 35, sy: -30, color: '#2563EB', awning: '#3B82F6' },
        { sx: 0, sy: 35, color: '#EA580C', awning: '#F97316' },
      ];
      shops.forEach(({ sx, sy, color, awning }) => {
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#002452';
        ctx.lineWidth = 3;
        ctx.fillRect(sx - 26, sy - 20, 52, 40);
        ctx.strokeRect(sx - 26, sy - 20, 52, 40);
        // Striped Awning
        ctx.fillStyle = awning;
        ctx.fillRect(sx - 30, sy - 25, 60, 14);
        ctx.strokeRect(sx - 30, sy - 25, 60, 14);
      });
      // Market central fountain
      ctx.beginPath();
      ctx.arc(0, 0, 16, 0, Math.PI * 2);
      ctx.fillStyle = '#38BDF8';
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // 9. SOUTHWEST: WATERFRONT PIER & BLUE DOMED PAVILION
      ctx.save();
      ctx.translate(-340, 260);
      // Blue Domed Pavilion Gazebo
      ctx.beginPath();
      ctx.arc(0, -30, 26, Math.PI, 0);
      ctx.fillStyle = '#0284C7';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#002452';
      ctx.stroke();
      // White columns
      for (let p = -20; p <= 20; p += 10) {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(p - 2, -30, 4, 25);
        ctx.strokeRect(p - 2, -30, 4, 25);
      }
      // Wooden Pier Dock extending into water
      ctx.fillStyle = '#B45309';
      ctx.fillRect(-15, 0, 60, 20);
      ctx.strokeRect(-15, 0, 60, 20);
      // Swan paddle boat
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(65, 10, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // 10. SOUTH: BOTANICAL GREENHOUSE & WINDMILL
      // Greenhouse
      ctx.save();
      ctx.translate(-50, 300);
      ctx.fillStyle = '#BAE6FD';
      ctx.strokeStyle = '#002452';
      ctx.lineWidth = 3;
      ctx.fillRect(-45, -25, 90, 50);
      ctx.strokeRect(-45, -25, 90, 50);
      // Glass Roof grid lines
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      for (let g = -35; g <= 35; g += 14) {
        ctx.beginPath();
        ctx.moveTo(g, -25);
        ctx.lineTo(g, 25);
        ctx.stroke();
      }
      ctx.restore();

      // Animated Rustic Windmill & Wheat Field
      ctx.save();
      ctx.translate(180, 320);
      // Wheat field patch
      ctx.fillStyle = '#FDE047';
      ctx.fillRect(-60, 10, 45, 35);
      ctx.strokeStyle = '#CA8A04';
      ctx.strokeRect(-60, 10, 45, 35);
      // Windmill Tower (white cone)
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#002452';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-20, 25);
      ctx.lineTo(20, 25);
      ctx.lineTo(12, -30);
      ctx.lineTo(-12, -30);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Cap
      ctx.fillStyle = '#78350F';
      ctx.beginPath();
      ctx.arc(0, -32, 14, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      // 4 Animated Lattice Blades
      ctx.translate(0, -32);
      ctx.rotate(windmillAngle.current);
      ctx.strokeStyle = '#B45309';
      ctx.lineWidth = 4;
      for (let b = 0; b < 4; b++) {
        ctx.rotate(Math.PI / 2);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, 42);
        ctx.stroke();
        // Lattice sail
        ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.fillRect(-6, 12, 12, 28);
        ctx.strokeRect(-6, 12, 12, 28);
      }
      ctx.restore();

      // 11. SOUTHEAST: FUTURISTIC SPACE NEEDLE & OBSERVATION TOWER
      ctx.save();
      ctx.translate(430, 230);
      // Needle Base
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#002452';
      ctx.lineWidth = 3;
      ctx.fillRect(-22, 10, 44, 40);
      ctx.strokeRect(-22, 10, 44, 40);
      // Mast
      ctx.fillStyle = '#E2E8F0';
      ctx.fillRect(-10, -60, 20, 70);
      ctx.strokeRect(-10, -60, 20, 70);
      // Saucer Observation Deck (Blue Glass Ring)
      ctx.fillStyle = '#0284C7';
      ctx.beginPath();
      ctx.ellipse(0, -60, 42, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Upper Saucer Dome
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.ellipse(0, -68, 26, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Antenna Spire
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, -78);
      ctx.lineTo(0, -115);
      ctx.stroke();
      ctx.restore();

      // 12. EAST: CLASSICAL AMPHITHEATER & PEGASUS MONUMENT
      ctx.save();
      ctx.translate(410, -40);
      // Semicircular Amphitheater
      for (let tier = 60; tier >= 25; tier -= 12) {
        ctx.beginPath();
        ctx.arc(0, 0, tier, 0.8 * Math.PI, 1.8 * Math.PI);
        ctx.lineWidth = 10;
        ctx.strokeStyle = '#CBD5E1';
        ctx.stroke();
      }
      // Pegasus Winged Statue on pedestal
      ctx.translate(-85, 25);
      ctx.fillStyle = '#F1F5F9';
      ctx.strokeStyle = '#002452';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Statue figure
      ctx.fillStyle = '#94A3B8';
      ctx.font = '28px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🦄', 0, 9);
      ctx.restore();

      // 13. NORTHEAST: MOUNTAIN CLIFF WATERFALL & ANCIENT RUINS
      ctx.save();
      ctx.translate(320, -280);
      // Rocky Stone Cliff
      ctx.fillStyle = '#64748B';
      ctx.strokeStyle = '#002452';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, -40, 55, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Cascading Waterfall
      const wfGrad = ctx.createLinearGradient(0, -80, 0, 0);
      wfGrad.addColorStop(0, '#BAE6FD');
      wfGrad.addColorStop(0.5, '#38BDF8');
      wfGrad.addColorStop(1, '#0284C7');
      ctx.fillStyle = wfGrad;
      ctx.fillRect(-16, -60, 32, 65);
      // Falling water lines
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2.5;
      for (let l = -10; l <= 10; l += 5) {
        ctx.beginPath();
        ctx.moveTo(l, -60 + waterfallOffset.current);
        ctx.lineTo(l, -35 + waterfallOffset.current);
        ctx.stroke();
      }
      ctx.restore();

      // 14. CHERRY BLOSSOM TREES & FLUFFY GREENERY (Scattered around paths)
      const trees = [
        { tx: -90, ty: -90, blossom: true },
        { tx: 85, ty: -95, blossom: true },
        { tx: -95, ty: 85, blossom: true },
        { tx: 90, ty: 90, blossom: true },
        { tx: -190, ty: -250, blossom: false },
        { tx: 220, ty: -130, blossom: true },
        { tx: -280, ty: 80, blossom: false },
        { tx: 280, ty: 120, blossom: false },
      ];
      trees.forEach(({ tx, ty, blossom }) => {
        ctx.save();
        ctx.beginPath();
        ctx.arc(tx, ty, 20, 0, Math.PI * 2);
        ctx.fillStyle = blossom ? '#F472B6' : '#22C55E';
        ctx.fill();
        ctx.strokeStyle = '#002452';
        ctx.lineWidth = 3;
        ctx.stroke();
        // Highlight blossom center
        ctx.beginPath();
        ctx.arc(tx - 4, ty - 4, 10, 0, Math.PI * 2);
        ctx.fillStyle = blossom ? '#FBCFE8' : '#86EFAC';
        ctx.fill();
        ctx.restore();
      });

      // 15. WALKING DETECTIVE MAYOR AVATAR
      const charAngle = charProgress.current * Math.PI * 2;
      const charX = Math.cos(charAngle) * 210;
      const charY = Math.sin(charAngle) * 210;

      ctx.save();
      ctx.translate(charX, charY);
      // Drop Shadow
      ctx.beginPath();
      ctx.ellipse(0, 10, 14, 6, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.fill();
      // Yellow Cape
      ctx.fillStyle = '#FFDB45';
      ctx.strokeStyle = '#002452';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-6, -18);
      ctx.lineTo(-20, -4);
      ctx.lineTo(-6, -4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Navy Body
      ctx.fillStyle = '#002452';
      ctx.fillRect(-8, -20, 16, 20);
      ctx.strokeRect(-8, -20, 16, 20);
      // Head
      ctx.beginPath();
      ctx.arc(0, -28, 11, 0, Math.PI * 2);
      ctx.fillStyle = '#FDBA74';
      ctx.fill();
      ctx.stroke();
      // Cap
      ctx.fillStyle = '#002452';
      ctx.fillRect(-12, -37, 24, 7);
      // Detective Magnifying Glass
      ctx.strokeStyle = '#FFDB45';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(14, -20, 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(18, -15);
      ctx.lineTo(24, -9);
      ctx.stroke();
      ctx.restore();

      // 16. INCIDENT BEACONS & INTERACTION HIGHLIGHTS
      const visiblePOIs = getVisiblePOIs();
      visiblePOIs.forEach((poi) => {
        const isHovered = hoveredPOI?.id === poi.id;
        const isSelected = selectedPOI?.id === poi.id;

        ctx.save();
        ctx.translate(poi.worldX, poi.worldY);

        // Highlight ring on hover or selection
        if (isHovered || isSelected) {
          ctx.beginPath();
          ctx.arc(0, 0, poi.radius + 15, 0, Math.PI * 2);
          ctx.lineWidth = isSelected ? 6 : 4;
          ctx.strokeStyle = '#FFDB45';
          ctx.stroke();
          ctx.fillStyle = 'rgba(255, 219, 69, 0.2)';
          ctx.fill();
        }

        // Floating Incident Pin Beacon
        if (poi.hasIncident) {
          const pinBob = Math.sin(fountainPulse.current + poi.worldX) * 8;
          ctx.translate(0, -poi.radius - 20 + pinBob);

          // Glowing radar ring
          ctx.beginPath();
          ctx.arc(0, 0, 22, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(239, 68, 68, 0.25)';
          ctx.fill();

          // Comic Pin Body
          ctx.beginPath();
          ctx.arc(0, 0, 15, 0, Math.PI * 2);
          ctx.fillStyle = poi.threatLevel === 'BOSS' ? '#EF4444' : '#FFDB45';
          ctx.fill();
          ctx.lineWidth = 3.5;
          ctx.strokeStyle = '#002452';
          ctx.stroke();

          // Icon emoji inside pin
          ctx.fillStyle = '#002452';
          ctx.font = 'bold 13px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(poi.threatLevel === 'BOSS' ? '🚨' : '⚡', 0, 1);
        }

        ctx.restore();
      });

      ctx.restore();

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [getVisiblePOIs, hoveredPOI, selectedPOI]);

  // Mouse & Touch Drag Handlers (Infinite Panning)
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    isDragging.current = true;
    dragStart.current = { x: e.clientX, y: e.clientY };
    hasMoved.current = false;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (isDragging.current) {
      const dx = (e.clientX - dragStart.current.x) / cameraRef.current.zoom;
      const dy = (e.clientY - dragStart.current.y) / cameraRef.current.zoom;

      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
        hasMoved.current = true;
      }

      cameraRef.current.x -= dx;
      cameraRef.current.y -= dy;
      dragStart.current = { x: e.clientX, y: e.clientY };

      setCoordDisplay({
        x: Math.round(cameraRef.current.x),
        y: Math.round(cameraRef.current.y),
      });
      return;
    }

    // Hit-testing for Hover POI
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const mouseCanvasX = (e.clientX - rect.left) * dpr;
    const mouseCanvasY = (e.clientY - rect.top) * dpr;

    // Transform screen to world
    const cam = cameraRef.current;
    const worldX = (mouseCanvasX - canvas.width / 2) / (cam.zoom * dpr) + cam.x;
    const worldY = (mouseCanvasY - canvas.height / 2) / (cam.zoom * dpr) + cam.y;

    const visiblePOIs = getVisiblePOIs();
    const hit = visiblePOIs.find((poi) => {
      const dist = Math.hypot(poi.worldX - worldX, poi.worldY - worldY);
      return dist <= poi.radius + 15;
    });

    setHoveredPOI(hit || null);
  };

  const handleMouseUp = (e: React.MouseEvent<HTMLCanvasElement>) => {
    isDragging.current = false;
    if (hasMoved.current) return;

    // Click Detection
    if (hoveredPOI) {
      setSelectedPOI(hoveredPOI);
      const matchDistrict = districts.find(
        (d) => d.id === hoveredPOI.districtId
      );
      if (matchDistrict) {
        onSelectDistrict(matchDistrict);
      }
    } else {
      setSelectedPOI(null);
    }
  };

  // Wheel Zoom Handler
  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const zoomFactor = e.deltaY < 0 ? 1.12 : 0.89;
    const newZoom = Math.min(Math.max(cameraRef.current.zoom * zoomFactor, 0.35), 2.4);
    cameraRef.current.zoom = newZoom;
    setZoomDisplay(Math.round(newZoom * 100));
  };

  // Zoom Controls
  const handleZoom = (delta: number) => {
    const newZoom = Math.min(
      Math.max(cameraRef.current.zoom + delta, 0.35),
      2.4
    );
    cameraRef.current.zoom = newZoom;
    setZoomDisplay(Math.round(newZoom * 100));
  };

  const handleResetCamera = () => {
    cameraRef.current = { x: 0, y: 0, zoom: 0.82 };
    setZoomDisplay(82);
    setCoordDisplay({ x: 0, y: 0 });
    setSelectedPOI(null);
  };

  // Launch Scenario matching POI
  const handleInvestigatePOI = () => {
    if (!selectedPOI || !onLaunchScenario) return;
    const matchingScenario = scenarios.find((s) =>
      s.title.toLowerCase().includes(selectedPOI.incidentTitle.toLowerCase().slice(0, 10))
    ) || scenarios[0];

    if (matchingScenario) {
      onLaunchScenario(matchingScenario);
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[620px] md:h-[720px] rounded-3xl overflow-hidden border-4 border-[#002452] shadow-[10px_10px_0_#002452] bg-[#68C038] select-none font-sans"
    >
      {/* 2D Infinite Canvas */}
      <canvas
        ref={canvasRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onWheel={handleWheel}
        className="w-full h-full block cursor-grab active:cursor-grabbing"
      />

      {/* Top-Left: Pixar Theme Park HUD Banner */}
      <div className="absolute top-4 left-4 z-20 flex items-center gap-3">
        <div className="bg-white border-3 border-[#002452] px-4 py-2 rounded-2xl shadow-[4px_4px_0_#002452] flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#FFDB45] border-2 border-[#002452] flex items-center justify-center text-lg">
            🏰
          </div>
          <div>
            <div className="text-xs font-black uppercase text-[#002452] tracking-wider">
              CYBER SCAM KINGDOM
            </div>
            <div className="text-[11px] font-bold text-[#002452]/70">
              Infinite 2D Open World • Pan freely in all directions
            </div>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 bg-[#FFDB45] border-3 border-[#002452] px-3.5 py-1.5 rounded-2xl shadow-[3px_3px_0_#002452] text-xs font-black text-[#002452]">
          <Compass className="w-4 h-4 animate-spin" style={{ animationDuration: '8s' }} />
          <span>
            [{coordDisplay.x}, {coordDisplay.y}]
          </span>
        </div>
      </div>

      {/* Top-Right: Camera Pan/Zoom Controls */}
      <div className="absolute top-4 right-4 z-20 flex flex-col gap-2">
        <div className="flex items-center gap-1 bg-white border-3 border-[#002452] p-1.5 rounded-2xl shadow-[4px_4px_0_#002452]">
          <button
            onClick={() => handleZoom(0.15)}
            className="w-8 h-8 rounded-xl hover:bg-[#FFDB45] text-[#002452] flex items-center justify-center font-black transition cursor-pointer"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4 stroke-[2.5]" />
          </button>
          <span className="text-[11px] font-black text-[#002452] px-1 tabular-nums">
            {zoomDisplay}%
          </span>
          <button
            onClick={() => handleZoom(-0.15)}
            className="w-8 h-8 rounded-xl hover:bg-[#FFDB45] text-[#002452] flex items-center justify-center font-black transition cursor-pointer"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4 stroke-[2.5]" />
          </button>
          <button
            onClick={handleResetCamera}
            className="w-8 h-8 rounded-xl hover:bg-[#FFDB45] text-[#002452] flex items-center justify-center font-black transition cursor-pointer border-l-2 border-[#002452]/20 pl-1"
            title="Center Kingdom"
          >
            <RotateCcw className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>
      </div>

      {/* Bottom District Quick-Jump Navigation Bar */}
      <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-center gap-2 flex-wrap pointer-events-auto">
        {[
          { label: '🏰 Citadel', x: 0, y: 0 },
          { label: '🏛️ Bank Temple', x: 0, y: -320 },
          { label: '🛍️ Market Shops', x: -370, y: -70 },
          { label: '🌾 Windmill Farm', x: 180, y: 320 },
          { label: '🗼 Cyber Needle', x: 430, y: 230 },
          { label: '🦄 Pegasus Forum', x: 410, y: -40 },
          { label: '🌊 Waterfall Lake', x: 320, y: -280 },
        ].map((btn) => (
          <button
            key={btn.label}
            onClick={() => {
              cameraRef.current.x = btn.x;
              cameraRef.current.y = btn.y;
              cameraRef.current.zoom = 1.0;
              setZoomDisplay(100);
              setCoordDisplay({ x: btn.x, y: btn.y });
            }}
            className="bg-white hover:bg-[#FFDB45] text-[#002452] border-3 border-[#002452] px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider shadow-[3px_3px_0_#002452] transition hover:translate-x-0.5 hover:translate-y-0.5 cursor-pointer"
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* Slide-Up POI Incident Drawer (When building is clicked) */}
      {selectedPOI && (
        <div className="absolute bottom-20 left-4 right-4 md:left-auto md:right-6 md:w-96 z-30 bg-[#FFF9ED] border-4 border-[#002452] rounded-3xl p-6 shadow-[8px_8px_0_#002452] animate-in fade-in slide-in-from-bottom-4">
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-[#FFDB45] border border-[#002452] text-[#002452]">
                {selectedPOI.threatLevel} LEVEL THREAT
              </span>
              <h3 className="text-lg font-black text-[#002452] leading-tight">
                {selectedPOI.name}
              </h3>
            </div>
            <button
              onClick={() => setSelectedPOI(null)}
              className="w-8 h-8 rounded-full bg-[#002452] text-[#FFDB45] hover:bg-red-500 hover:text-white flex items-center justify-center font-black transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-white border-2 border-[#002452] rounded-2xl p-3 mb-4 space-y-1">
            <div className="text-[10px] font-black uppercase text-[#002452]/60 flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-red-500" />
              <span>Active Incident Detected</span>
            </div>
            <p className="text-xs font-bold text-[#002452]">
              {selectedPOI.incidentTitle}
            </p>
          </div>

          <button
            onClick={handleInvestigatePOI}
            className="w-full bg-[#002452] hover:bg-[#E8572A] text-[#FFDB45] hover:text-white font-black text-xs uppercase tracking-wider py-3.5 rounded-full border-3 border-[#002452] shadow-[3px_3px_0_#002452] transition flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Investigate Incident</span>
            <ChevronRight className="w-4 h-4 stroke-[3]" />
          </button>
        </div>
      )}
    </div>
  );
};
