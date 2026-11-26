import React from 'react';
import { District, Scenario } from '../types';
import { X, ShieldAlert, Play, Building2, AlertTriangle, ArrowRight } from 'lucide-react';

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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in">
      <div className="relative max-w-2xl w-full bg-slate-900 border border-sky-500/30 rounded-3xl shadow-2xl p-6 md:p-8 overflow-hidden">
        {/* Background glow */}
        <div
          className="absolute -top-24 -right-24 w-60 h-60 rounded-full blur-3xl opacity-20 pointer-events-none"
          style={{ backgroundColor: district.primary_color }}
        />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* District Header */}
        <div className="flex items-center gap-3 mb-3">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center text-slate-950 font-bold"
            style={{ backgroundColor: district.primary_color }}
          >
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-sky-400">
              DISTRICT ZONE
            </span>
            <h2 className="text-xl md:text-2xl font-extrabold text-white">{district.name}</h2>
          </div>
        </div>

        <p className="text-sm text-slate-300 mb-6 leading-relaxed">{district.description}</p>

        {/* District Buildings List */}
        <div className="mb-6">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
            <Building2 className="w-4 h-4 text-cyber-blue" />
            Key Buildings & Installations
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {district.buildings.map((b) => (
              <div key={b.id} className="p-3 rounded-xl bg-slate-850/80 border border-slate-750">
                <div className="text-xs font-bold text-white mb-0.5">{b.name}</div>
                <div className="text-[11px] text-slate-400">{b.role}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Available Scenarios */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 text-cyber-amber" />
            Active Cyber Threat Simulations
          </h4>

          {matchingScenarios.length === 0 ? (
            <div className="p-4 rounded-xl bg-slate-850 border border-slate-750 text-center text-xs text-slate-400">
              No active threat incidents currently reported in this district. Check other zones!
            </div>
          ) : (
            <div className="space-y-3">
              {matchingScenarios.map((scen) => (
                <div
                  key={scen.id}
                  className="p-4 rounded-2xl bg-slate-850/90 border border-sky-500/20 hover:border-sky-400/40 transition flex items-center justify-between gap-4 flex-wrap"
                >
                  <div className="max-w-md">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-amber-500/15 text-amber-400 border border-amber-500/30">
                        {scen.base_difficulty}
                      </span>
                      <h5 className="font-bold text-sm text-white">{scen.title}</h5>
                    </div>
                    <p className="text-xs text-slate-300 line-clamp-2">{scen.description}</p>
                  </div>

                  <button
                    onClick={() => onLaunchScenario(scen)}
                    className="px-4 py-2.5 rounded-xl font-bold text-xs bg-cyber-teal hover:bg-emerald-400 text-slate-950 transition shadow-teal-glow flex items-center gap-1.5"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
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
