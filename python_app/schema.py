# -*- coding: utf-8 -*-
"""
SustainAI - Schema Definitions
Defines state models for LangGraph workflows, Pydantic objects for JSON schema generation,
and MongoDB collection patterns.
"""

from typing import List, Dict, Any, Optional
from pydantic import BaseModel, Field

# --- LANGGRAPH STATE SCHEMAS ---

class FarmProfile(BaseModel):
    name: str = Field(description="Name of the farm.")
    location: str = Field(description="Geographic region/microclimate.")
    crop_type: str = Field(description="Dominant crop categories currently sown.")
    soil_type: str = Field(description="Known texture or classification of soil.")
    farming_practices: str = Field(description="Current tilling and field management practices.")
    water_source: str = Field(description="Irrigation methods and water sources used.")
    observed_problems: str = Field(description="Active problems (salinity, pest pressure, water pooling).")
    fertilizer_usage: str = Field(description="Types and volume of synthetic or organic fertilizers applied.")
    pesticide_usage: str = Field(description="Insecticides, herbicides, or biological control vectors.")
    environmental_concerns: str = Field(description="Surrounding ecosystem vulnerabilities.")
    sustainability_goals: str = Field(description="Long term milestones set by the farm manager.")

class SoilAssessment(BaseModel):
    score: int = Field(description="Soil utility index from 0 to 100.")
    organic_matter: float = Field(description="Estimated organic carbon / matter mass metric (%).")
    fertility_level: str = Field(description="Macro-nutrient status evaluation ('Low', 'Medium', 'High').")
    degradation_risk: str = Field(description="Structural/erosion vulnerability level.")
    key_issues: List[str] = Field(description="Core degradation factors mapped in the substrate.")
    recommendations: List[str] = Field(description="Soil rebuilding protocols.")
    raw_analysis: str = Field(description="Deep diagnostics narrative from Soil Agent.")

class WaterAssessment(BaseModel):
    score: int = Field(description="Hydric sustainability index from 0 to 100.")
    usage_level: str = Field(description="Overall efficiency check ('Low', 'Optimal', 'Excessive').")
    conservation_potential: str = Field(description="Efficiency improvement room ('Low', 'Medium', 'High').")
    key_issues: List[str] = Field(description="Core aquifer drawdown or drainage issues.")
    recommendations: List[str] = Field(description="Precision irrigation conversion workflows.")
    raw_analysis: str = Field(description="Hydrological evaluation narrative.")

class BiodiversityAssessment(BaseModel):
    score: int = Field(description="Ecosystem health and biological integrity index from 0 to 100.")
    pollinator_activity: str = Field(description="Estimated density ('Critical', 'Low', 'Fair', 'Abundant').")
    ecosystem_resilience: str = Field(description="Landscape resilience profile ('Low', 'Moderate', 'High').")
    key_issues: List[str] = Field(description="Major microbial or beneficial habitat losses.")
    recommendations: List[str] = Field(description="Companion cropping & physical corridor projects.")
    raw_analysis: str = Field(description="Biological context review narrative.")

class ClimateRiskAssessment(BaseModel):
    score: int = Field(description="Climate vulnerability index from 0 to 100 (higher means worse vulnerability).")
    resilience_score: int = Field(description="Climate resilience baseline rating from 0 to 100.")
    drought_risk: str = Field(description="Risk assessment rating ('Low', 'Moderate', 'High', 'Severe').")
    flood_risk: str = Field(description="Risk assessment rating ('Low', 'Moderate', 'High', 'Severe').")
    heat_stress_risk: str = Field(description="Risk assessment rating ('Low', 'Moderate', 'High', 'Severe').")
    raw_analysis: str = Field(description="Vulnerability narrative modeling future weather extremes.")

class ActionItem(BaseModel):
    id: str = Field(description="Unique system ID.")
    title: str = Field(description="Directive headline.")
    description: str = Field(description="Operating procedures.")
    category: str = Field(description="Target discipline ('Soil', 'Water', 'Biodiversity', 'Climate', 'IPM', 'Carbon').")
    impact: str = Field(description="Potential ESG benefit description.")
    difficulty: str = Field(description="Labor or resource intensity ('Easy', 'Medium', 'Hard').")
    approved: bool = Field(default=False, description="Physical human supervisor verification locker.")

class ActionRoadmap(BaseModel):
    day30: List[ActionItem] = Field(description="Immediate operational changes.")
    day60: List[ActionItem] = Field(description="Ecosystem rebuilding steps.")
    day90: List[ActionItem] = Field(description="Longer-term integration items.")

class ReportingData(BaseModel):
    executive_summary: str = Field(description="Technical summary for management and sustainability officers.")
    farmer_friendly_report: str = Field(description="Practical, bite-sized direct instructions for farmers.")
    scientific_sustainability_report: str = Field(description="Detailed ecological factsheet with technical variables.")
    fifty_year_impact_forecast: str = Field(description="Projections comparing standard models to SustainAI regeneration.")

class SustainAIGraphState(Dict):
    """
    State stored across the LangGraph multi-agent execution pipeline.
    """
    farm_profile: FarmProfile
    past_assessment_history: str
    assessment_narrative: str
    soil_data: Optional[SoilAssessment]
    water_data: Optional[WaterAssessment]
    biodiversity_data: Optional[BiodiversityAssessment]
    climate_data: Optional[ClimateRiskAssessment]
    overall_index: int
    overall_reasoning: str
    roadmap: Optional[ActionRoadmap]
    reports: Optional[ReportingData]
    logs: List[Dict[str, Any]]
