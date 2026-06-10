"""
SustainAI - Local StateGraph Demo Executor
Demonstrates how to run the multi-agent SustainAI Python pipeline locally.
"""

import json
from .graph import app
from .state import SustainAIState, FarmProfileDict

def run_sustainai_local_demo():
    print("=========================================================================")
    print("           SustainAI Multi-Agent Pipeline Local Demo Execution           ")
    print("=========================================================================")

    # 1. Define high-fidelity sample farm metadata
    farm_input: FarmProfileDict = {
        "name": "Oakridge Organic Orchard",
        "location": "Central Valley, California, USA",
        "crop_type": "Almonds & Cover Crops (Clover, Rye)",
        "soil_type": "Sandy Loam with low clay fraction",
        "farming_practices": "Low-Tillage, Intercultural cover crop rotation, drip-nozzle irrigation",
        "water_source": "Groundwater pumped aquifer borehole and local canal",
        "observed_problems": "Slight salt accumulation in root profile, honeybee pollinator declines",
        "fertilizer_usage": "Synthetic liquid Nitrogen twice yearly (180 lbs/acre), compost manure",
        "pesticide_usage": "Synthetic insecticides (Neonicotinoids) for peach twig borers",
        "environmental_concerns": "Aridification, groundwater drawdown, bee death, wind soil erosion",
        "sustainability_goals": "Achieve organic transition, preserve biodiversity, reduce carbon footprints"
    }

    print(f"\n[Step 1] Loading Farm Metadata for: {farm_input['name']}")
    
    # 2. Setup initial state inputs for LangGraph
    initial_state: SustainAIState = {
        "farm_profile": farm_input,
        "human_approved": True, # Pre-approving roadmap actions to run all nodes through to END
        "agent_logs": [],
        "current_node": "START"
    }

    print("\n[Step 2] Executing StateGraph compile pipeline...")
    
    # 3. Invoking compiled graph with initial state inputs
    final_output = app.invoke(initial_state)

    print("\n=========================================================================")
    print("                     AGENT EXECUTION AUDIT TRAILS                        ")
    print("=========================================================================")
    for log in final_output.get("agent_logs", []):
        print(f"\n>>> [Node: {log['agent_name']}] - ({log['role']})")
        print(f"    Status:  {log['status'].upper()}")
        print(f"    Message: {log['message']}")
        if log.get("output"):
             print(f"    Output (Truncated): {log['output'][:180]}...")
    
    print("\n=========================================================================")
    print("                     FINAL COMPOSITE AUDIT RESULTS                      ")
    print("=========================================================================")
    print(f"Overall Sustainability Index Score: {final_output.get('overall_index')}/100")
    print(f"Composite ESG Reasoning:\n{final_output.get('overall_reasoning')}")
    
    print("\n[Step 4] Execution complete. State persisted into MongoDB MCP indices.")

if __name__ == "__main__":
    run_sustainai_local_demo()
