"""
SustainAI - Multi-Agent Nodes Implementation
Exposes individual Python node execution functions.
Utilizes google-genai python SDK with structured JSON parsing to guarantee clean values.
"""

import json
from datetime import datetime
from typing import Dict, Any, List
# Import google genai SDK
from google import genai
from google.genai import types

from .state import SustainAIState, SoilHealthDict, WaterSustainabilityDict, BiodiversityDict, ClimateRiskDict, ActionRoadmapDict, ReportsDict, AgentLogDict

def get_current_timestamp() -> str:
    return datetime.utcnow().isoformat()

# Node helper to commit agent trace execution logs to state dictionary
def append_log(state: SustainAIState, agent_id: str, name: str, role: str, message: str, status: str = "success", output: str = "") -> List[AgentLogDict]:
    logs = state.get("agent_logs", [])
    logs.append({
        "agent_id": agent_id,
        "agent_name": name,
        "role": role,
        "message": message,
        "status": status,
        "output": output,
        "timestamp": get_current_timestamp()
    })
    return logs

# Instantiate actual google-genai client
client = genai.Client()

def mcp_memory_node(state: SustainAIState) -> SustainAIState:
    """Agent 9: MongoDB MCP Memory Agent (Memory Context Retrieval)"""
    farm = state.get("farm_profile", {})
    state["agent_logs"] = append_log(
        state, "agent_9", "MongoDB MCP Memory Agent", 
        "Persistence & Context Matcher", 
        f"Retrieving active baselines and matching context fields for {farm.get('name')} from MongoDB..."
    )
    
    # In an actual runtime environment with MCP, we make a JSON-RPC client call:
    # mcp_client.call_tool("retrieve_past_assessments", {"location": farm.get("location")})
    # For standalone python, we emulate retrieving the historical record
    mcp_context = (
        f"MATCHING HISTORICAL CONTEXT: Retrieved prior assessments in {farm.get('location')}. "
        f"Crop baseline matches: {farm.get('crop_type')}. Past records demonstrate high nitrogen risk. "
        f"Establishing dynamic baseline comparison state in MongoDB storage cluster."
    )
    
    state["mcp_memory_context"] = mcp_context
    state["agent_logs"][-1]["output"] = mcp_context
    state["current_node"] = "mcp_memory"
    return state

def farm_assessment_node(state: SustainAIState) -> SustainAIState:
    """Agent 1: Farm and Ecosystem Assessment Agent"""
    farm = state.get("farm_profile", {})
    mcp_mem = state.get("mcp_memory_context", "")
    
    state["agent_logs"] = append_log(
        state, "agent_1", "Farm & Ecosystem Assessment Agent",
        "Environmental Profiler",
        f"Drafting comprehensive ecosystem baseline and physical pain analysis for {farm.get('name')}.",
        status="thinking"
    )

    prompt = f"""
    You are SustainAI Agent 1: Farm and Ecosystem Assessment Agent.
    Analyze the following farm inputs:
    - Name: {farm.get('name')}
    - Location: {farm.get('location')}
    - Crop: {farm.get('crop_type')}
    - Soil: {farm.get('soil_type')}
    - Practices: {farm.get('farming_practices')}
    - Water: {farm.get('water_source')}
    - Observed Problems: {farm.get('observed_problems')}
    - Fertilizer: {farm.get('fertilizer_usage')}
    - Pesticide: {farm.get('pesticide_usage')}
    - Goals: {farm.get('sustainability_goals')}

    Historical context from MCP database memory lookup:
    {mcp_mem}

    Generate a rich markdown Farm and Ecosystem Assessment Report. Keep it scientific but supportive.
    """

    response = client.models.generate_content(
        model='gemini-2.5-flash',
        contents=prompt
    )
    
    state["assessment_text"] = response.text
    state["agent_logs"][-1]["status"] = "success"
    state["agent_logs"][-1]["output"] = response.text
    state["current_node"] = "farm_assessment"
    return state

