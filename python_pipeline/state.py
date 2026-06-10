"""
SustainAI - LangGraph State Definition
Defines the state structure that flows through each agent node in the pipeline.
"""

from typing import TypedDict, List, Optional, Dict, Any, Literal
from pydantic import BaseModel, Field

class FarmProfileDict(TypedDict, total=False):
    name: str
    location: str
    crop_type: str
    soil_type: str
    farming_practices: str
    water_source: str
    observed_problems: str
    fertilizer_usage: str
    pesticide_usage: str
    environmental_concerns: str
    sustainability_goals: str

class SoilHealthDict(TypedDict):
    score: int
    organic_matter_percent: float
    fertility_level: Literal["Low", "Medium", "High"]
    degradation_risk: Literal["Low", "Moderate", "High", "Critical"]
    key_issues: List[str]
    recommendations: List[str]
    raw_analysis: str

class WaterSustainabilityDict(TypedDict):
    score: int
    usage_level: Literal["Low", "Optimal", "Excessive"]
    conservation_potential: Literal["Low", "Medium", "High"]
    key_issues: List[str]
    recommendations: List[str]
    raw_analysis: str

class BiodiversityDict(TypedDict):
    score: int
    pollinator_activity: Literal["Critical", "Low", "Fair", "Abundant"]
    ecosystem_resilience: Literal["Low", "Moderate", "High"]
    key_issues: List[str]
    recommendations: List[str]
    raw_analysis: str

class ClimateRiskDict(TypedDict):
    score: int  # vulnerability
    resilience_score: int  # 0-100
    drought_risk: Literal["Low", "Moderate", "High", "Severe"]
    flood_risk: Literal["Low", "Moderate", "High", "Severe"]
    heat_stress_risk: Literal["Low", "Moderate", "High", "Severe"]
    raw_analysis: str

class ActionItemPydantic(BaseModel):
    id: str = Field(description="Unique action ID")
    title: str = Field(description="Brief title of recommended action")
    description: str = Field(description="Specific process or instructions to apply")
    category: Literal["Soil", "Water", "Biodiversity", "Climate", "IPM", "Carbon"] = Field(description="Scope category")
    impact: str = Field(description="Scientific environmental forecast impact")
    difficulty: Literal["Easy", "Medium", "Hard"] = Field(description="Operational friction level")
    approved: bool = Field(default=False, description="Physical human approval lockout")

class ActionRoadmapDict(TypedDict):
    day30: List[Dict[str, Any]]
    day60: List[Dict[str, Any]]
    day90: List[Dict[str, Any]]

class ReportsDict(TypedDict):
    executive_summary: str
    farmer_friendly_report: str
    scientific_sustainability_report: str
    fifty_year_impact_forecast: str

class AgentLogDict(TypedDict):
    agent_id: str
    agent_name: str
    role: str
    message: str
    status: Literal["pending", "thinking", "success", "failed", "human_approval_pending"]
    output: Optional[str]
    timestamp: str

# Primary State interface flowing through LangGraph Nodes and Edges
class SustainAIState(TypedDict, total=False):
    # Inputs
    farm_profile: FarmProfileDict
    mcp_memory_context: str
    
    # Shared logs
    agent_logs: List[AgentLogDict]
    
    # Agent node outputs
    assessment_text: str               # Node 1: Farm and Ecosystem Assessment Agent
    soil_data: SoilHealthDict          # Node 2: Soil Health Agent
    water_data: WaterSustainabilityDict # Node 3: Water Sustainability Agent
    biodiversity_data: BiodiversityDict # Node 4: Biodiversity and Ecosystem Agent
    climate_data: ClimateRiskDict       # Node 5: Climate Risk Agent
    overall_index: int                 # Node 6: Sustainability Scoring Agent
    overall_reasoning: str             # Node 6: Sustainability Scoring Agent
    roadmap: ActionRoadmapDict          # Node 7: Action Planning Agent
    reports: ReportsDict                # Node 8: Reporting Agent
    
    # State tracking variables
    current_node: str
    human_approved: bool                # Human gate state variable
