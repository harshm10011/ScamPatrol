import {
  Participant, GameSession, District, Scenario,
  DecisionResult, AdaptiveRecommendation, Question,
  AssessmentResult, AdminAnalyticsData, LeaderboardResponse
} from '../types';

const metaEnv = (import.meta as any).env || {};
const API_BASE = (metaEnv.VITE_API_BASE_URL || '').replace(/\/$/, '') + '/api/v1';

const safeJson = async (res: Response) => {
  const text = await res.text();
  if (!text || !text.trim()) return {};
  try {
    return JSON.parse(text);
  } catch {
    return { detail: text };
  }
};

export const api = {
  // Health
  checkHealth: async () => {
    const res = await fetch(`${API_BASE}/health`);
    return safeJson(res);
  },

  // Auth / Participant
  createParticipant: async (consent: boolean = true): Promise<Participant> => {
    const res = await fetch(`${API_BASE}/auth/participant`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ consent_given: consent }),
    });
    if (!res.ok) {
      const err = await safeJson(res);
      throw new Error(err.detail || `Request failed with status ${res.status}`);
    }
    return safeJson(res);
  },

  signup: async (data: { name: string; email: string; password: string; avatar: string }) => {
    const res = await fetch(`${API_BASE}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const parsed = await safeJson(res);
    if (!res.ok) {
      throw new Error(parsed.detail || 'Signup failed');
    }
    return parsed;
  },

  login: async (data: { email: string; password: string }) => {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const parsed = await safeJson(res);
    if (!res.ok) {
      throw new Error(parsed.detail || 'Login failed. Please check your credentials.');
    }
    return parsed;
  },

  adminLogin: async (data: { username: string; password: string }) => {
    const res = await fetch(`${API_BASE}/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const parsed = await safeJson(res);
    if (!res.ok) {
      throw new Error(parsed.detail || 'Invalid administrator ID or Password');
    }
    return parsed;
  },

  resetAdminData: async () => {
    const res = await fetch(`${API_BASE}/admin/reset-data`, {
      method: 'POST',
    });
    return safeJson(res);
  },

  resetAllData: async () => {
    const res = await fetch(`${API_BASE}/admin/reset-data`, {
      method: 'POST',
    });
    return safeJson(res);
  },

  getParticipant: async (id: string) => {
    const res = await fetch(`${API_BASE}/auth/participant/${id}`);
    return safeJson(res);
  },

  updateProfile: async (id: string, data: { name?: string; avatar?: string }): Promise<Participant> => {
    const res = await fetch(`${API_BASE}/auth/participant/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const parsed = await safeJson(res);
    if (!res.ok) {
      throw new Error(parsed.detail || 'Failed to update profile');
    }
    return parsed;
  },

  // Game Sessions
  startSession: async (participantId: string): Promise<GameSession> => {
    const res = await fetch(`${API_BASE}/game/session`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ participant_id: participantId }),
    });
    return safeJson(res);
  },

  // Districts & Scenarios
  getDistricts: async (): Promise<District[]> => {
    const res = await fetch(`${API_BASE}/districts`);
    return safeJson(res);
  },

  getScenarios: async (): Promise<Scenario[]> => {
    const res = await fetch(`${API_BASE}/scenarios`);
    return safeJson(res);
  },

  // Decision
  submitDecision: async (
    sessionId: string,
    variantId: string,
    choiceId: string,
    responseTimeMs: number = 0
  ): Promise<DecisionResult> => {
    const res = await fetch(`${API_BASE}/game/decision`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        session_id: sessionId,
        variant_id: variantId,
        choice_id: choiceId,
        response_time_ms: responseTimeMs,
      }),
    });
    return safeJson(res);
  },

  // Adaptive Next
  getAdaptiveNext: async (participantId: string): Promise<AdaptiveRecommendation> => {
    const res = await fetch(`${API_BASE}/adaptive/next`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ participant_id: participantId }),
    });
    return safeJson(res);
  },

  // Assessments
  getQuestions: async (): Promise<Question[]> => {
    const res = await fetch(`${API_BASE}/assessments/questions`);
    return safeJson(res);
  },

  submitAssessment: async (
    participantId: string,
    testType: 'PRE' | 'POST',
    answers: { question_id: string; selected_index: number }[]
  ): Promise<AssessmentResult> => {
    const res = await fetch(`${API_BASE}/assessments/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        participant_id: participantId,
        test_type: testType,
        answers,
      }),
    });
    return safeJson(res);
  },

  // Live Global Leaderboard (Logged-in Players Only)
  getLeaderboard: async (): Promise<LeaderboardResponse> => {
    const res = await fetch(`${API_BASE}/leaderboard`);
    return safeJson(res);
  },

  // Admin Analytics
  getAdminAnalytics: async (): Promise<AdminAnalyticsData> => {
    const res = await fetch(`${API_BASE}/admin/analytics`);
    return safeJson(res);
  },

  getExportCsvUrl: () => `${API_BASE}/admin/export-csv`,
};
