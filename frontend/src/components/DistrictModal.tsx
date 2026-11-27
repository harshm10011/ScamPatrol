import React from 'react';
import { District, Scenario } from '../types';
import { X, ShieldAlert, Play, Building2 } from 'lucide-react';

interface Props {
  district: District;
  scenarios: Scenario[];
  onClose: () => void;
  onLaunchScenario: (scenario: Scenario) => void;
}

export const DistrictModal: React.FC<Props> = ({
  district,
  scenarios,
  onClose,
  onLaunchScenario,
}) => {
  const matchingScenarios = scenarios.filter((s) => s.district_id === district.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm select-none">
      <div className="relative max-w-2xl w-full bg-white border-4 border-[#002452] rounded-3xl shadow-[10px_10px_0_#002452] text-[#002452] p-6 md:p-8 overflow-hidden max-h-[92vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white hover:bg-red-500 hover:text-white text-[#002452] border-2 border-[#002452] shadow-[2px_2px_0_#002452] flex items-center justify-center transition font-black cursor-pointer"
        >
          <X className="w-4 h-4 stroke-[3]" />
        </button>

        {/* District Header */}
        <div className="flex items-center gap-3.5 mb-3">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-black border-3 border-[#002452] shadow-[3px_3px_0_#002452]"
            style={{ backgroundColor: district.primary_color }}
          >
            <Building2 className="w-7 h-7 stroke-[2.8]" />
          </div>
          <div>
            <div className="inline-block bg-[#FFDB45] text-[#002452] border-2 border-[#002452] px-3 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider mb-1 shadow-[2px_2px_0_#002452]">
              Active District Zone
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-[#002452] uppercase tracking-tight">
              {district.name}
            </h2>
          </div>
        </div>

        <p className="text-sm font-bold text-[#002452]/80 mb-6 leading-relaxed">
          {district.description}
        </p>

        {/* District Buildings List */}
        <div className="mb-6">
          <h4 className="text-xs font-black uppercase tracking-wider text-[#002452] mb-3 flex items-center gap-1.5">
            <span>🏛️</span>
            <span>Key Buildings & Hotspots</span>
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {district.buildings.map((b) => (
              <div
                key={b.id}
                className="p-3.5 rounded-2xl bg-[#FFF9ED] border-2 border-[#002452] shadow-[2px_2px_0_#002452]"
              >
                <div className="text-xs font-black text-[#002452] mb-0.5 uppercase tracking-wide">{b.name}</div>
                <div className="text-[11px] font-bold text-[#002452]/70">{b.role}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Available Threat Scenarios */}
        <div>
          <h4 className="text-xs font-black uppercase tracking-wider text-[#002452] mb-3 flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 text-red-500 stroke-[2.8]" />
            <span>Active Scam Missions in This District</span>
          </h4>

          {matchingScenarios.length === 0 ? (
            <div className="p-6 rounded-2xl bg-[#FFF9ED] border-2 border-[#002452] text-center text-xs font-bold text-[#002452]/70">
              No active threat incidents currently reported in this district. Check other zones!
            </div>
          ) : (
            <div className="space-y-3">
              {matchingScenarios.map((scen) => (
                <div
                  key={scen.id}
                  className="p-4 rounded-2xl bg-[#FFF9ED] border-2 border-[#002452] shadow-[3px_3px_0_#002452] flex items-center justify-between gap-4 flex-wrap"
                >
                  <div className="max-w-md space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-[#FFDB45] text-[#002452] border border-[#002452] uppercase">
                        {scen.base_difficulty}
                      </span>
                      <h5 className="font-black text-sm text-[#002452] uppercase tracking-wide">{scen.title}</h5>
                    </div>
                    <p className="text-xs font-bold text-[#002452]/80 line-clamp-2">{scen.description}</p>
                  </div>

                  <button
                    onClick={() => onLaunchScenario(scen)}
                    className="px-5 py-2.5 rounded-full font-black text-xs uppercase tracking-wider bg-[#002452] text-[#FFDB45] hover:bg-[#FFDB45] hover:text-[#002452] border-2 border-[#002452] shadow-[3px_3px_0_#002452] transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current stroke-none" />
                    <span>Investigate</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
