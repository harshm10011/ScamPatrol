import React, { useEffect, useState } from 'react';
import { api } from './api/client';
import {
  Participant,
  GameSession,
  District,
  Scenario,
  ScenarioVariant,
  Choice,
  DecisionResult,
} from './types';
import { CityHUD } from './components/CityHUD';
import { LandingScreen } from './components/LandingScreen';
import { ConsentScreen } from './components/ConsentScreen';
import { PreTestScreen } from './components/PreTestScreen';
// @ts-ignore
import { App as PhaserCityGame } from './phaserGame/App';
import { DistrictModal } from './components/DistrictModal';
import { ScenarioSimulationModal } from './components/ScenarioSimulationModal';
import { FeedbackModal } from './components/FeedbackModal';
import { PlayerDashboard } from './components/PlayerDashboard';
import { BadgeModal } from './components/BadgeModal';
import { PostTestScreen } from './components/PostTestScreen';
import { AdminDashboard } from './components/AdminDashboard';
import { ProtectYourselfScreen } from './components/ProtectYourselfScreen';
import { BlogScreen } from './components/BlogScreen';
import { LoadingScreen } from './components/LoadingScreen';
import { AuthModal } from './components/AuthModal';
import { AdminLoginModal } from './components/AdminLoginModal';
import { PlayerProfileModal } from './components/PlayerProfileModal';
import { LeaderboardModal } from './components/LeaderboardModal';

