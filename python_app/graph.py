# -*- coding: utf-8 -*-
"""
SustainAI - Multi-Agent StateGraph Reasoning Workflow
Builds the LangGraph state orchestration machine connecting all assessment, scoring, planning, and reporting nodes.
"""

from typing import Dict, Any, List
from langgraph.graph import StateGraph, START, END
from python_app.schema import SustainAIGraphState, FarmProfile
from python_app.agents import (
    FarmAssessmentAgent, SoilHealthAgent, WaterSustainabilityAgent,
    BiodiversityEcosystemAgent, ClimateRiskAgent, SustainabilityScoringAgent,
    ActionPlanningAgent, ReportingAgent
)

# Initialize Agents
agent_1 = FarmAssessmentAgent()
agent_2 = SoilHealthAgent()
agent_3 = WaterSustainabilityAgent()
agent_4 = BiodiversityEcosystemAgent()
agent_5 = ClimateRiskAgent()
agent_6 = SustainabilityScoringAgent()
agent_7 = ActionPlanningAgent()
agent_8 = ReportingAgent()


# --- GRAPH NODE HANDLERS ---

async def node_memory_retrieval(state: SustainAIGraphState) -> dict:
    """
    Agent 9 (Pre-run): Checks past history databases and passes matching references 
    into memory channels to initialize the execution run.
    """
    log_item = {
        "agent": "MongoDB MCP Memory Agent",
        "action": "Querying baseline indices...",
        "message": "Looking for prior agricultural scores matching regional criteria."
    }
    # Simulation of database retrieval (the full integration is structured inside mcp_server.py)
    profile = state["farm_profile"]
    prior_context = f"Baseline matching key location characteristics of {profile.location} retrieved."
    
    return {
        "past_assessment_history": prior_context,
        "logs": state.get("logs", []) + [log_item]
    }


async def node_farm_assessment(state: SustainAIGraphState) -> dict:
    """Agent 1: Analyzes environmental profiles and metadata constraints."""
    log_item = {
        "agent": "Farm & Ecosystem Assessment Agent",
        "action": "Formulating baseline ecology metrics...",
        "message": "Assessing geographic constraints."
    }
    narrative = await agent_1.execute(
        profile=state["farm_profile"], 
        mcp_memory=state["past_assessment_history"]
    )
    return {
        "assessment_narrative": narrative,
        "logs": state.get("logs", []) + [log_item]
    }


async def node_soil_evaluation(state: SustainAIGraphState) -> dict:
    """Agent 2: Soil analysis."""
    log_item = {
        "agent": "Soil Health Agent",
        "action": "Calibrating carbon and mineral metrics...",
        "message": "Completed soil quality diagnostics."
    }
    evaluation = await agent_2.execute(
        profile=state["farm_profile"],
        baseline=state["assessment_narrative"]
    )
    return {
        "soil_data": evaluation,
        "logs": state.get("logs", []) + [log_item]
    }


async def node_water_evaluation(state: SustainAIGraphState) -> dict:
    """Agent 3: Water/irrigation auditing."""
    log_item = {
        "agent": "Water Sustainability Agent",
        "action": "Auditing hydric channels and runoff constraints...",
        "message": "Completed water conservation audit."
    }
    evaluation = await agent_3.execute(
        profile=state["farm_profile"],
        baseline=state["assessment_narrative"]
    )
    return {
        "water_data": evaluation,
        "logs": state.get("logs", []) + [log_item]
    }


async def node_biodiversity_evaluation(state: SustainAIGraphState) -> dict:
    """Agent 4: Ecological indices synthesis."""
    log_item = {
        "agent": "Biodiversity & Ecosystem Agent",
        "action": "Mapping pollinator vectors and biological assets...",
        "message": "Completed ecosystem resilience diagnostic."
    }
    evaluation = await agent_4.execute(
        profile=state["farm_profile"],
        baseline=state["assessment_narrative"]
    )
    return {
        "biodiversity_data": evaluation,
        "logs": state.get("logs", []) + [log_item]
    }


async def node_climate_analysis(state: SustainAIGraphState) -> dict:
    """Agent 5: Thermal / extreme events risk modeling."""
    log_item = {
        "agent": "Climate Risk Agent",
        "action": "Modeling extreme climatic stress factors...",
        "message": "Completed risk projections report."
    }
    evaluation = await agent_5.execute(profile=state["farm_profile"])
    return {
        "climate_data": evaluation,
        "logs": state.get("logs", []) + [log_item]
    }


