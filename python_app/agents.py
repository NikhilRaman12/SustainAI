# -*- coding: utf-8 -*-
"""
SustainAI - Multi-Agent System Core
Defines specialized prompts and execution models using the Gemini API and LangChain integration.
"""

import os
import json
from typing import Dict, Any
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate
from python_app.schema import (
    FarmProfile, SoilAssessment, WaterAssessment, 
    BiodiversityAssessment, ClimateRiskAssessment,
    ActionRoadmap, ReportingData
)

# Initialize Gemini Model via LangChain interface
def get_gemini_model(temperature: float = 0.2, model_name: str = "gemini-3.5-flash-latest"):
    """
    Returns an initialized Gemini LLM utilizing the official LangChain adaptor.
    """
    api_key = os.getenv("GEMINI_API_KEY", "MOCK_KEY_IF_TESTING")
    return ChatGoogleGenerativeAI(
        model=model_name,
        google_api_key=api_key,
        temperature=temperature,
        convert_system_message_to_human=True
    )

# --- CLASS DEFINITIONS FOR AGENT IMPLEMENTATIONS ---

class FarmAssessmentAgent:
    """Agent 1: Farm and Ecosystem Assessment Agent"""
    def __init__(self):
        self.llm = get_gemini_model(temperature=0.3)
        self.prompt = ChatPromptTemplate.from_messages([
            ("system", "You are a Principal Environmental and Agricultural Analyst specializing in multi-tier macro ecosystem assessments. "
                       "Your goal is to organize farm metadata into a structured biological and technical baseline report. "
                       "Analyze constraints objectively, utilizing geographic details and prior history stored in MongoDB."),
            ("human", "Assess the following inputs:\n{profile}\n\nMongoDB Memory Context on Prior History:\n{mcp_memory}\n\n"
                      "Provide a deep structural analysis, identifying crop suitability, chemical run-off risk, and ecosystem stressors.")
        ])

    async def execute(self, profile: FarmProfile, mcp_memory: str) -> str:
        chain = self.prompt | self.llm
        response = await chain.ainvoke({
            "profile": profile.model_dump_json(),
            "mcp_memory": mcp_memory
        })
        return str(response.content)


class SoilHealthAgent:
    """Agent 2: Soil Health Agent"""
    def __init__(self):
        self.llm = get_gemini_model(temperature=0.1)
        self.structured_llm = self.llm.with_structured_output(SoilAssessment)
        self.prompt = ChatPromptTemplate.from_messages([
            ("system", "You are an Agronomist and Senior Soil Chemist. Evaluate soil characteristics, fertility decay, and degradation risks. "
                       "Based on inputs, estimate organic matter percentage, identify primary chemical bottlenecks, and list actionable remedies."),
            ("human", "Soil Classification: {soil_type}\nFertilization Vector: {fertilizer_usage}\nObserved Concerns: {problems}\n"
                      "Primary Baseline Report:\n{baseline}\n\nGenerate your structured analysis complying fully with the SoilAssessment structural model.")
        ])

    async def execute(self, profile: FarmProfile, baseline: str) -> SoilAssessment:
        chain = self.prompt | self.structured_llm
        return await chain.ainvoke({
            "soil_type": profile.soil_type,
            "fertilizer_usage": profile.fertilizer_usage,
            "problems": profile.observed_problems,
            "baseline": baseline
        })


class WaterSustainabilityAgent:
    """Agent 3: Water Sustainability Agent"""
    def __init__(self):
        self.llm = get_gemini_model(temperature=0.1)
        self.structured_llm = self.llm.with_structured_output(WaterAssessment)
        self.prompt = ChatPromptTemplate.from_messages([
            ("system", "You are an expert Hydrologist. Analyze irrigation, water balances, and aquifer drawdowns from agricultural operations. "
                       "Formulate precision pathways to minimize waste and optimize hydric efficiency."),
            ("human", "Water Channels: {water_source}\nPractices: {practices}\nProblems: {problems}\n"
                      "Primary Baseline Report:\n{baseline}\n\nGenerate your structured analysis complying fully with the WaterAssessment structural model.")
        ])

    async def execute(self, profile: FarmProfile, baseline: str) -> WaterAssessment:
        chain = self.prompt | self.structured_llm
        return await chain.ainvoke({
            "water_source": profile.water_source,
            "practices": profile.farming_practices,
            "problems": profile.observed_problems,
            "baseline": baseline
        })


class BiodiversityEcosystemAgent:
    """Agent 4: Biodiversity and Ecosystem Agent"""
    def __init__(self):
        self.llm = get_gemini_model(temperature=0.2)
        self.structured_llm = self.llm.with_structured_output(BiodiversityAssessment)
        self.prompt = ChatPromptTemplate.from_messages([
            ("system", "You are a Conservation Biologist and Applied Entomologist. Examine pesticide runoff hazards, canopy health, "
                       "soil microbiomes, pollinator density, and non-crop native vegetation corridors."),
            ("human", "Pesticide Program: {pesticides}\nEnvironmental Concerns: {concerns}\n"
                      "Primary Baseline Report:\n{baseline}\n\nGenerate your structured analysis complying fully with the BiodiversityAssessment structural model.")
        ])

    async def execute(self, profile: FarmProfile, baseline: str) -> BiodiversityAssessment:
        chain = self.prompt | self.structured_llm
        return await chain.ainvoke({
            "pesticides": profile.pesticide_usage,
            "concerns": profile.environmental_concerns,
            "baseline": baseline
        })


