import React, { useState } from 'react';
import { useRive, Layout, Fit, Alignment } from '@rive-app/react-canvas';
import { Sparkles, Maximize2, ShieldAlert, Layers } from 'lucide-react';
import { District, Scenario } from '../types';

interface Props {
  districts: District[];
  scenarios: Scenario[];
  onSelectDistrict: (district: District) => void;
  onLaunchScenario: (scenario: Scenario) => void;
}

export const RiveCityMap: React.FC<Props> = ({
  districts,
  scenarios,
  onSelectDistrict,
  onLaunchScenario,
}) => {
  const [selectedArtboard, setSelectedArtboard] = useState<'CyberScamCityMap' | 'ScamAlertBadge'>('CyberScamCityMap');
  const [hoveredDistrict, setHoveredDistrict] = useState<string | null>(null);

  const { RiveComponent } = useRive({
    src: '/city_map.riv',
    artboard: selectedArtboard,
    stateMachines: selectedArtboard === 'CyberScamCityMap' ? 'CityMapStateMachine' : 'ScamAlertStateMachine',
    autoplay: true,
    layout: new Layout({
      fit: Fit.Contain,
      alignment: Alignment.Center,
    }),
  });

  const handleDistrictClick = (districtName: string) => {
    const match = districts.find(
      (d) => d.name.toLowerCase().includes(districtName.toLowerCase())
    );
    if (match) {
      onSelectDistrict(match);
    }
  };

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Rive Artboard Selector Header */}
      <div className="flex items-center justify-between bg-white border-4 border-[#002452] rounded-2xl px-6 py-3 shadow-[4px_4px_0_#002452] flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-[#FFDB45] border-2 border-[#002452] flex items-center justify-center font-black text-sm">
            🎨
          </div>
          <div>
            <div className="text-xs font-black uppercase text-[#002452]">Rive Vector Engine (Active)</div>
            <div className="text-[11px] font-bold text-[#002452]/70">Directly rendered from your synced Rive Editor file</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSelectedArtboard('CyberScamCityMap')}
            className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider border-2 border-[#002452] transition cursor-pointer ${
              selectedArtboard === 'CyberScamCityMap'
                ? 'bg-[#FFDB45] text-[#002452] shadow-[2px_2px_0_#002452]'
                : 'bg-white text-[#002452] hover:bg-[#FFDB45]/30'
            }`}
          >
            🏙️ Full City Map Artboard
          </button>
          <button
            onClick={() => setSelectedArtboard('ScamAlertBadge')}
            className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider border-2 border-[#002452] transition cursor-pointer ${
              selectedArtboard === 'ScamAlertBadge'
                ? 'bg-[#FFDB45] text-[#002452] shadow-[2px_2px_0_#002452]'
                : 'bg-white text-[#002452] hover:bg-[#FFDB45]/30'
            }`}
          >
            🚨 Scam Alert Badge
          </button>
        </div>
      </div>

      {/* Rive Canvas Display */}
      <div className="relative w-full h-[580px] md:h-[680px] bg-[#87CEEB] rounded-3xl border-4 border-[#002452] shadow-[8px_8px_0_#002452] overflow-hidden group">
        <RiveComponent className="w-full h-full block" />

        {/* Interactive District Quick-Action Buttons overlaid on Rive view */}
        {selectedArtboard === 'CyberScamCityMap' && (
          <div className="absolute bottom-5 left-5 right-5 flex items-center justify-center gap-3 flex-wrap pointer-events-auto">
            {[
              { id: 'banking', name: 'Banking District', icon: '🏛️', color: 'bg-white' },
              { id: 'shopping', name: 'Shopping Bazaar', icon: '🛍️', color: 'bg-white' },
              { id: 'employment', name: 'Tech Tower', icon: '🏢', color: 'bg-white' },
              { id: 'residential', name: 'Residential Palms', icon: '🏡', color: 'bg-white' },
              { id: 'public', name: 'Cyber Police HQ', icon: '🚨', color: 'bg-white' },
            ].map((dist) => (
              <button
                key={dist.id}
                onClick={() => handleDistrictClick(dist.id)}
                className="bg-white hover:bg-[#FFDB45] text-[#002452] border-3 border-[#002452] rounded-2xl px-4 py-2 font-black text-xs uppercase tracking-wider shadow-[3px_3px_0_#002452] transition hover:translate-x-0.5 hover:translate-y-0.5 flex items-center gap-2 cursor-pointer"
              >
                <span>{dist.icon}</span>
                <span>{dist.name}</span>
              </button>
            ))}
          </div>
        )}

        {/* Live Rive Badge */}
        <div className="absolute top-4 left-4 bg-[#002452] text-[#FFDB45] border-2 border-[#FFDB45] rounded-full px-3 py-1 text-[11px] font-black uppercase tracking-widest shadow-[2px_2px_0_#002452] pointer-events-none flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Rive State Machine: Active</span>
        </div>
      </div>
    </div>
  );
};
