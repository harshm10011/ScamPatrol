import React, { useEffect, useState } from 'react';
import { api } from './api/client';
import { Participant, GameSession, District, Scenario, ScenarioVariant, Choice, DecisionResult } from './types';
import { CityHUD } from './components/CityHUD';
import { LandingScreen } from './components/LandingScreen';
import { ConsentScreen } from './components/ConsentScreen';
import { PreTestScreen } from './components/PreTestScreen';
import { IsometricCityCanvas } from './game/IsometricCityCanvas';
import { DistrictModal } from './components/DistrictModal';
import { ScenarioSimulationModal } from './components/ScenarioSimulationModal';
import { FeedbackModal } from './components/FeedbackModal';
import { PlayerDashboard } from './components/PlayerDashboard';
import { BadgeModal } from './components/BadgeModal';
import { PostTestScreen } from './components/PostTestScreen';
import { AdminDashboard } from './components/AdminDashboard';
import { Target } from 'lucide-react';

export const App: React.FC = () => {
  // Navigation State
  const [currentScreen, setCurrentScreen] = useState<string>('LANDING'); // LANDING, CONSENT, PRE_TEST, CITY, DASHBOARD, POST_TEST, ADMIN
  const [participant, setParticipant] = useState<Participant | null>(null);
  const [session, setSession] = useState<GameSession | null>(null);
  const [districts, setDistricts] = useState<District[]>([]);
  const [scenarios, setScenarios] = useState<Scenario[]>([]);

  // Active Modals & Scenarios
  const [activeDistrict, setActiveDistrict] = useState<District | null>(null);
  const [activeVariant, setActiveVariant] = useState<ScenarioVariant | null>(null);
  const [feedbackResult, setFeedbackResult] = useState<DecisionResult | null>(null);
  const [showBadges, setShowBadges] = useState(false);
  const [recommendedCategory, setRecommendedCategory] = useState<string | undefined>(undefined);

  // Initialize Data
  useEffect(() => {
    Promise.all([api.getDistricts(), api.getScenarios()]).then(([dList, sList]) => {
      setDistricts(dList);
      setScenarios(sList);
    });
  }, []);

  // Handler: Start from Landing
  const handleStartLanding = () => {
    setCurrentScreen('CONSENT');
  };

  // Handler: Consent completed -> generate Participant & Session
  const handleConsentComplete = async () => {
    const p = await api.createParticipant(true);
    const s = await api.startSession(p.id);
    setParticipant(p);
    setSession(s);
    setCurrentScreen('PRE_TEST');
  };

  // Handler: Pre-Test completed -> Go to City
  const handlePreTestComplete = () => {
    setCurrentScreen('CITY');
    fetchAdaptiveRecommendation();
  };

  // Adaptive recommendation helper
  const fetchAdaptiveRecommendation = async () => {
    if (!participant) return;
    try {
      const rec = await api.getAdaptiveNext(participant.id);
      setRecommendedCategory(rec.category);
    } catch (e) {
      // Ignore initial lookup if no attempts
    }
  };

  // Handler: District click
  const handleSelectDistrict = (district: District) => {
    setActiveDistrict(district);
  };

  // Handler: Launch Scenario from District
  const handleLaunchScenario = (scen: Scenario) => {
    setActiveDistrict(null);
    if (scen.variants && scen.variants.length > 0) {
      setActiveVariant(scen.variants[0]);
    }
  };

  // Handler: Launch Adaptive Training
  const handleLaunchAdaptive = async () => {
    if (!participant) return;
    const rec = await api.getAdaptiveNext(participant.id);
    setActiveVariant(rec.variant);
    setCurrentScreen('CITY');
  };

  // Handler: Decision Choice submission
  const handleSelectChoice = async (choice: Choice, responseTimeMs: number) => {
    if (!session || !activeVariant) return;
    const res = await api.submitDecision(session.id, activeVariant.id, choice.id, responseTimeMs);

    // Update session stats
    setSession((prev) =>
      prev
        ? {
            ...prev,
            total_score: res.new_total_score,
            current_streak: res.current_streak,
            best_streak: Math.max(prev.best_streak, res.current_streak),
            scenarios_completed: prev.scenarios_completed + 1,
          }
        : null
    );

    setActiveVariant(null);
    setFeedbackResult(res);
  };

  // Handler: Feedback Continue
  const handleFeedbackContinue = () => {
    setFeedbackResult(null);
    fetchAdaptiveRecommendation();
  };

  return (
    <div className="min-h-screen bg-[#101A2B] text-[#F4F7FA] flex flex-col font-sans">
      {/* Top HUD (visible once participant enters city or dashboard) */}
      {currentScreen !== 'LANDING' && currentScreen !== 'CONSENT' && (
        <CityHUD
          participantId={participant?.id || null}
          session={session}
          currentScreen={currentScreen}
          onNavigate={(screen) => setCurrentScreen(screen)}
          onOpenBadges={() => setShowBadges(true)}
        />
      )}

      {/* Main Screen Router */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-6">
        {currentScreen === 'LANDING' && (
          <LandingScreen
            onStart={handleStartLanding}
            onOpenAdmin={() => setCurrentScreen('ADMIN')}
          />
        )}

        {currentScreen === 'CONSENT' && (
          <ConsentScreen onConsentComplete={handleConsentComplete} />
        )}

        {currentScreen === 'PRE_TEST' && participant && (
          <PreTestScreen
            participantId={participant.id}
            onComplete={handlePreTestComplete}
          />
        )}

        {currentScreen === 'CITY' && (
          <div className="space-y-6">
            {/* Mission Prompt / Adaptive Banner */}
            <div className="flex items-center justify-between bg-slate-850/80 border border-sky-500/20 p-4 rounded-2xl flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-cyber-teal">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Active Cyber Patrol</div>
                  <div className="text-[11px] text-slate-400">
                    Investigate district beacons to discover fraudulent activities in progress
                  </div>
                </div>
              </div>

              <button
                onClick={handleLaunchAdaptive}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-cyber-teal text-slate-950 hover:bg-emerald-400 transition shadow-teal-glow flex items-center gap-2"
              >
                <span>Launch Recommended Adaptive Mission</span>
              </button>
            </div>

            {/* The 2D Isometric Virtual City Engine */}
            <IsometricCityCanvas
              districts={districts}
              activeDistrict={activeDistrict}
              onSelectDistrict={handleSelectDistrict}
              recommendedCategory={recommendedCategory}
            />
          </div>
        )}

        {currentScreen === 'DASHBOARD' && participant && (
          <PlayerDashboard
            participantId={participant.id}
            session={session}
            onPracticeAdaptive={handleLaunchAdaptive}
          />
        )}

        {currentScreen === 'POST_TEST' && participant && (
          <PostTestScreen
            participantId={participant.id}
            onReturnToCity={() => setCurrentScreen('CITY')}
          />
        )}

        {currentScreen === 'ADMIN' && (
          <AdminDashboard onBackToCity={() => setCurrentScreen('CITY')} />
        )}
      </main>

      {/* District Exploration Modal */}
      {activeDistrict && (
        <DistrictModal
          district={activeDistrict}
          scenarios={scenarios}
          onClose={() => setActiveDistrict(null)}
          onLaunchScenario={handleLaunchScenario}
        />
      )}

      {/* Scenario Simulation Modal */}
      {activeVariant && (
        <ScenarioSimulationModal
          variant={activeVariant}
          onSelectChoice={handleSelectChoice}
          onCancel={() => setActiveVariant(null)}
        />
      )}

      {/* Feedback Modal */}
      {feedbackResult && (
        <FeedbackModal
          result={feedbackResult}
          onContinue={handleFeedbackContinue}
        />
      )}

      {/* Badges Showcase Modal */}
      {showBadges && participant && (
        <BadgeModal
          participantId={participant.id}
          onClose={() => setShowBadges(false)}
        />
      )}
    </div>
  );
};
