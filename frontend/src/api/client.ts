import {
  Participant, GameSession, District, Scenario,
  DecisionResult, AdaptiveRecommendation, Question,
  AssessmentResult, AdminAnalyticsData
} from '../types';

const API_BASE = '/api/v1';

export const api = {
  // Health
  checkHealth: async () => {
    const res = await fetch(`${API_BASE}/health`);
    return res.json();
  },

  // Auth / Participant
  createParticipant: async (consent: boolean = true): Promise<Participant> => {
    const res = await fetch(`${API_BASE}/auth/participant`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ consent_given: consent }),
    });
    return res.json();
  },

  getParticipant: async (id: string) => {
    const res = await fetch(`${API_BASE}/auth/participant/${id}`);
    return res.json();
  },

  // Game Sessions
  startSession: async (participantId: string): Promise<GameSession> => {
    const res = await fetch(`${API_BASE}/game/session`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ participant_id: participantId }),
    });
    return res.json();
  },

  // Districts & Scenarios
  getDistricts: async (): Promise<District[]> => {
    const res = await fetch(`${API_BASE}/districts`);
    return res.json();
  },

  getScenarios: async (): Promise<Scenario[]> => {
    const res = await fetch(`${API_BASE}/scenarios`);
    return res.json();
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
    return res.json();
  },

  // Adaptive Next
  getAdaptiveNext: async (participantId: string): Promise<AdaptiveRecommendation> => {
    const res = await fetch(`${API_BASE}/adaptive/next`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ participant_id: participantId }),
    });
    return res.json();
  },

  // Assessments
  getQuestions: async (): Promise<Question[]> => {
    const res = await fetch(`${API_BASE}/assessments/questions`);
    return res.json();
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
    return res.json();
  },

  // Admin Analytics
  getAdminAnalytics: async (): Promise<AdminAnalyticsData> => {
    const res = await fetch(`${API_BASE}/admin/analytics`);
    return res.json();
  },

  getExportCsvUrl: () => `${API_BASE}/admin/export-csv`,
};
