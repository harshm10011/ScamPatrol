import React from 'react';

interface Props {
  onTakeQuiz?: () => void;
}

export const ComicActionPanels: React.FC<Props> = ({ onTakeQuiz }) => {
  return (
    <section className="bg-[#FFF9ED] py-20 px-6 border-b-4 border-[#002452] relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-block bg-[#FFDB45] text-[#002452] border-2 border-[#002452] px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest shadow-[2px_2px_0_#002452] mb-3">
            🛡️ Official Defense Playbook
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#002452] uppercase tracking-tight leading-none mb-4">
            6 SIGNS OF A SCAM
          </h2>
          <p className="text-lg sm:text-xl font-bold text-[#002452]/80 max-w-2xl mx-auto">
            And the power moves Scam Slayers use every day to protect their money and privacy.
          </p>
        </div>

        {/* 6 Comic Action Cards (3 columns x 2 rows matching reference) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">

          {/* CARD 1: BLOCK! */}
          <div className="flex flex-col group cursor-default">
            {/* Illustrated Top Comic Box */}
            <div className="w-full aspect-[4/3] rounded-3xl border-4 border-[#002452] shadow-[6px_6px_0_#002452] overflow-hidden bg-[#FEF08A] relative flex items-center justify-center group-hover:scale-102 transition-transform">
              <svg viewBox="0 0 320 240" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                {/* Comic background dots */}
                <defs>
                  <pattern id="dots1" x="0" y="0" width="12" height="12" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1.5" fill="#FACC15" />
                  </pattern>
                </defs>
                <rect width="320" height="240" fill="#FEF08A" />
                <rect width="320" height="240" fill="url(#dots1)" opacity="0.6" />

                {/* Comic burst cloud left */}
                <path d="M-10,120 Q10,70 50,85 Q80,60 110,95 Q140,80 130,130 Q120,170 80,180 Q30,195 -10,160 Z" fill="#FFFFFF" stroke="#002452" strokeWidth="4" />
                <path d="M220,50 Q250,20 280,45 Q310,30 325,70 Q340,110 300,130 Q270,140 240,110 Z" fill="#FFFFFF" stroke="#002452" strokeWidth="4" />

                {/* Speed burst rays */}
                <path d="M120,20 L135,50 L110,40 Z" fill="#FFDB45" stroke="#002452" strokeWidth="2.5" />
                <path d="M210,30 L195,55 L215,60 Z" fill="#FFDB45" stroke="#002452" strokeWidth="2.5" />
                <path d="M80,150 L60,170 L85,175 Z" fill="#FFDB45" stroke="#002452" strokeWidth="2.5" />

                {/* Smartphone casing */}
                <g transform="translate(130, 45) rotate(-10)">
                  {/* Phone body */}
                  <rect x="0" y="0" width="84" height="145" rx="18" fill="#1D4ED8" stroke="#002452" strokeWidth="4.5" />
                  {/* Screen */}
                  <rect x="6" y="10" width="72" height="125" rx="12" fill="#FFFFFF" stroke="#002452" strokeWidth="3" />
                  {/* Speaker slot */}
                  <rect x="30" y="14" width="24" height="4" rx="2" fill="#002452" />
                  {/* Burglar avatar on screen */}
                  <circle cx="42" cy="52" r="18" fill="#002452" />
                  {/* Burglar white eye mask */}
                  <ellipse cx="42" cy="52" rx="14" ry="5" fill="#FFFFFF" />
                  <circle cx="36" cy="52" r="2.5" fill="#002452" />
                  <circle cx="48" cy="52" r="2.5" fill="#002452" />
                  {/* Red alert text */}
                  <rect x="18" y="78" width="48" height="6" rx="3" fill="#EF4444" />
                  {/* Call accept / decline buttons */}
                  <circle cx="26" cy="110" r="10" fill="#22C55E" stroke="#002452" strokeWidth="2.5" />
                  <circle cx="58" cy="110" r="10" fill="#EF4444" stroke="#002452" strokeWidth="2.5" />
                </g>

                {/* Bold Comic "BLOCK!" text banner */}
                <g transform="translate(25, 45) rotate(-6)">
                  <text x="5" y="45" fontFamily="Impact, sans-serif" fontSize="52" fontWeight="900" fill="#002452">BLOCK!</text>
                  <text x="0" y="40" fontFamily="Impact, sans-serif" fontSize="52" fontWeight="900" fill="#FFFFFF" stroke="#002452" strokeWidth="3.5">BLOCK!</text>
                </g>
              </svg>
            </div>
            {/* Typography Below */}
            <div className="mt-4">
              <h3 className="text-2xl font-black text-[#002452] uppercase tracking-tight">
                Block the contact!
              </h3>
              <p className="text-base sm:text-lg font-bold text-[#002452]/90 mt-1 leading-snug">
                When they ask you to open a link.
              </p>
            </div>
          </div>

          {/* CARD 2: HANG UP! */}
          <div className="flex flex-col group cursor-default">
            {/* Illustrated Top Comic Box */}
            <div className="w-full aspect-[4/3] rounded-3xl border-4 border-[#002452] shadow-[6px_6px_0_#002452] overflow-hidden bg-[#FCA5A5] relative flex items-center justify-center group-hover:scale-102 transition-transform">
              <svg viewBox="0 0 320 240" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <rect width="320" height="240" fill="#FCA5A5" />
                {/* Red explosion starburst */}
                <polygon points="160,20 185,80 250,55 215,115 290,130 220,165 260,225 180,195 150,250 120,190 40,220 80,160 10,120 85,105 50,45 115,75" fill="#EF4444" stroke="#002452" strokeWidth="4" />

                {/* Hand and Telephone receiver slamming down */}
                <g transform="translate(90, 40)">
                  {/* Telephone base */}
                  <path d="M20,140 L120,140 L130,170 L10,170 Z" fill="#0284C7" stroke="#002452" strokeWidth="4" />
                  {/* Telephone cord */}
                  <path d="M120,155 Q145,170 135,190 Q120,200 140,215" fill="none" stroke="#002452" strokeWidth="3.5" strokeDasharray="3 3" />
                  {/* Hand holding receiver */}
                  <g transform="rotate(-15, 70, 70)">
                    {/* Receiver */}
                    <rect x="25" y="45" width="90" height="26" rx="10" fill="#0284C7" stroke="#002452" strokeWidth="4" />
                    <circle cx="35" cy="58" r="22" fill="#0369A1" stroke="#002452" strokeWidth="4" />
                    <circle cx="105" cy="58" r="22" fill="#0369A1" stroke="#002452" strokeWidth="4" />
                    {/* Comic slam lines */}
                    <line x1="15" y1="90" x2="35" y2="78" stroke="#FFDB45" strokeWidth="4" strokeLinecap="round" />
                    <line x1="125" y1="90" x2="105" y2="78" stroke="#FFDB45" strokeWidth="4" strokeLinecap="round" />
                  </g>
                </g>

                {/* Comic "HANG UP!" 3D text */}
                <g transform="translate(70, 160)">
                  <text x="4" y="44" fontFamily="Impact, sans-serif" fontSize="48" fontWeight="900" fill="#002452">HANG UP!</text>
                  <text x="0" y="40" fontFamily="Impact, sans-serif" fontSize="48" fontWeight="900" fill="#FFFFFF" stroke="#002452" strokeWidth="3.5">HANG UP!</text>
                </g>
              </svg>
            </div>
            {/* Typography Below */}
            <div className="mt-4">
              <h3 className="text-2xl font-black text-[#002452] uppercase tracking-tight">
                Hang up!
              </h3>
              <p className="text-base sm:text-lg font-bold text-[#002452]/90 mt-1 leading-snug">
                When they ask you to keep it a secret.
              </p>
            </div>
          </div>

          {/* CARD 3: DELETE! */}
          <div className="flex flex-col group cursor-default">
            {/* Illustrated Top Comic Box */}
            <div className="w-full aspect-[4/3] rounded-3xl border-4 border-[#002452] shadow-[6px_6px_0_#002452] overflow-hidden bg-[#93C5FD] relative flex items-center justify-center group-hover:scale-102 transition-transform">
              <svg viewBox="0 0 320 240" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="dots3" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1.5" fill="#60A5FA" />
                  </pattern>
                </defs>
                <rect width="320" height="240" fill="#93C5FD" />
                <rect width="320" height="240" fill="url(#dots3)" opacity="0.6" />

                {/* Burning letter envelope */}
                <g transform="translate(95, 60) rotate(8)">
                  {/* Comic orange flames */}
                  <path d="M20,20 Q40,-30 65,10 Q85,-40 105,5 Q120,-20 135,30 Q150,0 145,50 L5,50 Z" fill="#F97316" stroke="#002452" strokeWidth="4" />
                  <path d="M35,25 Q50,-15 70,15 Q90,-20 100,10 Q115,-5 125,35 L20,35 Z" fill="#FBBF24" stroke="#002452" strokeWidth="2.5" />

                  {/* Envelope Base */}
                  <rect x="10" y="30" width="125" height="85" rx="6" fill="#FFFFFF" stroke="#002452" strokeWidth="4" />
                  {/* Flap lines */}
                  <path d="M10,30 L72,75 L135,30" fill="none" stroke="#002452" strokeWidth="3.5" />
                  <path d="M10,115 L50,70" fill="none" stroke="#002452" strokeWidth="2.5" />
                  <path d="M135,115 L95,70" fill="none" stroke="#002452" strokeWidth="2.5" />
                </g>

                {/* Comic "DELETE!" Text */}
                <g transform="translate(35, 45) rotate(-8)">
                  <text x="4" y="44" fontFamily="Impact, sans-serif" fontSize="52" fontWeight="900" fill="#002452">DELETE!</text>
                  <text x="0" y="40" fontFamily="Impact, sans-serif" fontSize="52" fontWeight="900" fill="#FFFFFF" stroke="#002452" strokeWidth="3.5">DELETE!</text>
                </g>
              </svg>
            </div>
            {/* Typography Below */}
            <div className="mt-4">
              <h3 className="text-2xl font-black text-[#002452] uppercase tracking-tight">
                Hit delete!
              </h3>
              <p className="text-base sm:text-lg font-bold text-[#002452]/90 mt-1 leading-snug">
                When they send an attachment.
              </p>
            </div>
          </div>

          {/* CARD 4: IGNORE! */}
          <div className="flex flex-col group cursor-default">
            {/* Illustrated Top Comic Box */}
            <div className="w-full aspect-[4/3] rounded-3xl border-4 border-[#002452] shadow-[6px_6px_0_#002452] overflow-hidden bg-[#86EFAC] relative flex items-center justify-center group-hover:scale-102 transition-transform">
              <svg viewBox="0 0 320 240" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="dots4" x="0" y="0" width="12" height="12" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1.5" fill="#4ADE80" />
                  </pattern>
                </defs>
                <rect width="320" height="240" fill="#86EFAC" />
                <rect width="320" height="240" fill="url(#dots4)" opacity="0.6" />

                {/* Comic jagged speech bubble with "PIN?" crossed out */}
                <g transform="translate(45, 30)">
                  <polygon points="10,20 40,5 90,15 140,5 170,25 180,75 160,110 120,125 70,115 50,145 40,115 10,95 -5,55" fill="#FFFFFF" stroke="#002452" strokeWidth="4.5" />
                  {/* PIN? Text */}
                  <text x="45" y="75" fontFamily="Impact, sans-serif" fontSize="48" fontWeight="900" fill="#002452">PIN?</text>
                  {/* Red cancel line */}
                  <line x1="30" y1="35" x2="145" y2="85" stroke="#EF4444" strokeWidth="6" strokeLinecap="round" />
                </g>

                {/* Comic "IGNORE!" Text Banner */}
                <g transform="translate(100, 150) rotate(-4)">
                  <text x="4" y="44" fontFamily="Impact, sans-serif" fontSize="50" fontWeight="900" fill="#002452">IGNORE!</text>
                  <text x="0" y="40" fontFamily="Impact, sans-serif" fontSize="50" fontWeight="900" fill="#FFFFFF" stroke="#002452" strokeWidth="3.5">IGNORE!</text>
                </g>
              </svg>
            </div>
            {/* Typography Below */}
            <div className="mt-4">
              <h3 className="text-2xl font-black text-[#002452] uppercase tracking-tight">
                Ignore!
              </h3>
              <p className="text-base sm:text-lg font-bold text-[#002452]/90 mt-1 leading-snug">
                When they request personal info like PINs, passwords or OTPs.
              </p>
            </div>
          </div>

          {/* CARD 5: REPORT! */}
          <div className="flex flex-col group cursor-default">
            {/* Illustrated Top Comic Box */}
            <div className="w-full aspect-[4/3] rounded-3xl border-4 border-[#002452] shadow-[6px_6px_0_#002452] overflow-hidden bg-[#E0F2FE] relative flex items-center justify-center group-hover:scale-102 transition-transform">
              <svg viewBox="0 0 320 240" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <rect width="320" height="240" fill="#E0F2FE" />
                {/* Computer Screen */}
                <g transform="translate(55, 30)">
                  {/* Monitor frame */}
                  <rect x="0" y="0" width="210" height="135" rx="12" fill="#FFFFFF" stroke="#002452" strokeWidth="4.5" />
                  {/* Top browser bar */}
                  <rect x="0" y="0" width="210" height="25" rx="10" fill="#FFDB45" stroke="#002452" strokeWidth="4" />
                  <circle cx="15" cy="12" r="4" fill="#EF4444" stroke="#002452" strokeWidth="1.5" />
                  <circle cx="28" cy="12" r="4" fill="#F59E0B" stroke="#002452" strokeWidth="1.5" />
                  <circle cx="41" cy="12" r="4" fill="#10B981" stroke="#002452" strokeWidth="1.5" />
                  {/* Phishing Email Warning inside */}
                  <circle cx="35" cy="60" r="14" fill="#002452" />
                  <rect x="58" y="50" width="90" height="8" rx="4" fill="#EF4444" />
                  <rect x="58" y="65" width="70" height="6" rx="3" fill="#94A3B8" />
                  {/* Stand */}
                  <rect x="90" y="135" width="30" height="25" fill="#CBD5E1" stroke="#002452" strokeWidth="3.5" />
                  <ellipse cx="105" cy="160" rx="40" ry="10" fill="#94A3B8" stroke="#002452" strokeWidth="3.5" />

                  {/* Yellow Exclamation Badge */}
                  <g transform="translate(145, 75)">
                    <polygon points="20,0 40,35 0,35" fill="#FFDB45" stroke="#002452" strokeWidth="3" />
                    <text x="16" y="28" fontFamily="Impact, sans-serif" fontSize="22" fontWeight="900" fill="#002452">!</text>
                  </g>
                  {/* Mouse Click Cursor */}
                  <path d="M185,100 L185,120 L192,114 L202,125 L208,121 L198,110 L206,108 Z" fill="#FFFFFF" stroke="#002452" strokeWidth="2.5" />
                </g>

                {/* Comic "REPORT!" Text */}
                <g transform="translate(60, 20)">
                  <text x="3" y="43" fontFamily="Impact, sans-serif" fontSize="48" fontWeight="900" fill="#002452">REPORT!</text>
                  <text x="0" y="40" fontFamily="Impact, sans-serif" fontSize="48" fontWeight="900" fill="#38BDF8" stroke="#002452" strokeWidth="3.5">REPORT!</text>
                </g>
              </svg>
            </div>
            {/* Typography Below */}
            <div className="mt-4">
              <h3 className="text-2xl font-black text-[#002452] uppercase tracking-tight">
                Report!
              </h3>
              <p className="text-base sm:text-lg font-bold text-[#002452]/90 mt-1 leading-snug">
                When they pressure you to log into, or send money with apps.
              </p>
            </div>
          </div>

          {/* CARD 6: VERIFY FIRST! */}
          <div className="flex flex-col group cursor-default">
            {/* Illustrated Top Comic Box */}
            <div className="w-full aspect-[4/3] rounded-3xl border-4 border-[#002452] shadow-[6px_6px_0_#002452] overflow-hidden bg-[#FEF08A] relative flex items-center justify-center group-hover:scale-102 transition-transform">
              <svg viewBox="0 0 320 240" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <rect width="320" height="240" fill="#FEF08A" />

                {/* Radiating comic gold speed lines */}
                <g stroke="#F59E0B" strokeWidth="4">
                  <line x1="20" y1="20" x2="160" y2="120" />
                  <line x1="10" y1="120" x2="160" y2="120" />
                  <line x1="40" y1="200" x2="160" y2="120" />
                  <line x1="100" y1="20" x2="160" y2="120" />
                  <line x1="80" y1="220" x2="160" y2="120" />
                </g>

                {/* Sturdy Superhero Shield */}
                <g transform="translate(160, 45)">
                  {/* Outer Shield (Red) */}
                  <path d="M0,0 Q60,10 80,40 Q75,105 0,145 Q-75,105 -80,40 Q-60,10 0,0 Z" fill="#EF4444" stroke="#002452" strokeWidth="5" />
                  {/* Inner Shield (Gold) */}
                  <path d="M0,15 Q45,22 60,45 Q55,95 0,128 Q-55,95 -60,45 Q-45,22 0,15 Z" fill="#FFDB45" stroke="#002452" strokeWidth="3" />
                  {/* Shield Checkmark */}
                  <path d="M-22,60 L-6,78 L26,40" fill="none" stroke="#002452" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
                </g>

                {/* Lightning Bolt Deflecting */}
                <polygon points="60,60 110,85 85,95 130,125 70,110 90,95" fill="#FFFFFF" stroke="#002452" strokeWidth="3" />

                {/* Comic "VERIFY!" Text */}
                <g transform="translate(20, 165) rotate(-5)">
                  <text x="4" y="44" fontFamily="Impact, sans-serif" fontSize="50" fontWeight="900" fill="#002452">VERIFY!</text>
                  <text x="0" y="40" fontFamily="Impact, sans-serif" fontSize="50" fontWeight="900" fill="#FFFFFF" stroke="#002452" strokeWidth="3.5">VERIFY!</text>
                </g>
              </svg>
            </div>
            {/* Typography Below */}
            <div className="mt-4">
              <h3 className="text-2xl font-black text-[#002452] uppercase tracking-tight">
                Verify first!
              </h3>
              <p className="text-base sm:text-lg font-bold text-[#002452]/90 mt-1 leading-snug">
                When they ask you to click, pay or respond urgently.
              </p>
            </div>
          </div>
        </div>

        {/* Floating Test Your Scam Skills Quiz Pill (Bottom Right matching reference) */}
        {onTakeQuiz && (
          <div className="mt-14 flex justify-end">
            <button
              onClick={onTakeQuiz}
              className="bg-white hover:bg-[#FFDB45] text-[#002452] border-4 border-[#002452] shadow-[6px_6px_0_#002452] hover:shadow-[2px_2px_0_#002452] hover:translate-x-1 hover:translate-y-1 rounded-full px-8 py-4 flex items-center gap-3 transition-all cursor-pointer group"
            >
              <span className="text-sm font-bold text-[#002452]/80">
                Test your scam skills.
              </span>
              <span className="text-base font-black uppercase text-[#002452] group-hover:underline flex items-center gap-1">
                TAKE THE QUIZ →
              </span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ComicActionPanels;