class ClimateRiskAgent:
    """Agent 5: Climate Risk Agent"""
    def __init__(self):
        self.llm = get_gemini_model(temperature=0.3)
        self.structured_llm = self.llm.with_structured_output(ClimateRiskAssessment)
        self.prompt = ChatPromptTemplate.from_messages([
            ("system", "You are an Agrometeorologist and Climate Solutions Architect. Calculate temperature stress excursions, "
                       "seasonal shifted rainfall patterns, high wind erosion, drought, flood, and localized microclimate shocks."),
            ("human", "Location: {location}\nCrop: {crop_type}\nConcerns: {concerns}\n\n"
                      "Review regional parameters and output a detailed structured ClimateRiskAssessment JSON object representing future risk factors.")
        ])

    async def execute(self, profile: FarmProfile) -> ClimateRiskAssessment:
        chain = self.prompt | self.structured_llm
        return await chain.ainvoke({
            "location": profile.location,
            "crop_type": profile.crop_type,
            "concerns": profile.environmental_concerns
        })


class SustainabilityScoringAgent:
    """Agent 6: Sustainability Scoring Agent"""
    def __init__(self):
        self.llm = get_gemini_model(temperature=0.1)
        self.prompt = ChatPromptTemplate.from_messages([
            ("system", "You are a Chief ESG Compliance Auditor. Apply a rigorous environmental framework to establish an Overall Sustainability Index "
                       "from 0 to 100 based on physical sub-scores. Provide deep logical reasoning justifying your weight distribution."),
            ("human", "Sub-scores to process:\n"
                      "- Soil Health: {soil_score}/100\n"
                      "- Irrigation/Water: {water_score}/100\n"
                      "- Ecological/Biodiversity: {bio_score}/100\n"
                      "- Climate Adaptation Resilience: {climate_score}/100\n\n"
                      "Provide your final calculation STRICTLY as a JSON body containing:\n"
                      '{{"overallIndex": <int>, "overallReasoning": "<detailed string>"}}')
        ])

    async def execute(self, soil: int, water: int, bio: int, climate: int) -> Dict[str, Any]:
        chain = self.prompt | self.llm
        response = await chain.ainvoke({
            "soil_score": soil,
            "water_score": water,
            "bio_score": bio,
            "climate_score": climate
        })
        try:
            # Clean up potential markdown formatting block wrapper from LLM response
            raw_text = response.content.replace("```json", "").replace("```", "").strip()
            return json.loads(raw_text)
        except Exception:
            # Fallback parsing
            return {"overallIndex": int((soil + water + bio + climate) / 4), "overallReasoning": "Aggregated mean across all four key domains."}


class ActionPlanningAgent:
    """Agent 7: Action Planning Agent"""
    def __init__(self):
        self.llm = get_gemini_model(temperature=0.2)
        self.structured_llm = self.llm.with_structured_output(ActionRoadmap)
        self.prompt = ChatPromptTemplate.from_messages([
            ("system", "You are a Regenerative Agriculture Consultant and Agronomist. Design highly practical 30, 60, and 90-day lanes "
                       "comprising tactical farming directives (Integrated Pest Management, bio-inputs, carbon sequestration, companion buffers). "
                       "All action models must default to 'approved=False' awaiting direct human checkouts."),
            ("human", "Soil Quality Profile: {soil_issues}\nWater Quality Profile: {water_issues}\nBiodiversity Profile: {bio_issues}\nCrop Targets: {crop_type}\n\n"
                      "Generate an explicit ActionRoadmap mapping precisely 3 specific projects into each window category.")
        ])

    async def execute(self, profile: FarmProfile, soil: SoilAssessment, water: WaterAssessment, bio: BiodiversityAssessment) -> ActionRoadmap:
        chain = self.prompt | self.structured_llm
        return await chain.ainvoke({
            "soil_issues": ", ".join(soil.key_issues),
            "water_issues": ", ".join(water.key_issues),
            "bio_issues": ", ".join(bio.key_issues),
            "crop_type": profile.crop_type
        })


class ReportingAgent:
    """Agent 8: Reporting Agent"""
    def __init__(self):
        self.llm = get_gemini_model(temperature=0.3)
        self.structured_llm = self.llm.with_structured_output(ReportingData)
        self.prompt = ChatPromptTemplate.from_messages([
            ("system", "You are an Expert Communicator and ESG Auditor. Take complex technological and ecological analyses "
                       "and write modular reporting tailored to distinct stakeholders (Farmers, Regulators, and Long-Term Ecosystem Managers)."),
            ("human", "Analyze the following results:\n"
                      "- Overall Farm Profile: {profile_json}\n"
                      "- Composite Rating: {score}/100\n"
                      "- Narrative Breakdown:\n"
                      "  Soil: {soil_raw}\n"
                      "  Water: {water_raw}\n"
                      "  Ecology: {bio_raw}\n"
                      "  Climate Vulnerability: {climate_raw}\n\n"
                      "Generate a compilation matching the ReportingData model.")
        ])

    async def execute(self, profile: FarmProfile, score: int, soil: SoilAssessment, water: WaterAssessment, bio: BiodiversityAssessment, climate: ClimateRiskAssessment) -> ReportingData:
        chain = self.prompt | self.structured_llm
        return await chain.ainvoke({
            "profile_json": profile.model_dump_json(),
            "score": score,
            "soil_raw": soil.raw_analysis,
            "water_raw": water.raw_analysis,
            "bio_raw": bio.raw_analysis,
            "climate_raw": climate.raw_analysis
        })
