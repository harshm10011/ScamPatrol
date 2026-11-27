import React, { useRef, useEffect, useState, useMemo, useCallback } from 'react';
import { District, Scenario } from '../types';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Shield,
  Navigation,
  Landmark,
  ShoppingBag,
  Briefcase,
  Home,
  Award,
  Zap,
  MapPin,
  Play,
  Pause,
  FastForward,
  Sparkles,
  X,
  ChevronRight,
  AlertTriangle,
} from 'lucide-react';
import { ChunkManager, TILE_W, TILE_H } from './infiniteCity/ChunkManager';
import { CityRenderer } from './infiniteCity/CityRenderer';
import { BuildingSpec, Camera, MapChunk } from './infiniteCity/types';

interface Props {
  districts: District[];
  scenarios?: Scenario[];
  activeDistrict: District | null;
  onSelectDistrict: (district: District) => void;
  onLaunchScenario?: (scen: Scenario) => void;
  recommendedCategory?: string;
}

export const IsometricCityCanvas: React.FC<Props> = ({
  districts,
  scenarios = [],
  activeDistrict,
  onSelectDistrict,
  onLaunchScenario,
  recommendedCategory,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Infinite Chunk Manager Instance
  const chunkManagerRef = useRef<ChunkManager>(new ChunkManager());
  const chunkManager = chunkManagerRef.current;

  // Infinite Camera State
  const [camera, setCamera] = useState<Camera>({ x: 0, y: 40, zoom: 0.95 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [gameSpeed, setGameSpeed] = useState<1 | 2 | 0>(1);

  // Building Selection & Hover State
  const [hoveredBuilding, setHoveredBuilding] = useState<BuildingSpec | null>(null);
  const [selectedBuilding, setSelectedBuilding] = useState<BuildingSpec | null>(null);

  // Mayor Avatar Patrol State
  const charSegmentRef = useRef(0);
  const charProgressRef = useRef(0);
  const charPauseRef = useRef(0);

  // Patrol waypoints in world tile coordinates
  const patrolCircuit = useMemo(
    () => [
      { gx: 7, gy: 7 },
      { gx: 14, gy: 7 },
      { gx: 21, gy: 7 },
      { gx: 21, gy: 14 },
      { gx: 21, gy: 21 },
      { gx: 14, gy: 21 },
      { gx: 7, gy: 21 },
      { gx: 7, gy: 14 },
    ],
    []
  );

  // Mission Beacons across the Metropolis
  const missionBeacons = useMemo(
    () => [
      {
        id: 'BEACON_BANK_L1',
        gx: -9,
        gy: -9,
        level: 'LVL 1',
        type: 'SMS SMISHING',
        title: 'Fake Bank KYC Alert',
        districtId: 'DIST_BANKING',
        color: '#38BDF8',
      },
      {
        id: 'BEACON_BANK_L2',
        gx: -5,
        gy: -11,
        level: 'LVL 2',
        type: 'VOICE CALL',
        title: 'Urgent OTP Theft Call',
        districtId: 'DIST_BANKING',
        color: '#0284C7',
      },
      {
        id: 'BEACON_QR_L3',
        gx: 22,
        gy: -9,
        level: 'LVL 3',
        type: 'REVERSE QR',
        title: 'Marketplace Payment Trap',
        districtId: 'DIST_SHOPPING',
        color: '#10B981',
      },
      {
        id: 'BEACON_JOB_L3',
        gx: -9,
        gy: 22,
        level: 'LVL 3',
        type: 'ESCROW TRAP',
        title: 'Fake Job Task Offer',
        districtId: 'DIST_EMPLOYMENT',
        color: '#F59E0B',
      },
      {
        id: 'BEACON_LOTTERY_L4',
        gx: 22,
        gy: 22,
        level: 'LVL 4',
        type: 'LOTTERY HOAX',
        title: 'Senior Prize Lottery Call',
        districtId: 'DIST_RESIDENTIAL',
        color: '#EF4444',
      },
      {
        id: 'BEACON_BOSS',
        gx: 8,
        gy: 8,
        level: '👑 BOSS',
        type: 'DIGITAL ARREST',
        title: 'Fake CBI Digital Arrest',
        districtId: 'DIST_PUBLIC_INFO',
        color: '#8B5CF6',
      },
    ],
    []
  );

  // Screen to World Coordinate Conversion
  const screenToWorld = useCallback(
    (screenX: number, screenY: number, canvas: HTMLCanvasElement) => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = screenX - rect.left;
      const mouseY = screenY - rect.top;
      const worldX = (mouseX - (canvas.width / 2 + camera.x)) / camera.zoom;
      const worldY = (mouseY - (canvas.height * 0.35 + camera.y)) / camera.zoom;
      return { worldX, worldY };
    },
    [camera]
  );

  // Mouse drag handlers
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - camera.x, y: e.clientY - camera.y });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (isDragging) {
      setCamera((prev) => ({
        ...prev,
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      }));
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const { worldX, worldY } = screenToWorld(e.clientX, e.clientY, canvas);
    const visibleChunks = chunkManager.getVisibleChunks(camera, canvas.width, canvas.height);

    let found: BuildingSpec | null = null;
    for (const chunk of visibleChunks) {
      for (const b of chunk.buildings) {
        const bPos = ChunkManager.toIso(
          b.gridPos.gx + b.size.w / 2,
          b.gridPos.gy + b.size.h / 2
        );
        const dx = worldX - bPos.x;
        const dy = worldY - (bPos.y - b.height / 2);
        const hitRadius = Math.max(35, b.size.w * 18);
        if (Math.sqrt(dx * dx + dy * dy) < hitRadius) {
          found = b;
          break;
        }
      }
      if (found) break;
    }

    setHoveredBuilding(found);
  };

  const handleMouseUp = () => setIsDragging(false);

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const { worldX, worldY } = screenToWorld(e.clientX, e.clientY, canvas);
    const visibleChunks = chunkManager.getVisibleChunks(camera, canvas.width, canvas.height);

    let clickedBuilding: BuildingSpec | null = null;
    for (const chunk of visibleChunks) {
      for (const b of chunk.buildings) {
        const bPos = ChunkManager.toIso(
          b.gridPos.gx + b.size.w / 2,
          b.gridPos.gy + b.size.h / 2
        );
        const dx = worldX - bPos.x;
        const dy = worldY - (bPos.y - b.height / 2);
        const hitRadius = Math.max(38, b.size.w * 20);
        if (Math.sqrt(dx * dx + dy * dy) < hitRadius) {
          clickedBuilding = b;
          break;
        }
      }
      if (clickedBuilding) break;
    }

    if (clickedBuilding) {
      setSelectedBuilding(clickedBuilding);
      chunkManager.markBuildingDiscovered(clickedBuilding.id);

      const matchingDist = districts.find((d) => d.id === clickedBuilding?.districtId);
      if (matchingDist) {
        onSelectDistrict(matchingDist);
      }
    }
  };

  // Keyboard navigation for infinite exploration
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const step = 60 / camera.zoom;
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        setCamera((prev) => ({ ...prev, y: prev.y + step }));
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        setCamera((prev) => ({ ...prev, y: prev.y - step }));
      } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        setCamera((prev) => ({ ...prev, x: prev.x + step }));
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        setCamera((prev) => ({ ...prev, x: prev.x - step }));
      } else if (e.key === '+' || e.key === '=') {
        setCamera((prev) => ({ ...prev, zoom: Math.min(2.2, prev.zoom + 0.15) }));
      } else if (e.key === '-' || e.key === '_') {
        setCamera((prev) => ({ ...prev, zoom: Math.max(0.35, prev.zoom - 0.15) }));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [camera.zoom]);

  // Main High-Performance Infinite Render Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let time = 0;

    const render = () => {
      const speedMult = gameSpeed === 0 ? 0 : gameSpeed;
      time += 0.025 * speedMult;

      const width = canvas.width;
      const height = canvas.height;

      ctx.clearRect(0, 0, width, height);

      // 1. Sky & Sun Atmospheric Backdrop
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0, '#93C5FD');
      skyGrad.addColorStop(1, '#DBEAFE');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Camera Viewport Transformation
      ctx.save();
      ctx.translate(width / 2 + camera.x, height * 0.35 + camera.y);
      ctx.scale(camera.zoom, camera.zoom);

      // 3. Retrieve Viewport-Culled Visible Chunks
      const visibleChunks = chunkManager.getVisibleChunks(camera, width, height);

      // 4. Render Ground Tiles across Visible Chunks
      for (const chunk of visibleChunks) {
        const origin = ChunkManager.chunkToTileOrigin(chunk.cx, chunk.cy);

        for (let lx = 0; lx < chunk.tiles.length; lx++) {
          for (let ly = 0; ly < chunk.tiles[lx].length; ly++) {
            const gx = origin.gx + lx;
            const gy = origin.gy + ly;
            const tile = chunk.tiles[lx][ly];
            const pt = ChunkManager.toIso(gx, gy);

            ctx.beginPath();
            ctx.moveTo(pt.x, pt.y);
            ctx.lineTo(pt.x + TILE_W / 2, pt.y + TILE_H / 2);
            ctx.lineTo(pt.x, pt.y + TILE_H);
            ctx.lineTo(pt.x - TILE_W / 2, pt.y + TILE_H / 2);
            ctx.closePath();

            if (tile === 'CANAL') {
              ctx.fillStyle = '#38BDF8';
              ctx.fill();
              ctx.strokeStyle = '#FFFFFF';
              ctx.lineWidth = 1;
              ctx.stroke();
            } else if (tile === 'ROAD') {
              ctx.fillStyle = '#64748B';
              ctx.fill();
              ctx.strokeStyle = '#475569';
              ctx.lineWidth = 0.8;
              ctx.stroke();
            } else if (tile === 'PARK_GRASS' || tile === 'CHERRY_GARDEN') {
              ctx.fillStyle = tile === 'CHERRY_GARDEN' ? '#FBCFE8' : '#86EFAC';
              ctx.fill();
              ctx.strokeStyle = '#4ADE80';
              ctx.lineWidth = 0.5;
              ctx.stroke();
            } else {
              ctx.fillStyle = (gx + gy) % 2 === 0 ? '#E2E8F0' : '#CBD5E1';
              ctx.fill();
              ctx.strokeStyle = 'rgba(148, 163, 184, 0.4)';
              ctx.lineWidth = 0.5;
              ctx.stroke();
            }
          }
        }

        // Render Chunk Environmental Props (Fountains, Statues, Streetlights, Trees)
        for (const f of chunk.fountains) {
          const pt = ChunkManager.toIso(f.gx, f.gy);
          CityRenderer.drawFountain(ctx, pt.x, pt.y, time);
        }

        for (const s of chunk.statues) {
          const pt = ChunkManager.toIso(s.gx, s.gy);
          CityRenderer.drawLionStatue(ctx, pt.x, pt.y);
        }

        for (const sl of chunk.streetLights) {
          const pt = ChunkManager.toIso(sl.gx, sl.gy);
          CityRenderer.drawStreetLight(ctx, pt.x, pt.y);
        }

        for (const t of chunk.trees) {
          const pt = ChunkManager.toIso(t.gx, t.gy);
          CityRenderer.drawTree(ctx, pt.x, pt.y, t.isBlossom, time);
        }
      }

      // 5. Render Animated Traffic & Pedestrians on Roads
      for (let i = 0; i < 4; i++) {
        const carOffset = (time * (16 + i * 4)) % 32;
        const pt1 = ChunkManager.toIso(7, -8 + carOffset);
        CityRenderer.drawMiniCar(ctx, pt1.x, pt1.y, i % 2 === 0 ? '#EF4444' : '#F59E0B', 'y');

        const pt2 = ChunkManager.toIso(-8 + carOffset, 21);
        CityRenderer.drawMiniCar(ctx, pt2.x, pt2.y, i % 2 === 0 ? '#3B82F6' : '#10B981', 'x');
      }

      // 6. Render Buildings across Visible Chunks
      for (const chunk of visibleChunks) {
        for (const b of chunk.buildings) {
          const pt = ChunkManager.toIso(
            b.gridPos.gx + b.size.w / 2,
            b.gridPos.gy + b.size.h / 2
          );

          if (b.districtId === 'DIST_BANKING') {
            CityRenderer.drawApexBank(ctx, pt.x, pt.y);
          } else if (b.districtId === 'DIST_SHOPPING') {
            if (b.id.includes('CASTLE')) {
              CityRenderer.drawFairytaleCastle(ctx, pt.x, pt.y);
            } else if (b.id.includes('PAGODA')) {
              CityRenderer.drawPagodaTemple(ctx, pt.x, pt.y);
            } else {
              CityRenderer.drawBazaarMarketplace(ctx, pt.x, pt.y);
            }
          } else if (b.districtId === 'DIST_PUBLIC_INFO') {
            CityRenderer.drawCyberObservationHQ(ctx, pt.x, pt.y, time);
          } else if (b.districtId === 'DIST_EMPLOYMENT') {
            CityRenderer.drawCorporateTower(ctx, pt.x, pt.y, b.height);
          } else if (b.districtId === 'DIST_RESIDENTIAL') {
            CityRenderer.drawTownhouses(ctx, pt.x, pt.y);
          } else {
            // General Procedural Landmark
            CityRenderer.drawCorporateTower(ctx, pt.x, pt.y, b.height);
          }

          // Building Highlight & Floating Threat Beacon
          const isSelected = selectedBuilding?.id === b.id;
          const isHovered = hoveredBuilding?.id === b.id;
          CityRenderer.drawBuildingHighlight(ctx, b, isSelected, isHovered, time);
        }
      }

      // 7. Render Walking Mayor / Detective Avatar on Patrol
      if (charPauseRef.current > 0) {
        charPauseRef.current -= 1;
      } else {
        charProgressRef.current += 0.007 * speedMult;
        if (charProgressRef.current >= 1) {
          charProgressRef.current = 0;
          charSegmentRef.current = (charSegmentRef.current + 1) % patrolCircuit.length;
          charPauseRef.current = 60;
        }
      }

      const fromWp = patrolCircuit[charSegmentRef.current];
      const toWp = patrolCircuit[(charSegmentRef.current + 1) % patrolCircuit.length];
      const p = charProgressRef.current;
      const easedP = p < 0.5 ? 2 * p * p : -1 + (4 - 2 * p) * p;
      const charGx = fromWp.gx + (toWp.gx - fromWp.gx) * easedP;
      const charGy = fromWp.gy + (toWp.gy - fromWp.gy) * easedP;
      const charBase = ChunkManager.toIso(charGx, charGy);
      const isPaused = charPauseRef.current > 0;

      CityRenderer.drawPlayerMayorAvatar(ctx, charBase.x, charBase.y, time, isPaused);

      ctx.restore();

      animId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animId);
  }, [camera, gameSpeed, hoveredBuilding, selectedBuilding, patrolCircuit, chunkManager]);

  // Camera pan to district helper
  const panToDistrict = (cat: 'BANKING' | 'SHOPPING' | 'EMPLOYMENT' | 'RESIDENTIAL' | 'CIVIC') => {
    if (cat === 'BANKING') setCamera({ x: 380, y: 160, zoom: 0.95 });
    else if (cat === 'SHOPPING') setCamera({ x: -380, y: 160, zoom: 0.95 });
    else if (cat === 'EMPLOYMENT') setCamera({ x: 380, y: -160, zoom: 0.95 });
    else if (cat === 'RESIDENTIAL') setCamera({ x: -380, y: -160, zoom: 0.95 });
    else if (cat === 'CIVIC') setCamera({ x: 0, y: 40, zoom: 0.95 });
  };

  return (
    <div className="w-full space-y-4 select-none">
      {/* Expansive Infinite Pocket City Canvas Frame */}
      <div className="relative w-full h-[760px] bg-[#93C5FD] rounded-3xl overflow-hidden border-4 border-[#002452] shadow-[10px_10px_0_#002452]">
        <canvas
          ref={canvasRef}
          width={1300}
          height={760}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onClick={handleClick}
          className={`w-full h-full block ${isDragging ? 'cursor-grabbing' : hoveredBuilding ? 'cursor-pointer' : 'cursor-grab'}`}
        />

        {/* TOP-LEFT POCKET CITY HUD: LEVEL & SLAYER BADGE */}
        <div className="absolute top-4 left-4 z-20 flex items-center gap-3 bg-[#002452] border-3 border-[#FFDB45] rounded-3xl p-3 shadow-[4px_4px_0_rgba(0,0,0,0.3)]">
          <div className="w-12 h-12 rounded-2xl bg-[#FFDB45] border-2 border-[#002452] flex flex-col items-center justify-center font-black text-[#002452] shadow-[2px_2px_0_#002452]">
            <span className="text-[9px] uppercase tracking-tighter">LEVEL</span>
            <span className="text-xl leading-none">100</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-black text-white uppercase tracking-wide">
                Pocket City • Cyber Defense
              </span>
              <span className="text-[10px] font-black bg-[#E8572A] text-white px-2 py-0.5 rounded-full uppercase">
                Infinite World
              </span>
            </div>
            {/* Progress XP Bar */}
            <div className="w-48 h-2.5 bg-white/20 border border-white/40 rounded-full overflow-hidden mt-1 p-0.5">
              <div className="h-full bg-[#FFDB45] rounded-full w-[82%]" />
            </div>
          </div>
        </div>

        {/* TOP-RIGHT POCKET CITY STATUS METRICS */}
        <div className="absolute top-4 right-4 z-20 flex items-center gap-2.5 flex-wrap">
          {/* Funds / XP */}
          <div className="bg-[#002452]/90 backdrop-blur-md border-2 border-[#FFDB45] px-3.5 py-1.5 rounded-2xl text-xs font-black text-[#FFDB45] flex items-center gap-1.5 shadow-[2px_2px_0_rgba(0,0,0,0.3)]">
            <span>💰</span>
            <span>$1,000.0 XP</span>
          </div>

          {/* Population Protected */}
          <div className="bg-[#002452]/90 backdrop-blur-md border-2 border-white/40 px-3.5 py-1.5 rounded-2xl text-xs font-black text-white flex items-center gap-1.5 shadow-[2px_2px_0_rgba(0,0,0,0.3)]">
            <span>👥</span>
            <span>32,900 Protected</span>
          </div>

          {/* Speed Controls */}
          <div className="flex items-center bg-[#002452]/90 border-2 border-[#FFDB45] rounded-2xl p-1 shadow-[2px_2px_0_rgba(0,0,0,0.3)]">
            <button
              onClick={() => setGameSpeed(0)}
              className={`p-1.5 rounded-xl transition ${gameSpeed === 0 ? 'bg-[#FFDB45] text-[#002452]' : 'text-white hover:bg-white/10'}`}
              title="Pause"
            >
              <Pause className="w-3.5 h-3.5 fill-current" />
            </button>
            <button
              onClick={() => setGameSpeed(1)}
              className={`p-1.5 rounded-xl transition ${gameSpeed === 1 ? 'bg-[#FFDB45] text-[#002452]' : 'text-white hover:bg-white/10'}`}
              title="Normal Speed"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
            </button>
            <button
              onClick={() => setGameSpeed(2)}
              className={`p-1.5 rounded-xl transition ${gameSpeed === 2 ? 'bg-[#FFDB45] text-[#002452]' : 'text-white hover:bg-white/10'}`}
              title="Fast Forward"
            >
              <FastForward className="w-3.5 h-3.5 fill-current" />
            </button>
          </div>

          {/* Zoom Controls */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setCamera((prev) => ({ ...prev, zoom: Math.min(2.2, prev.zoom + 0.15) }))}
              className="p-2 bg-white border-2 border-[#002452] rounded-xl text-[#002452] hover:bg-[#FFDB45] shadow-[2px_2px_0_#002452] font-black"
              title="Zoom In (+)"
            >
              <ZoomIn className="w-4 h-4 stroke-[2.5]" />
            </button>
            <button
              onClick={() => setCamera((prev) => ({ ...prev, zoom: Math.max(0.35, prev.zoom - 0.15) }))}
              className="p-2 bg-white border-2 border-[#002452] rounded-xl text-[#002452] hover:bg-[#FFDB45] shadow-[2px_2px_0_#002452] font-black"
              title="Zoom Out (-)"
            >
              <ZoomOut className="w-4 h-4 stroke-[2.5]" />
            </button>
            <button
              onClick={() => setCamera({ x: 0, y: 40, zoom: 0.95 })}
              className="p-2 bg-white border-2 border-[#002452] rounded-xl text-[#002452] hover:bg-[#FFDB45] shadow-[2px_2px_0_#002452] font-black"
              title="Reset View"
            >
              <RotateCcw className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        </div>

        {/* CONTEXTUAL SLIDE-UP BUILDING INSPECTION PANEL */}
        {selectedBuilding && (
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-30 w-[92%] max-w-2xl bg-white border-4 border-[#002452] shadow-[10px_10px_0_#002452] rounded-3xl p-5 animate-in fade-in slide-in-from-bottom-5">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xl">
                    {selectedBuilding.category === 'BANKING'
                      ? '🏛️'
                      : selectedBuilding.category === 'SHOPPING'
                      ? '🛍️'
                      : selectedBuilding.category === 'EMPLOYMENT'
                      ? '💼'
                      : selectedBuilding.category === 'RESIDENTIAL'
                      ? '🏡'
                      : '🛡️'}
                  </span>
                  <span className="text-base font-black text-[#002452] uppercase">
                    {selectedBuilding.name}
                  </span>
                  <span
                    className={`text-[10px] font-black px-2.5 py-0.5 rounded-full text-white uppercase ${
                      selectedBuilding.threatLevel === 'BOSS'
                        ? 'bg-purple-600'
                        : selectedBuilding.threatLevel === 'ADVANCED'
                        ? 'bg-red-500'
                        : selectedBuilding.threatLevel === 'INTERMEDIATE'
                        ? 'bg-amber-500'
                        : 'bg-sky-500'
                    }`}
                  >
                    {selectedBuilding.threatLevel}
                  </span>
                </div>
                <p className="text-xs font-bold text-[#002452]/75 leading-relaxed">
                  {selectedBuilding.role}
                </p>

                {selectedBuilding.hasMission && selectedBuilding.missionTitle && (
                  <div className="flex items-center gap-2 bg-[#FFF9ED] border-2 border-[#002452] rounded-2xl p-2.5 mt-2">
                    <AlertTriangle className="w-4 h-4 text-[#E8572A] shrink-0" />
                    <div>
                      <div className="text-[10px] font-black uppercase text-[#E8572A]">
                        Active Incident • {selectedBuilding.missionType}
                      </div>
                      <div className="text-xs font-black text-[#002452]">
                        {selectedBuilding.missionTitle}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={() => setSelectedBuilding(null)}
                className="w-8 h-8 rounded-full bg-[#002452] text-white flex items-center justify-center font-black hover:bg-[#E8572A] transition cursor-pointer"
                title="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 pt-3 border-t-2 border-slate-200 flex items-center justify-between gap-4">
              <span className="text-[11px] font-bold text-[#002452]/60">
                Discovered in ScamPatrol grid
              </span>
              <button
                type="button"
                onClick={() => {
                  const dist = districts.find((d) => d.id === selectedBuilding.districtId);
                  if (dist) onSelectDistrict(dist);
                }}
                className="px-5 py-2.5 rounded-full bg-[#002452] hover:bg-[#FFDB45] text-[#FFDB45] hover:text-[#002452] font-black text-xs uppercase tracking-wide border-2 border-[#002452] shadow-[3px_3px_0_#002452] flex items-center gap-2 cursor-pointer transition"
              >
                <span>Investigate Incident</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* BOTTOM POCKET CITY TOOLBAR */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 w-[94%] max-w-5xl bg-white/95 backdrop-blur-md border-4 border-[#002452] rounded-3xl p-3 shadow-[8px_8px_0_#002452] flex items-center justify-between gap-4 flex-wrap">
          {/* Left Mayor TAB */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-[#FFDB45] border-2 border-[#002452] rounded-2xl shadow-[2px_2px_0_#002452]">
              <span className="text-xl">🎩</span>
              <div>
                <div className="text-[9px] font-black uppercase text-[#002452]/70">TAB</div>
                <div className="text-xs font-black uppercase text-[#002452]">Mayor</div>
              </div>
            </div>

            {/* Quick Action Tabs */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => panToDistrict('CIVIC')}
                className="px-3 py-1.5 rounded-2xl bg-slate-100 hover:bg-[#FFDB45] text-[#002452] text-xs font-black uppercase border-2 border-[#002452] flex items-center gap-1 shadow-[1px_1px_0_#002452] transition cursor-pointer"
              >
                <span>📋</span>
                <span>Stats</span>
              </button>
              <button
                type="button"
                onClick={() => panToDistrict('BANKING')}
                className="px-3 py-1.5 rounded-2xl bg-slate-100 hover:bg-[#FFDB45] text-[#002452] text-xs font-black uppercase border-2 border-[#002452] flex items-center gap-1 shadow-[1px_1px_0_#002452] transition cursor-pointer"
              >
                <span>📜</span>
                <span>Quests</span>
              </button>
              <button
                type="button"
                onClick={() => panToDistrict('SHOPPING')}
                className="px-3 py-1.5 rounded-2xl bg-slate-100 hover:bg-[#FFDB45] text-[#002452] text-xs font-black uppercase border-2 border-[#002452] flex items-center gap-1 shadow-[1px_1px_0_#002452] transition cursor-pointer"
              >
                <span>🎖️</span>
                <span>Events</span>
              </button>
            </div>
          </div>

          {/* Right Construction / Category Inspector Tabs */}
          <div className="flex items-center gap-2">
            {[
              { label: 'Roads', icon: '🛣️', cat: 'CIVIC' as const },
              { label: 'Banking', icon: '🏛️', cat: 'BANKING' as const },
              { label: 'Bazaar', icon: '🛍️', cat: 'SHOPPING' as const },
              { label: 'Offices', icon: '💼', cat: 'EMPLOYMENT' as const },
              { label: 'Homes', icon: '🏡', cat: 'RESIDENTIAL' as const },
              { label: 'Boss Spire', icon: '👑', cat: 'CIVIC' as const },
            ].map((btn) => (
              <button
                key={btn.label}
                type="button"
                onClick={() => panToDistrict(btn.cat)}
                className="px-3 py-1.5 rounded-2xl bg-white hover:bg-[#FFDB45] text-[#002452] text-xs font-black uppercase border-2 border-[#002452] flex items-center gap-1 shadow-[2px_2px_0_#002452] transition cursor-pointer"
              >
                <span>{btn.icon}</span>
                <span className="hidden sm:inline">{btn.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Multilevel Mission Beacons Quick Select Strip */}
      <div className="bg-white border-4 border-[#002452] rounded-3xl p-4 shadow-[6px_6px_0_#002452]">
        <div className="flex items-center justify-between mb-3 px-1">
          <div className="flex items-center gap-2">
            <span className="text-xl">🎯</span>
            <span className="text-xs font-black text-[#002452] uppercase tracking-wider">
              Metropolis Threat Missions & Levels
            </span>
          </div>
          <span className="text-[11px] font-bold text-[#002452]/70">
            Click any beacon above or button below to jump camera and investigate simulated cyber threats
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {missionBeacons.map((b) => {
            const dist = districts.find((d) => d.id === b.districtId);
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => {
                  const pt = ChunkManager.toIso(b.gx, b.gy);
                  setCamera({
                    x: -pt.x * 0.95,
                    y: -pt.y * 0.95 + 100,
                    zoom: 1.1,
                  });
                  if (dist) onSelectDistrict(dist);
                }}
                className="p-3 rounded-2xl border-3 border-[#002452] bg-white hover:bg-[#FFDB45] shadow-[3px_3px_0_#002452] transition text-left space-y-1 cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <span
                    className="text-[10px] font-black px-2 py-0.5 rounded-full text-white"
                    style={{ backgroundColor: b.color }}
                  >
                    {b.level}
                  </span>
                  <span className="text-[10px] font-black text-[#002452] uppercase">{b.type}</span>
                </div>
                <div className="text-xs font-black text-[#002452] truncate uppercase">{b.title}</div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