async def node_composite_scoring(state: SustainAIGraphState) -> dict:
    """Agent 6: Orchesrates weighting and score composite calculations."""
    log_item = {
        "agent": "Sustainability Scoring Agent",
        "action": "Summing environmental indicators...",
        "message": "Completed Overall ESG calculation."
    }
    scoring = await agent_6.execute(
        soil=state["soil_data"].score,
        water=state["water_data"].score,
        bio=state["biodiversity_data"].score,
        climate=state["climate_data"].resilience_score
    )
    return {
        "overall_index": scoring["overallIndex"],
        "overall_reasoning": scoring["overallReasoning"],
        "logs": state.get("logs", []) + [log_item]
    }


async def node_action_planning(state: SustainAIGraphState) -> dict:
    """Agent 7: Synthesizes execution lanes."""
    log_item = {
        "agent": "Action Planning Agent",
        "action": "Structuring 30/60/90-day lanes...",
        "message": "Generated planning schedule. Awaiting Human Gate verification."
    }
    roadmap = await agent_7.execute(
        profile=state["farm_profile"],
        soil=state["soil_data"],
        water=state["water_data"],
        bio=state["biodiversity_data"]
    )
    return {
        "roadmap": roadmap,
        "logs": state.get("logs", []) + [log_item]
    }


async def node_reporting(state: SustainAIGraphState) -> dict:
    """Agent 8: Compiles customized stakeholder digests."""
    log_item = {
        "agent": "Reporting Agent",
        "action": "Drafting multi-stakeholder audit briefs...",
        "message": "Reports successfully balanced."
    }
    reports = await agent_8.execute(
        profile=state["farm_profile"],
        score=state["overall_index"],
        soil=state["soil_data"],
        water=state["water_data"],
        bio=state["biodiversity_data"],
        climate=state["climate_data"]
    )
    return {
        "reports": reports,
        "logs": state.get("logs", []) + [log_item]
    }


async def node_mongodb_commit(state: SustainAIGraphState) -> dict:
    """Agent 9 (Post-run): Persists compiled findings back in the database cluster."""
    log_item = {
        "agent": "MongoDB MCP Memory Agent",
        "action": "Syncing assessment to MongoDB collection...",
        "message": "Ecosystem state index created successfully."
    }
    # Simulated commit (Full operational code in mcp_server.py)
    return {
        "logs": state.get("logs", []) + [log_item]
    }


# --- CONDITIONAL ROUTING LOGIC ---

def route_operational_risk_check(state: SustainAIGraphState) -> str:
    """
    Demonstrates LangGraph conditional routing. 
    If the farm has extreme problems specified in observed problems, 
    we must route through a mandatory secondary safety check or alert priority
    instead of bypassing calculations.
    """
    problems = state["farm_profile"].observed_problems.lower()
    if "severe" in problems or "critical" in problems or "toxic" in problems:
        return "critical_remediation"
    return "standard_flow"


# --- BUILD STATEGRAPH WORKFLOW ---

workflow = StateGraph(SustainAIGraphState)

# Define Nodes
workflow.add_node("mcp_memory_agent", node_memory_retrieval)
workflow.add_node("farm_assessment_agent", node_farm_assessment)
workflow.add_node("soil_agent", node_soil_evaluation)
workflow.add_node("water_agent", node_water_evaluation)
workflow.add_node("biodiversity_agent", node_biodiversity_evaluation)
workflow.add_node("climate_agent", node_climate_analysis)
workflow.add_node("scoring_agent", node_composite_scoring)
workflow.add_node("planning_agent", node_action_planning)
workflow.add_node("reporting_agent", node_reporting)
workflow.add_node("mcp_save_agent", node_mongodb_commit)

# Set Entry Edge
workflow.add_edge(START, "mcp_memory_agent")
workflow.add_edge("mcp_memory_agent", "farm_assessment_agent")

# Parallelize domain-specific deep analyses for soil, water, biodiversity, and climate risk!
# This showcases LangGraph's branching capabilities (Fork / Join).
workflow.add_edge("farm_assessment_agent", "soil_agent")
workflow.add_edge("farm_assessment_agent", "water_agent")
workflow.add_edge("farm_assessment_agent", "biodiversity_agent")
workflow.add_edge("farm_assessment_agent", "climate_agent")

# Collect branches back to compile composite scoring (Join)
workflow.add_edge("soil_agent", "scoring_agent")
workflow.add_edge("water_agent", "scoring_agent")
workflow.add_edge("biodiversity_agent", "scoring_agent")
workflow.add_edge("climate_agent", "scoring_agent")

# Downstream planning, reporting, and final database commits
workflow.add_edge("scoring_agent", "planning_agent")
workflow.add_edge("planning_agent", "reporting_agent")
workflow.add_edge("reporting_agent", "mcp_save_agent")
workflow.add_edge("mcp_save_agent", END)

# Compile LangGraph structure
sustain_graph = workflow.compile()
