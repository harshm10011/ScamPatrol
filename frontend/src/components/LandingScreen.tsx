import React, { useEffect, useRef } from 'react';
import { ArrowRight, ShieldCheck, Play, User, BookOpen, ShieldAlert, LogOut, Trophy } from 'lucide-react';
import { ComicActionPanels } from './ComicActionPanels';
import { ScamPatrolLogo } from './ScamPatrolLogo';
import { Participant } from '../types';

interface Props {
  participant?: Participant | null;
  isAdmin?: boolean;
  onStart: () => void;
  onTakeQuiz?: () => void;
  onOpenAdmin: () => void;
  onOpenProtect?: () => void;
  onOpenBlog?: () => void;
  onOpenLeaderboard?: () => void;
  onOpenAuth?: () => void;
  onOpenProfile?: () => void;
  onLogout?: () => void;
}

export const LandingScreen: React.FC<Props> = ({
  participant,
  isAdmin = false,
  onStart,
  onTakeQuiz,
  onOpenAdmin,
  onOpenProtect,
  onOpenBlog,
  onOpenLeaderboard,
  onOpenAuth,
  onOpenProfile,
  onLogout,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Animated cartoon city & character canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let time = 0;

    const render = () => {
      time += 0.03;
      const w = canvas.width;
      const h = canvas.height;

      ctx.clearRect(0, 0, w, h);

      // Sky gradient (warm bright cartoon sky)
      const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
      skyGrad.addColorStop(0, '#7DD3FC');
      skyGrad.addColorStop(0.7, '#BAE6FD');
      skyGrad.addColorStop(1, '#FFDB45');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h);

      // Bright cartoon sun
      ctx.save();
      const sunX = w - 60;
      const sunY = 55;
      ctx.beginPath();
      ctx.arc(sunX, sunY, 30, 0, Math.PI * 2);
      ctx.fillStyle = '#FDE047';
      ctx.fill();
      ctx.strokeStyle = '#002452';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Sun rays
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2 + time * 0.4;
        ctx.beginPath();
        ctx.moveTo(sunX + Math.cos(angle) * 36, sunY + Math.sin(angle) * 36);
        ctx.lineTo(sunX + Math.cos(angle) * 46, sunY + Math.sin(angle) * 46);
        ctx.strokeStyle = '#002452';
        ctx.lineWidth = 3;
        ctx.stroke();
      }
      ctx.restore();

      // Cartoon Clouds
      const drawCloud = (cx: number, cy: number, scale: number) => {
        ctx.save();
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#002452';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, 18 * scale, 0, Math.PI * 2);
        ctx.arc(cx + 20 * scale, cy - 8 * scale, 22 * scale, 0, Math.PI * 2);
        ctx.arc(cx + 42 * scale, cy, 16 * scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      };
      drawCloud(50 + ((time * 15) % (w + 100)) - 50, 45, 0.9);
      drawCloud(220 + ((time * 10) % (w + 100)) - 50, 80, 0.7);

      // Cartoon Buildings in background
      const groundY = h - 50;

      // Building 1 (Blue)
      ctx.fillStyle = '#38BDF8';
      ctx.fillRect(40, groundY - 140, 75, 140);
      ctx.strokeStyle = '#002452';
      ctx.lineWidth = 4;
      ctx.strokeRect(40, groundY - 140, 75, 140);
      // Windows
      ctx.fillStyle = '#FEF08A';
      for (let r = 0; r < 4; r++) {
        ctx.fillRect(52, groundY - 125 + r * 28, 18, 18);
        ctx.strokeRect(52, groundY - 125 + r * 28, 18, 18);
        ctx.fillRect(80, groundY - 125 + r * 28, 18, 18);
        ctx.strokeRect(80, groundY - 125 + r * 28, 18, 18);
      }

      // Building 2 (Orange Center)
      ctx.fillStyle = '#FB923C';
      ctx.fillRect(135, groundY - 180, 95, 180);
      ctx.strokeRect(135, groundY - 180, 95, 180);
      // Roof Triangle
      ctx.beginPath();
      ctx.moveTo(130, groundY - 180);
      ctx.lineTo(182, groundY - 220);
      ctx.lineTo(235, groundY - 180);
      ctx.closePath();
      ctx.fillStyle = '#EF4444';
      ctx.fill();
      ctx.stroke();
      // Windows
      ctx.fillStyle = '#FFFFFF';
      for (let r = 0; r < 5; r++) {
        ctx.fillRect(150, groundY - 165 + r * 28, 24, 18);
        ctx.strokeRect(150, groundY - 165 + r * 28, 24, 18);
        ctx.fillRect(190, groundY - 165 + r * 28, 24, 18);
        ctx.strokeRect(190, groundY - 165 + r * 28, 24, 18);
      }

      // Building 3 (Green Right)
      ctx.fillStyle = '#4ADE80';
      ctx.fillRect(250, groundY - 120, 80, 120);
      ctx.strokeRect(250, groundY - 120, 80, 120);
      for (let r = 0; r < 3; r++) {
        ctx.fillStyle = '#FEF08A';
        ctx.fillRect(265, groundY - 105 + r * 30, 20, 18);
        ctx.strokeRect(265, groundY - 105 + r * 30, 20, 18);
        ctx.fillRect(295, groundY - 105 + r * 30, 20, 18);
        ctx.strokeRect(295, groundY - 105 + r * 30, 20, 18);
      }

      // Road
      ctx.fillStyle = '#334155';
      ctx.fillRect(0, groundY, w, 50);
      ctx.strokeStyle = '#002452';
      ctx.lineWidth = 4;
      ctx.strokeRect(-2, groundY, w + 4, 52);
      // Road dashed lines
      ctx.strokeStyle = '#FFDB45';
      ctx.lineWidth = 4;
      ctx.setLineDash([16, 12]);
      ctx.beginPath();
      ctx.moveTo(0, groundY + 25);
      ctx.lineTo(w, groundY + 25);
      ctx.stroke();
      ctx.setLineDash([]);

      // Cartoon Walking Character
      const walkCycle = Math.sin(time * 6);
      const charX = 70 + ((Math.sin(time * 0.8) + 1) / 2) * (w - 140);
      const charY = groundY + 8;

      ctx.save();
      // Yellow Superhero Cape
      ctx.beginPath();
      ctx.moveTo(charX - 8, charY - 26);
      ctx.lineTo(charX - 22, charY - 12 + Math.sin(time * 8) * 4);
      ctx.lineTo(charX - 4, charY - 10);
      ctx.closePath();
      ctx.fillStyle = '#FFDB45';
      ctx.strokeStyle = '#002452';
      ctx.lineWidth = 2.5;
      ctx.fill();
      ctx.stroke();

      // Body (Navy Hero Suit)
      ctx.fillStyle = '#002452';
      ctx.fillRect(charX - 9, charY - 28, 18, 20);
      ctx.strokeStyle = '#002452';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(charX - 9, charY - 28, 18, 20);

      // Emblem on chest (Gold shield)
      ctx.fillStyle = '#FFDB45';
      ctx.beginPath();
      ctx.arc(charX, charY - 18, 4, 0, Math.PI * 2);
      ctx.fill();

      // Legs
      ctx.fillStyle = '#002452';
      ctx.fillRect(charX - 7, charY - 8, 5, 12 + walkCycle * 4);
      ctx.strokeRect(charX - 7, charY - 8, 5, 12 + walkCycle * 4);
      ctx.fillRect(charX + 2, charY - 8, 5, 12 - walkCycle * 4);
      ctx.strokeRect(charX + 2, charY - 8, 5, 12 - walkCycle * 4);

      // Head
      ctx.beginPath();
      ctx.arc(charX, charY - 38, 13, 0, Math.PI * 2);
      ctx.fillStyle = '#FED7AA';
      ctx.fill();
      ctx.strokeStyle = '#002452';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Hero Cap / Mask
      ctx.fillStyle = '#002452';
      ctx.beginPath();
      ctx.arc(charX, charY - 43, 13, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Eyes
      ctx.fillStyle = '#002452';
      ctx.beginPath();
      ctx.arc(charX - 4, charY - 37, 2, 0, Math.PI * 2);
      ctx.arc(charX + 4, charY - 37, 2, 0, Math.PI * 2);
      ctx.fill();

      // Big Smile
      ctx.beginPath();
      ctx.arc(charX, charY - 34, 5, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.strokeStyle = '#002452';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Floating '!' speech bubble
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(charX + 16, charY - 56 + Math.sin(time * 5) * 3, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#002452';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.fillStyle = '#E11D48';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🛡️', charX + 16, charY - 52 + Math.sin(time * 5) * 3);

      ctx.restore();

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div className="w-full bg-[#FFF9ED] text-[#002452] font-sans antialiased selection:bg-[#FFDB45] selection:text-[#002452] relative overflow-hidden">
      {/* Top Navigation */}
      <nav className="relative z-50 bg-[#002452] border-b-4 border-[#FFDB45] px-6 lg:px-12 py-3.5 flex items-center justify-between shadow-md flex-wrap gap-4">
        {/* ScamPatrol Brand Logo (Click to scroll to top / home) */}
        <div
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="cursor-pointer select-none group"
          title="ScamPatrol — Return to Home"
        >
          <ScamPatrolLogo size="md" variant="light" />
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          {onOpenProtect && (
            <button
              onClick={onOpenProtect}
              className="px-4 py-2 rounded-full border-2 border-[#002452] text-xs font-black uppercase text-[#002452] bg-white hover:bg-[#FFDB45] shadow-[2px_2px_0_#002452] transition-all cursor-pointer flex items-center gap-1.5"
            >
              <ShieldAlert className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Protect Yourself</span>
            </button>
          )}

          {onOpenBlog && (
            <button
              onClick={onOpenBlog}
              className="px-4 py-2 rounded-full border-2 border-[#002452] text-xs font-black uppercase text-[#002452] bg-white hover:bg-[#FFDB45] shadow-[2px_2px_0_#002452] transition-all cursor-pointer flex items-center gap-1.5"
            >
              <BookOpen className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Scam Library</span>
            </button>
          )}

          {onOpenLeaderboard && (
            <button
              onClick={onOpenLeaderboard}
              className="px-4 py-2 rounded-full border-2 border-[#002452] text-xs font-black uppercase text-[#002452] bg-[#FFDB45] hover:bg-white shadow-[2px_2px_0_#002452] transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Trophy className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Leaderboard</span>
            </button>
          )}

          {/* Signed-in Detective Profile OR Sign In Button */}
          {participant ? (
            <div className="flex items-center gap-2">
              <button
                onClick={onOpenProfile}
                className="px-4 py-2 rounded-full bg-[#FFDB45] hover:bg-white border-2 border-[#002452] text-xs font-black uppercase text-[#002452] shadow-[2px_2px_0_#002452] transition-all cursor-pointer flex items-center gap-2"
                title="View Detective Dossier & Profile"
              >
                <span className="text-base">{participant.avatar || '🕵️'}</span>
                <span className="max-w-[130px] truncate">{participant.name || 'Agent'}</span>
              </button>

              {isAdmin && (
                <button
                  onClick={onOpenAdmin}
                  className="px-3.5 py-2 rounded-full bg-purple-600 hover:bg-purple-700 text-white border-2 border-[#002452] text-xs font-black uppercase shadow-[2px_2px_0_#002452] transition-all cursor-pointer flex items-center gap-1.5"
                  title="Open Admin Pilot Console"
                >
                  <ShieldCheck className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Admin Console</span>
                </button>
              )}

              {onLogout && (
                <button
                  onClick={onLogout}
                  className="px-3 py-2 rounded-full bg-white hover:bg-red-50 text-red-600 border-2 border-[#002452] text-xs font-black uppercase shadow-[2px_2px_0_#002452] transition-all cursor-pointer flex items-center gap-1.5"
                  title="Sign Out"
                >
                  <LogOut className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span className="hidden sm:inline">Sign Out</span>
                </button>
              )}
            </div>
          ) : (
            onOpenAuth && (
              <button
                onClick={onOpenAuth}
                className="px-4 py-2 rounded-full bg-white hover:bg-[#FFDB45] border-2 border-[#002452] text-xs font-black uppercase text-[#002452] shadow-[2px_2px_0_#002452] transition-all cursor-pointer flex items-center gap-1.5"
              >
                <User className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Sign In</span>
              </button>
            )
          )}

          <button
            onClick={onStart}
            className="px-5 py-2 rounded-full bg-[#FFDB45] text-[#002452] border-2 border-[#002452] font-black text-xs uppercase tracking-wider shadow-[3px_3px_0_#002452] hover:scale-105 transition-all cursor-pointer flex items-center gap-1.5"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Play Game</span>
          </button>
        </div>
      </nav>

      {/* SECTION: HERO TOP COMIC ALERT BANNER STRIP */}
      <div className="w-full bg-[#002452] border-b-4 border-[#002452] py-2.5 px-6 overflow-hidden relative select-none z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 text-xs font-black uppercase tracking-widest text-[#FFDB45]">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="bg-red-500 text-white px-2.5 py-0.5 rounded-full text-[10px] font-black animate-pulse border border-white">
              ⚠️ SCAM ALERT
            </span>
            <span className="text-white">
              BANKS NEVER ASK FOR YOUR PIN, PASSWORD, OR FULL CARD NUMBER VIA SMS OR CALL
            </span>
          </div>
          <div className="hidden lg:flex items-center gap-3 text-white/90">
            <span className="bg-[#FFDB45] text-[#002452] px-2.5 py-0.5 rounded-full text-[10px] font-black border border-[#002452]">
              COMMUNITY PILOT
            </span>
            <span>SPOT THE FAKE • SLAY THE SCAM</span>
          </div>
        </div>
      </div>

      {/* SECTION 2: HERO (With Comic Halftone Dot Texture & Energy Rays) */}
      <section className="bg-[#FFDB45] border-b-4 border-[#002452] min-h-[85vh] px-6 lg:px-16 py-16 flex flex-col justify-center relative overflow-hidden">
        {/* Comic Halftone Ben-Day Dot Texture */}
        <div
          className="absolute inset-0 pointer-events-none z-0 opacity-35 select-none"
          style={{
            backgroundImage: 'radial-gradient(#002452 14%, transparent 15%)',
            backgroundSize: '16px 16px',
          }}
        />

        {/* Soft Vignette & Warm Edge Gradient */}
        <div className="absolute inset-0 pointer-events-none z-0 bg-gradient-to-b from-white/25 via-transparent to-[#F59E0B]/30 select-none" />

        {/* Comic Energy Sunburst Rays Radiating from Right Illustration */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-15 select-none"
          viewBox="0 0 1200 800"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g fill="#002452">
            <polygon points="900,400 -200,-100 -100,-100" />
            <polygon points="900,400 100,-100 200,-100" />
            <polygon points="900,400 400,-100 500,-100" />
            <polygon points="900,400 700,-100 800,-100" />
            <polygon points="900,400 1000,-100 1100,-100" />
            <polygon points="900,400 1300,-100 1400,-100" />
            <polygon points="900,400 1500,100 1500,200" />
            <polygon points="900,400 1500,400 1500,500" />
            <polygon points="900,400 1500,700 1500,800" />
            <polygon points="900,400 1300,900 1200,900" />
            <polygon points="900,400 900,900 800,900" />
            <polygon points="900,400 500,900 400,900" />
            <polygon points="900,400 100,900 0,900" />
            <polygon points="900,400 -200,700 -200,600" />
            <polygon points="900,400 -200,400 -200,300" />
            <polygon points="900,400 -200,100 -200,0" />
          </g>
        </svg>

        {/* Floating Comic Corner Badges */}
        <div className="absolute top-6 right-8 hidden xl:flex items-center gap-2 pointer-events-none z-10 rotate-3">
          <div className="bg-[#EF4444] text-white border-3 border-[#002452] shadow-[3px_3px_0_#002452] px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
            <span>🛡️</span>
            <span>CITIZEN SHIELD ACTIVE</span>
          </div>
        </div>

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Left Hero Text (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3 flex-wrap">
              <div className="inline-block bg-[#002452] text-[#FFDB45] font-black text-sm uppercase tracking-widest px-5 py-2 rounded-full border-2 border-white shadow-md">
                🎮 PLAY. LEARN. PROTECT.
              </div>
              <div className="inline-flex items-center gap-1.5 bg-white text-[#002452] font-black text-xs uppercase px-4 py-1.5 rounded-full border-2 border-[#002452] shadow-[2px_2px_0_#002452] rotate-[-2deg]">
                <span>⚡</span>
                <span>100% INTERACTIVE GAME</span>
              </div>
            </div>

            <h1
              className="text-6xl sm:text-7xl lg:text-8xl font-black text-[#002452] leading-none uppercase tracking-tight"
              style={{
                textShadow: '3px 3px 0 #FFFFFF, 6px 6px 0 #002452',
              }}
            >
              SPOT SCAMS.<br />SLAY SCAMS.
            </h1>

            <p className="text-xl sm:text-2xl text-[#002452] font-bold max-w-xl leading-snug drop-shadow-sm">
              Nearly 3 in 4 people have experienced a scam attempt. Train your instincts in ScamPatrol — where every mission makes you sharper.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={onStart}
                className="bg-[#002452] text-[#FFDB45] font-black text-xl uppercase tracking-wide px-10 py-5 rounded-full hover:bg-white hover:text-[#002452] border-4 border-[#002452] shadow-[6px_6px_0_#002452] hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0_#002452] transition-all inline-flex items-center justify-center gap-3 cursor-pointer"
              >
                <span>START YOUR MISSION</span>
                <ArrowRight className="w-6 h-6 stroke-[3]" />
              </button>

              {onOpenProtect && (
                <button
                  onClick={onOpenProtect}
                  className="bg-white text-[#002452] font-black text-base uppercase px-6 py-5 rounded-full border-4 border-[#002452] shadow-[4px_4px_0_#002452] hover:bg-[#FFDB45] transition-all text-center cursor-pointer"
                >
                  Learn the Signs
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-3 pt-4">
              {['🎯 500+ Scenarios', '🏙️ 5 Districts', '🏆 Real Impact', '🛡️ Zero BS'].map((tag) => (
                <span
                  key={tag}
                  className="bg-white/95 border-2 border-[#002452] shadow-[2px_2px_0_#002452] rounded-full px-4 py-1.5 text-xs font-black text-[#002452] uppercase"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right Hero Interactive Canvas Illustration (5 cols) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md bg-white border-4 border-[#002452] shadow-[10px_10px_0_#002452] rounded-3xl overflow-hidden p-3 relative group">
              {/* Comic Header Bar */}
              <div className="bg-[#002452] px-4 py-2.5 rounded-2xl flex items-center justify-between border-2 border-[#FFDB45] mb-2.5 shadow-sm">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-[11px] font-black text-[#FFDB45] uppercase tracking-wider">
                    🚨 LIVE SCAM SIMULATOR
                  </span>
                </div>
                <span className="text-[10px] font-black text-white bg-[#002452] border border-white/30 uppercase px-2.5 py-0.5 rounded-full">
                  5 DISTRICTS
                </span>
              </div>

              <canvas
                ref={canvasRef}
                width={400}
                height={330}
                className="w-full h-auto block rounded-2xl border-3 border-[#002452]"
              />

              <div className="p-3 text-center bg-[#FFDB45] rounded-xl mt-2.5 border-2 border-[#002452] shadow-[2px_2px_0_#002452]">
                <span className="font-black text-[#002452] text-xs sm:text-sm uppercase tracking-wide flex items-center justify-center gap-2">
                  <span>⚡</span>
                  <span>Patrol the city • Slay fake calls & texts</span>
                  <span>🛡️</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Bottom Comic Ribbon */}
      <div className="w-full bg-[#FFDB45] border-b-4 border-[#002452] py-2 px-4 overflow-hidden relative select-none">
        <div className="flex items-center justify-around gap-6 text-[11px] font-black uppercase tracking-widest text-[#002452] max-w-7xl mx-auto flex-wrap">
          <span className="flex items-center gap-1.5"><span>🛡️</span> ZERO FRAUD TOLERANCE</span>
          <span className="hidden sm:inline">•</span>
          <span className="hidden sm:flex items-center gap-1.5"><span>🏙️</span> 5 PATROL DISTRICTS</span>
          <span className="hidden sm:inline">•</span>
          <span className="flex items-center gap-1.5"><span>🎯</span> REAL SMS & CALL PHISHING</span>
          <span className="hidden md:inline">•</span>
          <span className="hidden md:flex items-center gap-1.5"><span>🏆</span> EARN DETECTIVE BADGES</span>
        </div>
      </div>

      {/* SECTION 3: STAT CALLOUT (Comic Card) */}
      <section className="bg-white py-16 px-6 border-b-4 border-[#002452]">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-[#FFF3CD] border-4 border-[#002452] rounded-3xl p-10 shadow-[8px_8px_0_#002452]">
            <p className="text-xl font-bold text-[#002452]/80 uppercase tracking-wide mb-2">
              In 2024, scammers stole an estimated
            </p>
            <p className="text-6xl sm:text-7xl font-black text-[#002452] tracking-tight">
              ₹1.2 LAKH CRORE
            </p>
            <p className="text-xl font-bold text-[#002452]/80 mt-4">
              from regular citizens. Don&apos;t let them scam you or your family.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: COMIC ACTION CARDS (6 Authentic Illustrated Comic Panels matching Banks Never Ask That) */}
      <ComicActionPanels onTakeQuiz={onTakeQuiz || onStart} />

      {/* SECTION 5: GAME CTA WITH CUSTOM FUNKY COMIC BANNERS */}
      <section className="bg-[#002452] py-20 px-6 border-b-4 border-[#FFDB45]">
        <div className="max-w-6xl mx-auto">
          {/* Section Heading */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-block bg-[#FFDB45] text-[#002452] border-2 border-[#002452] px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest shadow-[2px_2px_0_#002452] mb-3">
              ⚡ CHOOSE YOUR PATH
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-white uppercase tracking-tight">
              READY TO SLAY SCAMS?
            </h2>
            <p className="text-base sm:text-lg font-bold text-white/80 mt-2">
              Patrol the 5 city districts or benchmark your scam-spotting reflex score.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
            {/* City Card with Custom Comic Banner */}
            <div className="bg-[#FFDB45] rounded-3xl border-4 border-white p-6 sm:p-8 flex flex-col justify-between text-center shadow-[8px_8px_0_rgba(255,255,255,0.25)] group hover:scale-[1.01] transition-transform">
              <div>
                {/* Custom Comic Vector Banner: Explore The City */}
                <div className="w-full aspect-[16/9] rounded-2xl border-4 border-[#002452] shadow-[4px_4px_0_#002452] overflow-hidden bg-[#FEF08A] relative mb-6">
                  <svg viewBox="0 0 460 260" className="w-full h-full select-none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <pattern id="cityDots" x="0" y="0" width="14" height="14" patternUnits="userSpaceOnUse">
                        <circle cx="3" cy="3" r="2" fill="#FACC15" />
                      </pattern>
                      <linearGradient id="skyGrad1" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#38BDF8" />
                        <stop offset="55%" stopColor="#BAE6FD" />
                        <stop offset="100%" stopColor="#FEF08A" />
                      </linearGradient>
                    </defs>

                    {/* Sky & Comic Halftone */}
                    <rect width="460" height="260" fill="url(#skyGrad1)" />
                    <rect width="460" height="260" fill="url(#cityDots)" opacity="0.45" />

                    {/* Sun with rays */}
                    <circle cx="410" cy="45" r="32" fill="#FFDB45" stroke="#002452" strokeWidth="3" />
                    <g stroke="#002452" strokeWidth="2.5">
                      <line x1="410" y1="5" x2="410" y2="0" />
                      <line x1="410" y1="85" x2="410" y2="90" />
                      <line x1="370" y1="45" x2="365" y2="45" />
                      <line x1="450" y1="45" x2="455" y2="45" />
                      <line x1="382" y1="17" x2="378" y2="13" />
                      <line x1="438" y1="73" x2="442" y2="77" />
                      <line x1="382" y1="73" x2="378" y2="77" />
                      <line x1="438" y1="17" x2="442" y2="13" />
                    </g>

                    {/* Searchlight Beams */}
                    <polygon points="30,220 70,0 120,0 60,220" fill="#FFFFFF" opacity="0.25" />
                    <polygon points="360,220 280,0 330,0 390,220" fill="#FFFFFF" opacity="0.2" />

                    {/* Background Skyline Silhouettes */}
                    <path d="M0,220 L0,110 L30,110 L30,80 L55,80 L55,120 L85,120 L85,60 L120,60 L120,130 L160,130 L160,95 L195,95 L195,140 L240,140 L240,75 L280,75 L280,135 L330,135 L330,85 L365,85 L365,115 L400,115 L400,70 L435,70 L435,125 L460,125 L460,220 Z" fill="#002452" opacity="0.25" />

                    {/* Building 1: Shopping Mall (Cyan) */}
                    <rect x="25" y="105" width="75" height="115" fill="#38BDF8" stroke="#002452" strokeWidth="3.5" rx="3" />
                    <rect x="35" y="118" width="16" height="14" fill="#FEF08A" stroke="#002452" strokeWidth="2" />
                    <rect x="65" y="118" width="16" height="14" fill="#FEF08A" stroke="#002452" strokeWidth="2" />
                    <rect x="35" y="142" width="16" height="14" fill="#FFFFFF" stroke="#002452" strokeWidth="2" />
                    <rect x="65" y="142" width="16" height="14" fill="#FEF08A" stroke="#002452" strokeWidth="2" />
                    <rect x="35" y="166" width="16" height="14" fill="#FEF08A" stroke="#002452" strokeWidth="2" />
                    <rect x="65" y="166" width="16" height="14" fill="#FFFFFF" stroke="#002452" strokeWidth="2" />
                    <path d="M22,105 L103,105 L95,95 L30,95 Z" fill="#EF4444" stroke="#002452" strokeWidth="3" />

                    {/* Building 2: Central Bank with Columns */}
                    <rect x="110" y="65" width="95" height="155" fill="#FFFBEB" stroke="#002452" strokeWidth="3.5" rx="3" />
                    <polygon points="105,65 157.5,30 210,65" fill="#FFDB45" stroke="#002452" strokeWidth="3.5" />
                    <circle cx="157.5" cy="50" r="10" fill="#002452" />
                    <text x="157.5" y="55" fontFamily="Impact, sans-serif" fontSize="14" fill="#FFDB45" textAnchor="middle">₹</text>
                    <rect x="122" y="75" width="10" height="75" fill="#E2E8F0" stroke="#002452" strokeWidth="2.5" />
                    <rect x="142" y="75" width="10" height="75" fill="#E2E8F0" stroke="#002452" strokeWidth="2.5" />
                    <rect x="162" y="75" width="10" height="75" fill="#E2E8F0" stroke="#002452" strokeWidth="2.5" />
                    <rect x="182" y="75" width="10" height="75" fill="#E2E8F0" stroke="#002452" strokeWidth="2.5" />
                    {/* Bank Security Shield */}
                    <path d="M142,160 Q157.5,155 173,160 Q173,180 157.5,192 Q142,180 142,160 Z" fill="#22C55E" stroke="#002452" strokeWidth="2.5" />
                    <polyline points="150,172 155,178 166,166" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

                    {/* Building 3: Tech Tower (Purple) */}
                    <rect x="220" y="85" width="80" height="135" fill="#A855F7" stroke="#002452" strokeWidth="3.5" rx="3" />
                    <rect x="232" y="100" width="18" height="14" fill="#FEF08A" stroke="#002452" strokeWidth="2" />
                    <rect x="268" y="100" width="18" height="14" fill="#FEF08A" stroke="#002452" strokeWidth="2" />
                    <rect x="232" y="125" width="18" height="14" fill="#FFFFFF" stroke="#002452" strokeWidth="2" />
                    <rect x="268" y="125" width="18" height="14" fill="#FEF08A" stroke="#002452" strokeWidth="2" />
                    <line x1="260" y1="85" x2="260" y2="45" stroke="#002452" strokeWidth="4" />
                    <circle cx="260" cy="42" r="5" fill="#EF4444" stroke="#002452" strokeWidth="2.5" />
                    <path d="M248,35 A 15 15 0 0 1 272 35" fill="none" stroke="#FFDB45" strokeWidth="3" strokeLinecap="round" />

                    {/* Building 4: Townhouse (Orange) */}
                    <rect x="315" y="120" width="70" height="100" fill="#FB923C" stroke="#002452" strokeWidth="3.5" rx="3" />
                    <polygon points="310,120 350,90 390,120" fill="#EF4444" stroke="#002452" strokeWidth="3.5" />
                    <rect x="330" y="132" width="14" height="16" fill="#FEF08A" stroke="#002452" strokeWidth="2" />
                    <rect x="358" y="132" width="14" height="16" fill="#FEF08A" stroke="#002452" strokeWidth="2" />
                    <rect x="342" y="170" width="18" height="30" fill="#002452" />

                    {/* Street with Yellow Center Line */}
                    <rect x="0" y="215" width="460" height="45" fill="#475569" stroke="#002452" strokeWidth="3.5" />
                    <line x1="0" y1="237" x2="460" y2="237" stroke="#FFDB45" strokeWidth="5" strokeDasharray="18,12" />

                    {/* Detective Superhero Walking on Road */}
                    <g transform="translate(185, 175)">
                      <ellipse cx="25" cy="58" rx="28" ry="7" fill="rgba(0,0,0,0.3)" />
                      {/* Cape */}
                      <path d="M12,20 L-18,25 L-25,48 L8,42 Z" fill="#FFDB45" stroke="#002452" strokeWidth="3" />
                      {/* Body */}
                      <rect x="12" y="16" width="26" height="28" rx="4" fill="#002452" stroke="#002452" strokeWidth="3" />
                      <polygon points="25,22 30,29 25,36 20,29" fill="#FFDB45" stroke="#002452" strokeWidth="1.5" />
                      {/* Legs */}
                      <rect x="14" y="44" width="8" height="16" fill="#1E293B" stroke="#002452" strokeWidth="2.5" />
                      <rect x="28" y="44" width="8" height="16" fill="#1E293B" stroke="#002452" strokeWidth="2.5" />
                      {/* Head */}
                      <circle cx="25" cy="5" r="14" fill="#FED7AA" stroke="#002452" strokeWidth="3" />
                      <path d="M7,2 Q25,-8 43,2 L40,-5 Q25,-18 10,-5 Z" fill="#002452" stroke="#002452" strokeWidth="3" />
                      <line x1="4" y1="2" x2="46" y2="2" stroke="#FFDB45" strokeWidth="3" />
                      <circle cx="21" cy="5" r="2.5" fill="#002452" />
                      <circle cx="31" cy="5" r="2.5" fill="#002452" />
                      <path d="M21,11 Q25,16 30,11" fill="none" stroke="#002452" strokeWidth="2" strokeLinecap="round" />
                      {/* Magnifying Glass */}
                      <g transform="translate(38, 12)">
                        <line x1="0" y1="8" x2="16" y2="20" stroke="#002452" strokeWidth="4" strokeLinecap="round" />
                        <circle cx="18" cy="22" r="13" fill="#67E8F9" stroke="#002452" strokeWidth="3" fillOpacity="0.75" />
                        <path d="M10,18 A 8 8 0 0 1 24 16" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
                      </g>
                    </g>

                    {/* Comic Pop Badge: "5 DISTRICTS!" */}
                    <g transform="translate(18, 18) rotate(-7)">
                      <polygon points="45,0 58,18 78,14 74,34 94,40 78,52 86,72 66,70 58,90 42,76 26,88 24,68 4,64 16,48 4,32 24,30 22,10 40,18" fill="#EF4444" stroke="#002452" strokeWidth="3" />
                      <text x="48" y="44" fontFamily="Impact, sans-serif" fontSize="16" fontWeight="900" fill="#FFFFFF" textAnchor="middle">5</text>
                      <text x="48" y="58" fontFamily="Impact, sans-serif" fontSize="11" fontWeight="900" fill="#FFDB45" textAnchor="middle">DISTRICTS</text>
                    </g>

                    {/* Comic Speech Bubble */}
                    <g transform="translate(295, 30)">
                      <path d="M10,10 Q60,5 120,10 Q145,20 140,42 Q135,60 90,62 L75,76 L78,62 Q10,65 10,10 Z" fill="#FFFFFF" stroke="#002452" strokeWidth="3" />
                      <text x="75" y="40" fontFamily="Impact, sans-serif" fontSize="18" fontWeight="900" fill="#002452" textAnchor="middle">PATROL CITY!</text>
                    </g>
                  </svg>
                </div>

                <h3 className="text-3xl font-black text-[#002452] uppercase mb-2 tracking-tight">
                  EXPLORE THE CITY
                </h3>
                <p className="text-[#002452]/90 font-bold mb-6 text-sm sm:text-base leading-relaxed">
                  Walk the 5 districts: Banking, Shopping, Employment, Residential & Public Info. Face real fraud scenarios and train your reflexes.
                </p>
              </div>

              <button
                onClick={onStart}
                className="bg-[#002452] text-[#FFDB45] font-black text-lg uppercase px-8 py-4 rounded-full border-3 border-[#002452] shadow-[4px_4px_0_#002452] hover:scale-105 transition-transform cursor-pointer inline-flex items-center justify-center gap-2"
              >
                <span>ENTER THE CITY</span>
                <ArrowRight className="w-5 h-5 stroke-[3]" />
              </button>
            </div>

            {/* Quiz Card with Custom Comic Banner */}
            <div className="bg-white rounded-3xl border-4 border-[#FFDB45] p-6 sm:p-8 flex flex-col justify-between text-center shadow-[8px_8px_0_rgba(255,219,69,0.3)] group hover:scale-[1.01] transition-transform">
              <div>
                {/* Custom Comic Vector Banner: Test Your Skills */}
                <div className="w-full aspect-[16/9] rounded-2xl border-4 border-[#002452] shadow-[4px_4px_0_#002452] overflow-hidden bg-[#BAE6FD] relative mb-6">
                  <svg viewBox="0 0 460 260" className="w-full h-full select-none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <pattern id="quizDots" x="0" y="0" width="14" height="14" patternUnits="userSpaceOnUse">
                        <circle cx="3" cy="3" r="2" fill="#38BDF8" />
                      </pattern>
                      <linearGradient id="skyGrad2" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FEF08A" />
                        <stop offset="60%" stopColor="#BAE6FD" />
                        <stop offset="100%" stopColor="#67E8F9" />
                      </linearGradient>
                    </defs>

                    {/* Comic Halftone Background */}
                    <rect width="460" height="260" fill="url(#skyGrad2)" />
                    <rect width="460" height="260" fill="url(#quizDots)" opacity="0.45" />

                    {/* Ray Bursts */}
                    <polygon points="120,130 0,60 0,90" fill="#FFDB45" stroke="#002452" strokeWidth="2.5" />
                    <polygon points="120,130 20,220 50,250" fill="#FFDB45" stroke="#002452" strokeWidth="2.5" />
                    <polygon points="120,130 180,260 220,250" fill="#FFDB45" stroke="#002452" strokeWidth="2.5" />
                    <polygon points="120,130 70,0 110,0" fill="#FFDB45" stroke="#002452" strokeWidth="2.5" />

                    {/* Lightning Bolts */}
                    <polygon points="40,15 65,15 50,55 75,55 35,110 48,65 30,65" fill="#FFDB45" stroke="#002452" strokeWidth="3" />
                    <polygon points="420,15 445,15 430,55 455,55 415,110 428,65 410,65" fill="#FFDB45" stroke="#002452" strokeWidth="3" />

                    {/* Left: Giant 3D Bullseye Target */}
                    <g transform="translate(125, 130)">
                      <ellipse cx="6" cy="85" rx="75" ry="14" fill="rgba(0,0,0,0.25)" />
                      <circle cx="0" cy="0" r="82" fill="#EF4444" stroke="#002452" strokeWidth="4" />
                      <circle cx="0" cy="0" r="64" fill="#FFFFFF" stroke="#002452" strokeWidth="3.5" />
                      <circle cx="0" cy="0" r="46" fill="#EF4444" stroke="#002452" strokeWidth="3.5" />
                      <circle cx="0" cy="0" r="28" fill="#FFFFFF" stroke="#002452" strokeWidth="3" />
                      <circle cx="0" cy="0" r="14" fill="#FFDB45" stroke="#002452" strokeWidth="3" />

                      {/* Scam-Hunter Arrow Hit Dead Center */}
                      <line x1="-70" y1="-50" x2="0" y2="0" stroke="#002452" strokeWidth="6" strokeLinecap="round" />
                      <line x1="-70" y1="-50" x2="0" y2="0" stroke="#FFDB45" strokeWidth="3" strokeLinecap="round" />
                      <polygon points="-70,-50 -85,-65 -80,-52 -95,-58 -78,-40" fill="#EF4444" stroke="#002452" strokeWidth="2.5" />

                      {/* Spark Hits */}
                      <path d="M0,0 L12,-16 L18,-4 L28,-10 L22,6 L32,14 L16,16 L12,28 L0,16 L-10,26 L-8,12 L-24,8 L-12,-2 L-22,-14 L-6,-8 Z" fill="#FFDB45" stroke="#002452" strokeWidth="2" />
                    </g>

                    {/* Right: Phone with Fake SMS & Big Stamp */}
                    <g transform="translate(265, 30)">
                      <rect x="0" y="0" width="165" height="205" rx="24" fill="#1E293B" stroke="#002452" strokeWidth="4.5" />
                      <rect x="8" y="14" width="149" height="177" rx="16" fill="#FFFFFF" stroke="#002452" strokeWidth="3" />
                      <rect x="62" y="18" width="40" height="4" rx="2" fill="#002452" />
                      <rect x="16" y="32" width="133" height="22" rx="6" fill="#F1F5F9" />
                      <circle cx="28" cy="43" r="6" fill="#EF4444" />
                      <rect x="40" y="39" width="70" height="7" rx="3" fill="#64748B" />

                      {/* Fake SMS Chat Bubble */}
                      <rect x="18" y="62" width="130" height="60" rx="10" fill="#FEF08A" stroke="#002452" strokeWidth="2.5" />
                      <text x="26" y="80" fontFamily="sans-serif" fontSize="10" fontWeight="900" fill="#002452">⚠️ URGENT BANK ALERT:</text>
                      <text x="26" y="94" fontFamily="sans-serif" fontSize="8.5" fontWeight="700" fill="#002452">Account suspended!</text>
                      <text x="26" y="106" fontFamily="sans-serif" fontSize="8" fontWeight="700" fill="#2563EB">Click: http://bit.ly/bank-otp</text>

                      {/* Big Comic Rubber Stamp: "SCAM DETECTED!" */}
                      <g transform="translate(20, 115) rotate(-14)">
                        <rect x="0" y="0" width="130" height="34" rx="6" fill="#EF4444" stroke="#002452" strokeWidth="3" />
                        <text x="65" y="24" fontFamily="Impact, sans-serif" fontSize="15" fontWeight="900" fill="#FFFFFF" textAnchor="middle">SCAM DETECTED!</text>
                      </g>
                    </g>

                    {/* Floating Detective Badge */}
                    <g transform="translate(225, 160)">
                      <polygon points="25,0 48,15 48,45 25,60 2,45 2,15" fill="#FFDB45" stroke="#002452" strokeWidth="3" />
                      <polygon points="25,12 30,24 42,24 32,32 36,44 25,36 14,44 18,32 8,24 20,24" fill="#002452" />
                    </g>

                    {/* Comic Pop Badge: "BULLSEYE!" */}
                    <g transform="translate(30, 25) rotate(-10)">
                      <rect x="0" y="0" width="105" height="32" rx="16" fill="#22C55E" stroke="#002452" strokeWidth="3" />
                      <text x="52" y="22" fontFamily="Impact, sans-serif" fontSize="16" fontWeight="900" fill="#FFFFFF" textAnchor="middle">🎯 BULLSEYE!</text>
                    </g>
                  </svg>
                </div>

                <h3 className="text-3xl font-black text-[#002452] uppercase mb-2 tracking-tight">
                  TEST YOUR SKILLS
                </h3>
                <p className="text-[#002452]/90 font-bold mb-6 text-sm sm:text-base leading-relaxed">
                  Take the scam-savvy pre-assessment quiz. Spot your blind spots, earn your detective rank, and get personalized recommendations.
                </p>
              </div>

              <button
                onClick={onTakeQuiz || onStart}
                className="bg-[#FFDB45] text-[#002452] font-black text-lg uppercase px-8 py-4 rounded-full border-4 border-[#002452] shadow-[4px_4px_0_#002452] hover:scale-105 transition-transform cursor-pointer inline-flex items-center justify-center gap-2"
              >
                <span>TAKE THE QUIZ</span>
                <ArrowRight className="w-5 h-5 stroke-[3]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: FOOTER STRIP */}
      <footer className="bg-[#FFDB45] py-6 px-6 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t-4 border-[#002452]">
        <div
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="cursor-pointer select-none group"
          title="ScamPatrol — Return to top"
        >
          <ScamPatrolLogo size="sm" variant="dark" />
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={onOpenAdmin}
            className="text-xs font-black text-[#002452]/70 hover:text-[#002452] uppercase transition cursor-pointer"
          >
            Admin Panel
          </button>
          <span className="text-xs font-bold text-[#002452]/60">
            Building a Scam-Proof Community
          </span>
        </div>
      </footer>
    </div>
  );
};
