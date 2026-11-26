import React, { useRef, useEffect, useState } from 'react';
import { District } from '../types';
import { ZoomIn, ZoomOut, RotateCcw, Shield, Navigation } from 'lucide-react';

interface Props {
  districts: District[];
  activeDistrict: District | null;
  onSelectDistrict: (district: District) => void;
  recommendedCategory?: string;
}

interface Camera {
  x: number;
  y: number;
  zoom: number;
}

export const IsometricCityCanvas: React.FC<Props> = ({
  districts,
  activeDistrict,
  onSelectDistrict,
  recommendedCategory,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [camera, setCamera] = useState<Camera>({ x: 0, y: 0, zoom: 1 });
  const [hoveredDistrict, setHoveredDistrict] = useState<District | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  // District anchor coordinates on 16x16 grid
  const districtCenters: Record<string, { gx: number; gy: number; color: string; label: string }> = {
    DIST_BANKING: { gx: 3, gy: 3, color: '#38BDF8', label: 'Banking District' },
    DIST_SHOPPING: { gx: 12, gy: 3, color: '#20C997', label: 'Marketplace' },
    DIST_EMPLOYMENT: { gx: 3, gy: 12, color: '#F5B942', label: 'Employment Hub' },
    DIST_RESIDENTIAL: { gx: 12, gy: 12, color: '#F06464', label: 'Residential Palms' },
    DIST_PUBLIC_INFO: { gx: 7.5, gy: 7.5, color: '#A78BFA', label: 'Cyber Safety HQ' },
  };

  const toIso = (gx: number, gy: number, tileW = 64, tileH = 32) => {
    return {
      x: (gx - gy) * (tileW / 2),
      y: (gx + gy) * (tileH / 2),
    };
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const render = () => {
      time += 0.02;
      const width = canvas.width;
      const height = canvas.height;

      ctx.clearRect(0, 0, width, height);

      ctx.save();
      // Center canvas + apply camera pan & zoom
      ctx.translate(width / 2 + camera.x, height / 3 + camera.y);
      ctx.scale(camera.zoom, camera.zoom);

      const tileW = 64;
      const tileH = 32;
      const gridSize = 16;

      // 1. Draw Isometric Ground Tiles
      for (let x = 0; x < gridSize; x++) {
        for (let y = 0; y < gridSize; y++) {
          const pt = toIso(x, y, tileW, tileH);

          // Road detection
          const isRoad = x === 7 || x === 8 || y === 7 || y === 8;

          ctx.beginPath();
          ctx.moveTo(pt.x, pt.y);
          ctx.lineTo(pt.x + tileW / 2, pt.y + tileH / 2);
          ctx.lineTo(pt.x, pt.y + tileH);
          ctx.lineTo(pt.x - tileW / 2, pt.y + tileH / 2);
          ctx.closePath();

          if (isRoad) {
            ctx.fillStyle = '#172A3A';
            ctx.fill();
            ctx.strokeStyle = '#223B52';
            ctx.lineWidth = 1;
            ctx.stroke();

            // Animated cyber road dashes
            if ((x + y) % 3 === Math.floor(time * 3) % 3) {
              ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
              ctx.stroke();
            }
          } else {
            ctx.fillStyle = (x + y) % 2 === 0 ? '#0D1726' : '#111E30';
            ctx.fill();
            ctx.strokeStyle = 'rgba(34, 59, 82, 0.4)';
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      // 2. Autonomous Mini Cyber Vehicles along the roads
      const carPos = (time * 1.5) % 16;
      const car1 = toIso(carPos, 7.5, tileW, tileH);
      ctx.beginPath();
      ctx.arc(car1.x, car1.y + tileH / 2, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#20C997';
      ctx.shadowColor = '#20C997';
      ctx.shadowBlur = 8;
      ctx.fill();
      ctx.shadowBlur = 0;

      const car2 = toIso(7.5, 16 - carPos, tileW, tileH);
      ctx.beginPath();
      ctx.arc(car2.x, car2.y + tileH / 2, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#38BDF8';
      ctx.shadowColor = '#38BDF8';
      ctx.shadowBlur = 8;
      ctx.fill();
      ctx.shadowBlur = 0;

      // 3. Render 5 Distinct Districts with 3D Isometric Buildings
      districts.forEach((dist) => {
        const anchor = districtCenters[dist.id] || { gx: 8, gy: 8, color: '#38BDF8', label: dist.name };
        const base = toIso(anchor.gx, anchor.gy, tileW, tileH);
        const isHovered = hoveredDistrict?.id === dist.id;
        const isActive = activeDistrict?.id === dist.id;
        const isRecommended = dist.threat_category === recommendedCategory;

        // Ground highlight zone
        ctx.beginPath();
        ctx.ellipse(base.x, base.y + 20, 70, 35, 0, 0, Math.PI * 2);
        ctx.fillStyle = isRecommended
          ? 'rgba(245, 185, 66, 0.25)'
          : isHovered
          ? 'rgba(56, 189, 248, 0.25)'
          : 'rgba(23, 42, 58, 0.5)';
        ctx.fill();
        ctx.strokeStyle = isRecommended ? '#F5B942' : anchor.color;
        ctx.lineWidth = isHovered || isRecommended ? 2.5 : 1;
        ctx.stroke();

        // 3D Building Blocks
        const bHeight = isHovered ? 65 : 55;
        const bWidth = 44;

        // Left face
        ctx.beginPath();
        ctx.moveTo(base.x - bWidth / 2, base.y);
        ctx.lineTo(base.x, base.y + tileH / 2);
        ctx.lineTo(base.x, base.y + tileH / 2 - bHeight);
        ctx.lineTo(base.x - bWidth / 2, base.y - bHeight);
        ctx.closePath();
        ctx.fillStyle = '#172A3A';
        ctx.fill();
        ctx.strokeStyle = anchor.color;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Right face
        ctx.beginPath();
        ctx.moveTo(base.x, base.y + tileH / 2);
        ctx.lineTo(base.x + bWidth / 2, base.y);
        ctx.lineTo(base.x + bWidth / 2, base.y - bHeight);
        ctx.lineTo(base.x, base.y + tileH / 2 - bHeight);
        ctx.closePath();
        ctx.fillStyle = '#1E354A';
        ctx.fill();
        ctx.strokeStyle = anchor.color;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Top Roof
        ctx.beginPath();
        ctx.moveTo(base.x, base.y + tileH / 2 - bHeight);
        ctx.lineTo(base.x + bWidth / 2, base.y - bHeight);
        ctx.lineTo(base.x, base.y - bHeight - tileH / 2);
        ctx.lineTo(base.x - bWidth / 2, base.y - bHeight);
        ctx.closePath();
        ctx.fillStyle = isHovered ? anchor.color : '#25425D';
        ctx.fill();
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Glowing Window Lines
        ctx.fillStyle = anchor.color;
        for (let row = 1; row <= 3; row++) {
          const wy = base.y - bHeight + row * 12;
          ctx.fillRect(base.x - 16, wy, 4, 3);
          ctx.fillRect(base.x + 8, wy + 4, 4, 3);
        }

        // Floating Animated Badge / Hologram above roof
        const pulseY = Math.sin(time * 3 + anchor.gx) * 6;
        const badgeY = base.y - bHeight - 32 + pulseY;

        ctx.save();
        ctx.translate(base.x, badgeY);

        // Holographic beacon diamond
        ctx.beginPath();
        ctx.moveTo(0, -10);
        ctx.lineTo(10, 0);
        ctx.lineTo(0, 10);
        ctx.lineTo(-10, 0);
        ctx.closePath();
        ctx.fillStyle = anchor.color;
        ctx.shadowColor = anchor.color;
        ctx.shadowBlur = isHovered || isRecommended ? 18 : 8;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Label pill
        ctx.font = 'bold 12px Inter, sans-serif';
        const labelText = anchor.label;
        const textWidth = ctx.measureText(labelText).width;
        ctx.fillStyle = 'rgba(16, 26, 43, 0.9)';
        ctx.beginPath();
        ctx.roundRect(-textWidth / 2 - 8, 14, textWidth + 16, 22, 6);
        ctx.fill();
        ctx.strokeStyle = isRecommended ? '#F5B942' : anchor.color;
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.fillStyle = '#F4F7FA';
        ctx.textAlign = 'center';
        ctx.fillText(labelText, 0, 29);

        // Recommended Tag
        if (isRecommended) {
          ctx.font = 'bold 10px Inter, sans-serif';
          ctx.fillStyle = '#F5B942';
          ctx.fillText('⚡ RECOMMENDED MISSION', 0, 48);
        }

        ctx.restore();
      });

      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [camera, districts, hoveredDistrict, activeDistrict, recommendedCategory]);

  // Handle Canvas Resize
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (canvas && canvas.parentElement) {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = canvas.parentElement.clientHeight || 560;
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Mouse & Touch Controls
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
    }

    // Hit Testing for Districts
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const width = canvas.width;
    const height = canvas.height;
    const worldX = (mouseX - (width / 2 + camera.x)) / camera.zoom;
    const worldY = (mouseY - (height / 3 + camera.y)) / camera.zoom;

    let found: District | null = null;
    districts.forEach((dist) => {
      const anchor = districtCenters[dist.id] || { gx: 8, gy: 8 };
      const base = toIso(anchor.gx, anchor.gy, 64, 32);
      const dx = worldX - base.x;
      const dy = worldY - (base.y - 30);
      if (Math.sqrt(dx * dx + dy * dy) < 60) {
        found = dist;
      }
    });

    setHoveredDistrict(found);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleClick = () => {
    if (hoveredDistrict) {
      onSelectDistrict(hoveredDistrict);
    }
  };

  return (
    <div className="relative w-full h-[580px] bg-[#101A2B] rounded-2xl overflow-hidden border border-sky-500/20 shadow-2xl select-none">
      <canvas
        ref={canvasRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onClick={handleClick}
        className={`w-full h-full block ${isDragging ? 'cursor-grabbing' : hoveredDistrict ? 'cursor-pointer' : 'cursor-grab'}`}
      />

      {/* Floating Canvas Camera Controls */}
      <div className="absolute bottom-5 right-5 flex flex-col gap-2 z-10">
        <button
          onClick={() => setCamera((prev) => ({ ...prev, zoom: Math.min(1.8, prev.zoom + 0.15) }))}
          className="p-2.5 bg-slate-850/90 border border-sky-500/30 rounded-xl text-sky-400 hover:text-white hover:bg-slate-700 transition"
          title="Zoom In"
        >
          <ZoomIn className="w-5 h-5" />
        </button>
        <button
          onClick={() => setCamera((prev) => ({ ...prev, zoom: Math.max(0.6, prev.zoom - 0.15) }))}
          className="p-2.5 bg-slate-850/90 border border-sky-500/30 rounded-xl text-sky-400 hover:text-white hover:bg-slate-700 transition"
          title="Zoom Out"
        >
          <ZoomOut className="w-5 h-5" />
        </button>
        <button
          onClick={() => setCamera({ x: 0, y: 0, zoom: 1 })}
          className="p-2.5 bg-slate-850/90 border border-sky-500/30 rounded-xl text-sky-400 hover:text-white hover:bg-slate-700 transition"
          title="Reset View"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
      </div>

      {/* Quick Legend / Explorer Guide */}
      <div className="absolute top-4 left-4 z-10 bg-slate-850/85 backdrop-blur-md border border-sky-500/25 px-4 py-2.5 rounded-xl flex items-center gap-3">
        <Navigation className="w-4 h-4 text-cyber-teal animate-pulse" />
        <span className="text-xs font-medium text-slate-300">
          Click any district beacon to investigate simulated scams
        </span>
      </div>

      {/* Hover Information Banner */}
      {hoveredDistrict && (
        <div className="absolute bottom-5 left-5 z-10 max-w-sm bg-slate-900/95 backdrop-blur-lg border border-sky-400/40 p-4 rounded-2xl shadow-cyber-card animate-in fade-in slide-in-from-bottom-2">
          <div className="flex items-center gap-2 mb-1">
            <Shield className="w-4 h-4 text-cyber-teal" />
            <h4 className="font-bold text-sm text-white">{hoveredDistrict.name}</h4>
          </div>
          <p className="text-xs text-slate-300 line-clamp-2 mb-2">{hoveredDistrict.description}</p>
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-cyber-blue uppercase tracking-wider">
              {hoveredDistrict.threat_category.replace('_', ' ')}
            </span>
            <span className="text-xs font-bold text-cyber-teal flex items-center gap-1">
              Explore District &rarr;
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
