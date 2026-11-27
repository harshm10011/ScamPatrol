from datetime import datetime
from pydantic import BaseModel, ConfigDict

class BaseSchema(BaseModel):
    model_config = ConfigDict(from_attributes=True)

class ParticipantCreate(BaseSchema):
    consent_given: bool = True

class ParticipantResponse(BaseSchema):
    id: str
    created_at: datetime
    consent_given: bool
    name: str | None = None
    email: str | None = None
    avatar: str | None = "DETECTIVE"

class SignUpRequest(BaseSchema):
    name: str
    email: str
    password: str
    avatar: str = "DETECTIVE"

class ProfileUpdateRequest(BaseSchema):
    name: str | None = None
    avatar: str | None = None

class LoginRequest(BaseSchema):
    email: str
    password: str

class AdminLoginRequest(BaseSchema):
    username: str
    password: str

class AuthResponse(BaseSchema):
    participant: ParticipantResponse
    session: "SessionResponse"
    token: str

class SessionCreate(BaseSchema):
    participant_id: str

class SessionResponse(BaseSchema):
    id: str
    participant_id: str
    started_at: datetime
    total_score: int
    current_streak: int
    best_streak: int
    scenarios_completed: int

class ChoiceSchema(BaseSchema):
    id: str
    choice_text: str
    is_correct: bool
    score_delta: int
    feedback_explanation: str

class VariantSchema(BaseSchema):
    id: str
    scenario_id: str
    difficulty_level: int
    prompt_type: str
    caller_or_sender: str
    situation_text: str
    dialogue_transcript: list[dict]
    red_flags: list[str]
    takeaway_tip: str
    choices: list[ChoiceSchema]

class ScenarioSchema(BaseSchema):
    id: str
    district_id: str
    category: str
    title: str
    description: str
    base_difficulty: str
    variants: list[VariantSchema] = []

class DistrictSchema(BaseSchema):
    id: str
    name: str
    description: str
    threat_category: str
    icon_name: str
    primary_color: str
    buildings: list[dict]

class DecisionSubmit(BaseSchema):
    session_id: str
    variant_id: str
    choice_id: str
    response_time_ms: int = 0

class DecisionResult(BaseSchema):
    is_correct: bool
    score_delta: int
    new_total_score: int
    current_streak: int
    feedback_explanation: str
    red_flags: list[str]
    takeaway_tip: str
    category: str
    mastery_percentage: float
    new_badge: str | None = None

class AdaptiveNextRequest(BaseSchema):
    participant_id: str

class AdaptiveNextResponse(BaseSchema):
    recommended_scenario_id: str
    recommended_variant_id: str
    category: str
    difficulty_level: int
    reason: str
    variant: VariantSchema

class AssessmentSubmit(BaseSchema):
    participant_id: str
    test_type: str
    answers: list[dict]

class AssessmentResult(BaseSchema):
    id: str
    participant_id: str
    test_type: str
    score: int
    max_score: int
    percentage: float
    delta_improvement: float | None = None