export const App: React.FC = () => {
  // Navigation State with localStorage persistence
  const [currentScreen, setCurrentScreen] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('csc_current_screen');
      if (saved && saved !== 'LOADING' && saved !== 'CONSENT') {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'LANDING';
  });

  // Participant State initialized synchronously from localStorage
  const [participant, setParticipant] = useState<Participant | null>(() => {
    try {
      const saved = localStorage.getItem('csc_user_profile');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return null;
  });

  // Session State initialized synchronously from localStorage
  const [session, setSession] = useState<GameSession | null>(() => {
    try {
      const saved = localStorage.getItem('csc_session');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return null;
  });

  const [districts, setDistricts] = useState<District[]>([]);
  const [scenarios, setScenarios] = useState<Scenario[]>([]);

  // Modals & Active Scenarios
  const [activeDistrict, setActiveDistrict] = useState<District | null>(null);
  const [activeVariant, setActiveVariant] = useState<ScenarioVariant | null>(null);
  const [feedbackResult, setFeedbackResult] = useState<DecisionResult | null>(null);
  const [showBadges, setShowBadges] = useState(false);
  const [recommendedCategory, setRecommendedCategory] = useState<string | undefined>(undefined);

  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    try {
      const token = localStorage.getItem('csc_admin_token');
      const savedUser = localStorage.getItem('csc_user_profile');
      if (token && savedUser) {
        const p = JSON.parse(savedUser);
        return p.email === 'admin@csc.org';
      }
    } catch {
      // ignore
    }
    return false;
  });
  const [loadingDestination, setLoadingDestination] = useState<string>('CITY');

  // Sync current screen to localStorage
  useEffect(() => {
    if (currentScreen !== 'LOADING') {
      localStorage.setItem('csc_current_screen', currentScreen);
    }
  }, [currentScreen]);

  // Initialize Data & Attempt Session Restoration
  useEffect(() => {
    Promise.all([api.getDistricts(), api.getScenarios()]).then(([dList, sList]) => {
      setDistricts(dList);
      setScenarios(sList);
    });

    // Check for existing saved participant
    const savedParticipantId = localStorage.getItem('csc_participant_id');
    const adminToken = localStorage.getItem('csc_admin_token');

    if (savedParticipantId) {
      api.getParticipant(savedParticipantId)
        .then(async (p) => {
          if (p && p.id) {
            setParticipant(p);
            localStorage.setItem('csc_user_profile', JSON.stringify(p));
            // Strict check: only admin@csc.org with valid admin token is admin
            if (p.email === 'admin@csc.org' && adminToken) {
              setIsAdmin(true);
            } else {
              setIsAdmin(false);
              localStorage.removeItem('csc_admin_token');
            }
            const s = await api.startSession(p.id);
            setSession(s);
            localStorage.setItem('csc_session', JSON.stringify(s));
          }
        })
        .catch((err) => {
          console.warn('Backend session verification had an issue, keeping cached participant:', err);
        });
    } else {
      setIsAdmin(false);
      localStorage.removeItem('csc_admin_token');
    }
  }, []);

  // Handler: Start from Landing (Enter City Game)
  const handleStartLanding = () => {
    if (participant) {
      setLoadingDestination('CITY');
      setCurrentScreen('LOADING');
    } else {
      setCurrentScreen('CONSENT');
    }
  };

  // Handler: Take Quiz from Landing / Protect Yourself
  const handleTakeQuiz = async () => {
    if (participant) {
      setCurrentScreen('PRE_TEST');
    } else {
      try {
        const p = await api.createParticipant(true);
        const s = await api.startSession(p.id);
        localStorage.setItem('csc_participant_id', p.id);
        localStorage.setItem('csc_user_profile', JSON.stringify(p));
        localStorage.setItem('csc_session', JSON.stringify(s));
        setParticipant(p);
        setSession(s);
        setCurrentScreen('PRE_TEST');
      } catch (err: any) {
        console.warn('Backend session fallback for quiz:', err);
        const fallbackId = `AGENT-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
        const fallbackParticipant: Participant = {
          id: fallbackId,
          created_at: new Date().toISOString(),
          consent_given: true,
          name: 'Agent Cadet',
          avatar: '🕵️',
        };
        const fallbackSession: GameSession = {
          id: `SESS-${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
          participant_id: fallbackId,
          started_at: new Date().toISOString(),
          total_score: 0,
          current_streak: 0,
          best_streak: 0,
          scenarios_completed: 0,
        };
        localStorage.setItem('csc_participant_id', fallbackId);
        localStorage.setItem('csc_user_profile', JSON.stringify(fallbackParticipant));
        localStorage.setItem('csc_session', JSON.stringify(fallbackSession));
        setParticipant(fallbackParticipant);
        setSession(fallbackSession);
        setCurrentScreen('PRE_TEST');
      }
    }
  };

  // Handler: Consent completed -> generate Participant & Session
  const handleConsentComplete = async () => {
    try {
      const p = await api.createParticipant(true);
      const s = await api.startSession(p.id);
      localStorage.setItem('csc_participant_id', p.id);
      localStorage.setItem('csc_user_profile', JSON.stringify(p));
      localStorage.setItem('csc_session', JSON.stringify(s));
      setParticipant(p);
      setSession(s);
      setCurrentScreen('PRE_TEST');
    } catch (err: any) {
      console.warn('Backend consent creation fallback:', err);
      // Fallback local participant if network glitched
      const fallbackId = `AGENT-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
      const fallbackParticipant: Participant = {
        id: fallbackId,
        created_at: new Date().toISOString(),
        consent_given: true,
        name: 'Agent Cadet',
        avatar: '🕵️',
      };
      const fallbackSession: GameSession = {
        id: `SESS-${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
        participant_id: fallbackId,
        started_at: new Date().toISOString(),
        total_score: 0,
        current_streak: 0,
        best_streak: 0,
        scenarios_completed: 0,
      };
      localStorage.setItem('csc_participant_id', fallbackId);
      localStorage.setItem('csc_user_profile', JSON.stringify(fallbackParticipant));
      localStorage.setItem('csc_session', JSON.stringify(fallbackSession));
      setParticipant(fallbackParticipant);
      setSession(fallbackSession);
      setCurrentScreen('PRE_TEST');
    }
  };

  // Handler: Pre-Test completed -> Go to Loading -> City
  const handlePreTestComplete = () => {
    setLoadingDestination('CITY');
    setCurrentScreen('LOADING');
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

  // Handler: User Sign In / Sign Up success
  const handleAuthSuccess = (newParticipant: Participant, newSession: GameSession) => {
    setParticipant(newParticipant);
    setSession(newSession);
    localStorage.setItem('csc_participant_id', newParticipant.id);
    localStorage.setItem('csc_user_profile', JSON.stringify(newParticipant));
    localStorage.setItem('csc_session', JSON.stringify(newSession));
    setShowAuthModal(false);
    if (newParticipant.email === 'admin@csc.org') {
      setIsAdmin(true);
      localStorage.setItem('csc_admin_token', 'admin-session-active');
      setCurrentScreen('ADMIN');
      return;
    } else {
      setIsAdmin(false);
      localStorage.removeItem('csc_admin_token');
    }
    setLoadingDestination('CITY');
    setCurrentScreen('LOADING');
    fetchAdaptiveRecommendation();
  };

  // Handler: Admin Login success
  const handleAdminSuccess = () => {
    setIsAdmin(true);
    localStorage.setItem('csc_admin_token', 'admin-session-active');
    setShowAdminModal(false);
    setCurrentScreen('ADMIN');
  };

  // Handler: Sign out
  const handleLogout = () => {
    localStorage.removeItem('csc_participant_id');
    localStorage.removeItem('csc_auth_token');
    localStorage.removeItem('csc_admin_token');
    localStorage.removeItem('csc_user_profile');
    localStorage.removeItem('csc_session');
    localStorage.removeItem('csc_current_screen');
    setIsAdmin(false);
    setParticipant(null);
    setSession(null);
    setCurrentScreen('LANDING');
  };

  // Handler: District selection from city
  const handleSelectDistrict = (district: District) => {
    setActiveDistrict(district);
  };

  // Handler: Launch a scenario from DistrictModal
  const handleLaunchScenario = (scenario: Scenario) => {
    setActiveDistrict(null);
    if (scenario.variants && scenario.variants.length > 0) {
      setActiveVariant(scenario.variants[0]);
    }
  };

  // Handler: Submit decision
  const handleSelectChoice = async (choice: Choice, responseTimeMs: number) => {
    if (!session || !activeVariant) return;

    try {
      const result = await api.submitDecision(
        session.id,
        activeVariant.id,
        choice.id,
        responseTimeMs
      );

      setSession((prev) =>
        prev
          ? {
              ...prev,
              total_score: result.new_total_score,
              current_streak: result.current_streak,
              best_streak: Math.max(prev.best_streak, result.current_streak),
              scenarios_completed: prev.scenarios_completed + 1,
            }
          : null
      );

      setActiveVariant(null);
      setFeedbackResult(result);
    } catch (error) {
      console.error('Failed to submit decision:', error);
    }
  };

  // Handler: Dismiss feedback modal
  const handleFeedbackContinue = () => {
    setFeedbackResult(null);
    fetchAdaptiveRecommendation();
  };

  // Handler: Practice recommended weakness
  const handleLaunchAdaptive = async () => {
    if (!participant) return;
    try {
      const rec = await api.getAdaptiveNext(participant.id);
      if (rec.variant) {
        setActiveVariant(rec.variant);
        setCurrentScreen('CITY');
        return;
      }
      const targetScenario = scenarios.find((s) => s.category === rec.category);
      if (targetScenario && targetScenario.variants.length > 0) {
        const matchingVariant =
          targetScenario.variants.find((v) => v.difficulty_level === rec.difficulty_level) ||
          targetScenario.variants[0];
        setActiveVariant(matchingVariant);
        setCurrentScreen('CITY');
      }
    } catch (e) {
      console.error('Could not fetch adaptive next:', e);
    }
  };

  const handleNavigate = (screen: string) => {
    if (screen === 'ADMIN' && !isAdmin) {
      setShowAdminModal(true);
      return;
    }
    setCurrentScreen(screen);
  };

  return (
    <div className="min-h-screen bg-[#FFF9ED] text-[#002452] flex flex-col font-sans relative overflow-x-hidden selection:bg-[#FFDB45] selection:text-[#002452]">

      {/* Top HUD (visible on all inner views except LANDING, LOADING, and CONSENT) */}
      {currentScreen !== 'LANDING' && currentScreen !== 'LOADING' && currentScreen !== 'CONSENT' && (
        <CityHUD
          participant={participant}
          session={session}
          currentScreen={currentScreen}
          isAdmin={isAdmin}
          onNavigate={handleNavigate}
          onOpenBadges={() => setShowBadges(true)}
          onOpenLeaderboard={() => setShowLeaderboard(true)}
          onOpenAuth={() => setShowAuthModal(true)}
          onOpenProfile={() => setShowProfileModal(true)}
          onOpenAdmin={() => setShowAdminModal(true)}
          onLogout={handleLogout}
        />
      )}

      {/* Main Screen Router */}
      <main
        className={`flex-1 w-full ${
          currentScreen === 'LANDING' || currentScreen === 'LOADING'
            ? 'p-0'
            : currentScreen === 'PROTECT' || currentScreen === 'BLOG' || currentScreen === 'ADMIN'
            ? 'p-0'
            : 'max-w-7xl mx-auto px-4 py-6'
        }`}
      >
        {/* Loading Screen */}
        {currentScreen === 'LOADING' && (
          <LoadingScreen
            onComplete={() => setCurrentScreen(loadingDestination)}
          />
        )}

        {/* Landing Screen */}
        {currentScreen === 'LANDING' && (
          <LandingScreen
            participant={participant}
            isAdmin={isAdmin}
            onStart={handleStartLanding}
            onTakeQuiz={handleTakeQuiz}
            onOpenAdmin={() => {
              if (isAdmin) {
                setCurrentScreen('ADMIN');
              } else {
                setShowAdminModal(true);
              }
            }}
            onOpenProtect={() => setCurrentScreen('PROTECT')}
            onOpenBlog={() => setCurrentScreen('BLOG')}
            onOpenLeaderboard={() => setShowLeaderboard(true)}
            onOpenAuth={() => setShowAuthModal(true)}
            onOpenProfile={() => setShowProfileModal(true)}
            onLogout={handleLogout}
          />
        )}

        {/* Consent Screen */}
        {currentScreen === 'CONSENT' && (
          <ConsentScreen onConsentComplete={handleConsentComplete} />
        )}

        {/* Pre-Test Screen */}
        {currentScreen === 'PRE_TEST' && participant && (
          <PreTestScreen
            participantId={participant.id}
            onComplete={handlePreTestComplete}
          />
        )}

        {/* Protect Yourself Screen */}
        {currentScreen === 'PROTECT' && (
          <ProtectYourselfScreen
            onBackToCity={() => setCurrentScreen('CITY')}
            onTakeQuiz={handleTakeQuiz}
          />
        )}

        {/* Scam Intelligence Library / Blog Screen */}
        {currentScreen === 'BLOG' && (
          <BlogScreen
            onBackToCity={() => setCurrentScreen('CITY')}
            onStartGame={() => {
              if (participant) {
                setCurrentScreen('CITY');
              } else {
                setCurrentScreen('CONSENT');
              }
            }}
          />
        )}

        {/* Interactive Phaser City Game World */}
        {currentScreen === 'CITY' && (
          <div className="w-full relative z-10 flex flex-col items-center justify-center">
            <PhaserCityGame
              onNavigateToScreen={(scr: string) => handleNavigate(scr)}
            />
          </div>
        )}

        {/* Player Dashboard Screen (Only accessible via Profile/Admin) */}
        {currentScreen === 'DASHBOARD' && participant && (
          <PlayerDashboard
            participantId={participant.id}
            session={session}
            onPracticeAdaptive={handleLaunchAdaptive}
          />
        )}

        {/* Post-Test Screen */}
        {currentScreen === 'POST_TEST' && participant && (
          <PostTestScreen
            participantId={participant.id}
            onReturnToCity={() => setCurrentScreen('CITY')}
          />
        )}

        {/* Admin Dashboard (Protected: only accessible with Admin authentication) */}
        {currentScreen === 'ADMIN' && (
          isAdmin ? (
            <AdminDashboard onBackToCity={() => setCurrentScreen('CITY')} />
          ) : (
            <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
              <div className="w-16 h-16 rounded-3xl bg-[#FFDB45] border-3 border-[#002452] flex items-center justify-center text-3xl shadow-[4px_4px_0_#002452] mb-4">
                🔒
              </div>
              <h2 className="text-2xl font-black uppercase text-[#002452] mb-2">Admin Portal Locked</h2>
              <p className="text-sm font-bold text-[#002452]/70 max-w-md mb-6">
                This dashboard contains sensitive research metrics, participant analytics, and database reset controls.
              </p>
              <button
                onClick={() => setShowAdminModal(true)}
                className="px-6 py-3 rounded-full bg-[#002452] text-[#FFDB45] border-3 border-[#002452] font-black text-sm uppercase shadow-[3px_3px_0_#002452] hover:bg-[#FFDB45] hover:text-[#002452] transition cursor-pointer"
              >
                Enter Admin Password →
              </button>
            </div>
          )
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

      {/* User Auth Modal (Sign in / Sign up) */}
      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onSuccess={handleAuthSuccess}
        />
      )}

      {/* Player Profile Dossier Modal */}
      {showProfileModal && participant && (
        <PlayerProfileModal
          participant={participant}
          session={session}
          onClose={() => setShowProfileModal(false)}
          onUpdateParticipant={(updated) => {
            setParticipant(updated);
            localStorage.setItem('csc_user_profile', JSON.stringify(updated));
          }}
          onLogout={handleLogout}
          onOpenBadges={() => {
            setShowProfileModal(false);
            setShowBadges(true);
          }}
          onOpenAuth={() => {
            setShowProfileModal(false);
            setShowAuthModal(true);
          }}
        />
      )}

      {/* Secret Admin Login Modal */}
      {showAdminModal && (
        <AdminLoginModal
          onClose={() => setShowAdminModal(false)}
          onSuccess={handleAdminSuccess}
        />
      )}

      {/* Live Global Leaderboard Modal */}
      {showLeaderboard && (
        <LeaderboardModal
          currentParticipant={participant}
          onClose={() => setShowLeaderboard(false)}
          onOpenAuth={() => {
            setShowLeaderboard(false);
            setShowAuthModal(true);
          }}
        />
      )}
    </div>
  );
};
