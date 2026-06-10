"""
SustainAI - LangGraph StateGraph Construction
Models the active multi-agent reasoning graph.
Configures sequential nodes, conditional edge routing, error-handling loops, and Human-In-The-Loop gate lockouts.
"""

from typing import Literal, Dict, Any
from langgraph.graph import StateGraph, START, END

# Import state structure and compiled nodes
from .state import SustainAIState
from .agents import (
    mcp_memory_node,
    farm_assessment_node,
    soil_health_node,
    water_sustainability_node,
    biodiversity_node,
    climate_risk_node,
    sustainability_scoring_node,
    action_planning_node,
    reporting_node
)

def human_approval_gate_routing(state: SustainAIState) -> Literal["reporting", "action_planning"]:
    """
    Conditional Edge: Checks if the operator locked the HITL clearance trigger.
    If the human flag is False, redirect state flow back to action re-evaluation or hold node execution.
    If human approved is True, promote state flow forward to compiling reports.
    """
    is_approved = state.get("human_approved", False)
    
    # In SustainAI, we demonstrate programmatic safety gates
    if is_approved:
        return "reporting"
    else:
        # Loop back pattern / stand-by state
        return "action_planning"

# 1. Initialize StateGraph with core SustainAI state schema
workflow = StateGraph(SustainAIState)

# 2. Inject Node blocks into active graph state
workflow.add_node("mcp_memory", mcp_memory_node)
workflow.add_node("farm_assessment", farm_assessment_node)
workflow.add_node("soil_health", soil_health_node)
workflow.add_node("water_sustainability", water_sustainability_node)
workflow.add_node("biodiversity", biodiversity_node)
workflow.add_node("climate_risk", climate_risk_node)
workflow.add_node("scoring", sustainability_scoring_node)
workflow.add_node("action_planning", action_planning_node)
workflow.add_node("reporting", reporting_node)

# 3. Configure directional graph edges (Node handoffs)
workflow.add_edge(START, "mcp_memory")
workflow.add_edge("mcp_memory", "farm_assessment")
workflow.add_edge("farm_assessment", "soil_health")
workflow.add_edge("soil_health", "water_sustainability")
workflow.add_edge("water_sustainability", "biodiversity")
workflow.add_edge("biodiversity", "climate_risk")
workflow.add_edge("climate_risk", "scoring")
workflow.add_edge("scoring", "action_planning")

# 4. Integrate conditional routing edges mapping Human-In-The-Loop thresholds
workflow.add_conditional_edges(
    "action_planning",
    human_approval_gate_routing,
    {
        "reporting": "reporting",
        "action_planning": "action_planning" # Loop/standby state
    }
)

workflow.add_edge("reporting", END)

# 5. Compile the entire multi-agent StateGraph
app = workflow.compile()

# Print state visualization structure if executed directly
if __name__ == "__main__":
    print("SustainAI Multi-Agent StateGraph compiled successfully!")
    print("\nStateGraph Nodes:")
    for node_name in workflow.nodes.keys():
         print(f" - [Node] {node_name}")
    print("\nConditional Route logic loaded on Human-In-The-Loop gate check [action_planning -> human_approval_gate_routing].")