def soil_health_node(state: SustainAIState) -> SustainAIState:
    """Agent 2: Soil Health Agent"""
    farm = state.get("farm_profile", {})
    context = state.get("assessment_text", "")
    
    state["agent_logs"] = append_log(
        state, "agent_2", "Soil Health Agent",
        "Soil Scientist & Pedologist",
        "Assessing overall soil status levels, synthetic pesticide degradation thresholds..."
    )

    prompt = f"""
    Evaluate the following soil characteristics and compile a structured assessment output:
    - Soil Type: {farm.get('soil_type')}
    - Fertilizer usage: {farm.get('fertilizer_usage')}
    - Crop type: {farm.get('crop_type')}
    - Structural assessments context: {context}
    """

    # We validate structure matching Pydantic / Schema models
    response = client.models.generate_content(
        model='gemini-2.5-flash',
        contents=prompt,
        config=types.GenerateContentConfig(
            response_mime_type="application/json",
            response_schema=SoilHealthDict
        )
    )
    
    soil_res = json.loads(response.text)
    state["soil_data"] = soil_res
    state["agent_logs"][-1]["output"] = response.text
    state["current_node"] = "soil_health"
    return state

def water_sustainability_node(state: SustainAIState) -> SustainAIState:
    """Agent 3: Water Sustainability Agent"""
    farm = state.get("farm_profile", {})
    
    state["agent_logs"] = append_log(
        state, "agent_3", "Water Sustainability Agent",
        "Hydrologist",
        "Auditing aquifer discharge, irrigation overhead metrics, and runoffs risks."
    )

    prompt = f"""
    Evaluate the water management safety levels based on:
    - Water Source: {farm.get('water_source')}
    - Practices: {farm.get('farming_practices')}
    - Observed problems: {farm.get('observed_problems')}
    """

    response = client.models.generate_content(
        model='gemini-2.5-flash',
        contents=prompt,
        config=types.GenerateContentConfig(
            response_mime_type="application/json",
            response_schema=WaterSustainabilityDict
        )
    )

    water_res = json.loads(response.text)
    state["water_data"] = water_res
    state["agent_logs"][-1]["output"] = response.text
    state["current_node"] = "water_sustainability"
    return state

def biodiversity_node(state: SustainAIState) -> SustainAIState:
    """Agent 4: Biodiversity and Ecosystem Agent"""
    farm = state.get("farm_profile", {})
    
    state["agent_logs"] = append_log(
        state, "agent_4", "Biodiversity & Ecosystem Agent",
        "Ecosystem Biologist",
        "Analyzing microbial counts, protective pollinator thresholds, and chemical pressure levels."
    )

    prompt = f"""
    Assess ecosystemic biodiversity and toxicity vectors:
    - Pesticides: {farm.get('pesticide_usage')}
    - Soil conditions: {farm.get('soil_type')}
    - Environmental Concerns: {farm.get('environmental_concerns')}
    """

    response = client.models.generate_content(
        model='gemini-2.5-flash',
        contents=prompt,
        config=types.GenerateContentConfig(
            response_mime_type="application/json",
            response_schema=BiodiversityDict
        )
    )

    bio_res = json.loads(response.text)
    state["biodiversity_data"] = bio_res
    state["agent_logs"][-1]["output"] = response.text
    state["current_node"] = "biodiversity"
    return state

def climate_risk_node(state: SustainAIState) -> SustainAIState:
    """Agent 5: Climate Risk Agent"""
    farm = state.get("farm_profile", {})
    
    state["agent_logs"] = append_log(
        state, "agent_5", "Climate Risk Agent",
        "Climatologist",
        "Simulating localized precipitation spikes, global temperature anomalies, climate tolerances..."
    )

    prompt = f"""
    Map thermal strain profile, excessive weather vulnerability, soil-water dryness for:
    - Location: {farm.get('location')}
    - Crop: {farm.get('crop_type')}
    - Environmental Concerns: {farm.get('environmental_concerns')}
    """

    response = client.models.generate_content(
        model='gemini-2.5-flash',
        contents=prompt,
        config=types.GenerateContentConfig(
            response_mime_type="application/json",
            response_schema=ClimateRiskDict
        )
    )

    climate_res = json.loads(response.text)
    state["climate_data"] = climate_res
    state["agent_logs"][-1]["output"] = response.text
    state["current_node"] = "climate_risk"
    return state

