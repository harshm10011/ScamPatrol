export interface Participant {
  id: string;
  created_at: string;
  consent_given: boolean;
  name?: string;
  email?: string;
  avatar?: string;
}

export interface AuthResponse {
  participant: Participant;
  session: GameSession;
  token: string;
}

export interface GameSession {
  id: string;
  participant_id: string;
  started_at: string;
  total_score: number;
  current_streak: number;
  best_streak: number;
  scenarios_completed: number;
}

export interface Building {
  id: string;
  name: string;
  role: string;
  coords: [number, number];
}

export interface District {
  id: string;
  name: string;
  description: string;
  threat_category: string;
  icon_name: string;
  primary_color: string;
  buildings: Building[];
}

export interface Choice {
  id: string;
  choice_text: string;
  is_correct: boolean;
  score_delta: number;
  feedback_explanation: string;
}

export interface DialogueLine {
  speaker: string;
  text: string;
}

export interface ScenarioVariant {
  id: string;
  scenario_id: string;
  difficulty_level: number;
  prompt_type: 'PHONE_CALL' | 'SMS' | 'QR_CODE';
  caller_or_sender: string;
  situation_text: string;
  dialogue_transcript: DialogueLine[];
  red_flags: string[];
  takeaway_tip: string;
  choices: Choice[];
}

export interface Scenario {
  id: string;
  district_id: string;
  category: string;
  title: string;
  description: string;
  base_difficulty: string;
  variants: ScenarioVariant[];
}

export interface DecisionResult {
  is_correct: boolean;
  score_delta: number;
  new_total_score: number;
  current_streak: number;
  feedback_explanation: string;
  red_flags: string[];
  takeaway_tip: string;
  category: string;
  mastery_percentage: number;
  new_badge?: string | null;
}

export interface AdaptiveRecommendation {
  recommended_scenario_id: string;
  recommended_variant_id: string;
  category: string;
  difficulty_level: number;
  reason: string;
  variant: ScenarioVariant;
}

export interface Question {
  id: string;
  category: string;
  difficulty?: 'ROOKIE' | 'INTERMEDIATE' | 'DETECTIVE PRO' | string;
  difficulty_level?: number;
  channel?: string;
  question: string;
  options: string[];
  correct_index: number;
  explanation: string;
}

export interface LeaderboardEntry {
  rank: number;
  participant_id: string;
  name: string;
  avatar: string;
  high_score: number;
  best_streak: number;
  total_solved: number;
  badge_count: number;
  verified_player: boolean;
  joined_at?: string;
}

export interface LeaderboardResponse {
  count: number;
  updated_at: string;
  players: LeaderboardEntry[];
}

export interface AssessmentResult {
  id: string;
  participant_id: string;
  test_type: 'PRE' | 'POST';
  score: number;
  max_score: number;
  percentage: number;
  delta_improvement?: number | null;
}

export interface BadgeItem {
  id: string;
  badge_key: string;
  title: string;
  description: string;
  icon: string;
  awarded_at: string;
}

export interface CategoryMasteryItem {
  id: number;
  category: string;
  total_attempts: number;
  correct_count: number;
  mastery_percentage: number;
  current_difficulty: number;
  consecutive_correct: number;
  consecutive_wrong: number;
}

export interface AdminAnalyticsData {
  kpis: {
    total_participants: number;
    total_sessions: number;
    total_decisions_made: number;
    avg_pre_test_score: number;
    avg_post_test_score: number;
    avg_improvement_delta: number;
  };
  category_error_rates: Record<string, {
    total_attempts: number;
    miss_count: number;
    error_percentage: number;
  }>;
  recent_participants: {
    participant_id: string;
    joined_at: string;
    score: number;
    scenarios_done: number;
  }[];
}