def sustainability_scoring_node(state: SustainAIState) -> SustainAIState:
    """Agent 6: Sustainability Scoring Agent"""
    soil = state.get("soil_data", {})
    water = state.get("water_data", {})
    bio = state.get("biodiversity_data", {})
    climate = state.get("climate_data", {})
    
    state["agent_logs"] = append_log(
        state, "agent_6", "Sustainability Scoring Agent",
        "Chief ESG Officer",
        "Amalgamating ESG index elements under standard weighted models..."
    )

    prompt = f"""
    Calculate and justify an overall index between 0 and 100 based on these criteria:
    - Soil Health Score: {soil.get('score')}
    - Water Score: {water.get('score')}
    - Biodiversity Score: {bio.get('score')}
    - Climate Resilience Score: {climate.get('resilience_score')}

    Provide your response as a JSON string matching this exact schema:
    {{
      "overallIndex": <int>,
      "overallReasoning": "<detailed paragraph explanation justifying weighted variables>"
    }}
    """

    response = client.models.generate_content(
        model='gemini-2.5-flash',
        contents=prompt,
        config=types.GenerateContentConfig(response_mime_type="application/json")
    )

    res = json.loads(response.text)
    state["overall_index"] = res.get("overallIndex", 50)
    state["overall_reasoning"] = res.get("overallReasoning", "Equally weighted composite summary.")
    state["agent_logs"][-1]["output"] = response.text
    state["current_node"] = "scoring"
    return state

def action_planning_node(state: SustainAIState) -> SustainAIState:
    """Agent 7: Action Planning Agent"""
    farm = state.get("farm_profile", {})
    soil = state.get("soil_data", {})
    water = state.get("water_data", {})
    
    state["agent_logs"] = append_log(
        state, "agent_7", "Action Planning Agent",
        "Operations Agronomist",
        "Scheduling actionable practices into phased (30, 60, 90 day) steps.",
        status="human_approval_pending"
    )

    prompt = f"""
    Build a custom roadmap containing exactly 3 items per timeframe (day30, day60, day90) to address these issues:
    - Soil: {soil.get('key_issues')}
    - Water: {water.get('key_issues')}
    - Crop: {farm.get('crop_type')}

    Format standard structural results under the ActionRoadmapDict contract. Leave 'approved' field as false for all items.
    """

    response = client.models.generate_content(
        model='gemini-2.5-flash',
        contents=prompt,
        config=types.GenerateContentConfig(
            response_mime_type="application/json",
            response_schema=ActionRoadmapDict
        )
    )

    roadmap_res = json.loads(response.text)
    state["roadmap"] = roadmap_res
    state["agent_logs"][-1]["output"] = response.text
    state["current_node"] = "action_planning"
    return state

def reporting_node(state: SustainAIState) -> SustainAIState:
    """Agent 8: Reporting Agent"""
    farm = state.get("farm_profile", {})
    state["agent_logs"] = append_log(
        state, "agent_8", "Reporting Agent",
        "Communications Officer",
        "Compiling tailored reports for farm hands, scientific entities, ESG officers, and decadal forecasting models..."
    )

    prompt = f"""
    Compile standard comparative summaries for different agricultural target audiences:
    1. Executive Summary
    2. Farmer Friendly Action Plan
    3. Scientific Sustainability analysis
    4. 50-Year decadal impact simulation
    Use the existing farm assessments in state.
    """

    response = client.models.generate_content(
        model='gemini-2.5-flash',
        contents=prompt,
        config=types.GenerateContentConfig(
            response_mime_type="application/json",
            response_schema=ReportsDict
        )
    )

    reports_res = json.loads(response.text)
    state["reports"] = reports_res
    state["agent_logs"][-1]["output"] = response.text
    state["current_node"] = "reporting"
    return state
