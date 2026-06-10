"""
SustainAI - MongoDB MCP Server Implementation
Represents a Model Context Protocol (MCP) server wrapping MongoDB as a persistent memory and context layer.
"""

import os
from typing import Any, Dict, List
from mcp.server import Server
from mcp.types import Tool, TextContent, ImageContent, EmbeddedResource
import pymongo
from pymongo import MongoClient
import json
from datetime import datetime

# Initialize the MCP Server
app = Server("sustainai-mongodb-mcp")

# Establish MongoDB Connection
# In production, retrieves from environment secrets. Defaults to a local cluster.
MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/sustainai")
client = MongoClient(MONGO_URI)
db = client.get_default_database()
assessments_col = db["assessments"]
profiles_col = db["farm_profiles"]

@app.list_tools()
async def list_tools() -> List[Tool]:
    """Expose MongoDB operations as standardized MCP capabilities."""
    return [
        Tool(
            name="store_farm_profile",
            description="Store or update a farm metadata profile in MongoDB.",
            input_schema={
                "type": "object",
                "properties": {
                    "name": {"type": "string", "description": "The name of the farm"},
                    "location": {"type": "string", "description": "Geographical location or GIS coordinates"},
                    "crop_type": {"type": "string", "description": "Primary crop species cultivated"},
                    "soil_type": {"type": "string", "description": "Soil physical composition"},
                    "farming_practices": {"type": "string", "description": "Farming practices (e.g. regenerative, conventional)"},
                    "water_source": {"type": "string", "description": "Primary irrigation source"},
                    "fertilizer_raw": {"type": "string", "description": "Fertilizers utilized"},
                    "pesticide_raw": {"type": "string", "description": "Pesticides or crop protection chemicals utilized"}
                },
                "required": ["name", "location", "crop_type"]
            }
        ),
        Tool(
            name="save_sustainability_assessment",
            description="Commit a finalized multi-agent ESG sustainability assessment result to MongoDB.",
            input_schema={
                "type": "object",
                "properties": {
                    "farm_name": {"type": "string"},
                    "location": {"type": "string"},
                    "overall_index": {"type": "integer", "description": "Overall score 0-100"},
                    "soil_score": {"type": "integer"},
                    "water_score": {"type": "integer"},
                    "biodiversity_score": {"type": "integer"},
                    "climate_resilience_score": {"type": "integer"},
                    "roadmap": {"type": "object", "description": "A 30/60/90 day action dictionary"},
                    "narrative_summary": {"type": "string"}
                },
                "required": ["farm_name", "overall_index"]
            }
        ),
        Tool(
            name="retrieve_past_assessments",
            description="Retrieve historical ESG assessments for a farm in order to match states and establish baselines.",
            input_schema={
                "type": "object",
                "properties": {
                    "location": {"type": "string", "description": "Location query to search inside database"},
                    "limit": {"type": "integer", "default": 5}
                }
            }
        ),
        Tool(
            name="compare_historical_progress",
            description="Examine multiple records in MongoDB to compile structural progress reports detailing index changes over time.",
            input_schema={
                "type": "object",
                "properties": {
                    "farm_name": {"type": "string"}
                },
                "required": ["farm_name"]
            }
        )
    ]

@app.call_tool()
async def call_tool(name: str, arguments: Dict[str, Any]) -> List[TextContent]:
    """Execute specific operations inside MongoDB connected clusters."""
    try:
        if name == "store_farm_profile":
            arguments["updated_at"] = datetime.utcnow().isoformat()
            result = profiles_col.update_one(
                {"name": arguments["name"]},
                {"$set": arguments},
                upsert=True
            )
            status = "created" if result.upserted_id else "updated"
            return [TextContent(
                type="text",
                text=f"Successfully {status} farm profile in MongoDB. Reference ID: {result.upserted_id or 'Existing'}"
            )]

        elif name == "save_sustainability_assessment":
            record = {
                **arguments,
                "timestamp": datetime.utcnow().isoformat()
            }
            res = assessments_col.insert_one(record)
            return [TextContent(
                type="text",
                text=f"committed assessment with ID {res.inserted_id} to MongoDB assessments collection."
            )]

        elif name == "retrieve_past_assessments":
            query = {}
            if "location" in arguments:
                query["location"] = {"$regex": arguments["location"], "$options": "i"}
            
            cursor = assessments_col.find(query).sort("timestamp", pymongo.DESCENDING).limit(arguments.get("limit", 5))
            results = []
            for doc in cursor:
                doc["_id"] = str(doc["_id"])
                results.append(doc)
            
            return [TextContent(
                type="text",
                text=json.dumps(results, indent=2) if results else "No prior records located in database index."
            )]

        elif name == "compare_historical_progress":
            farm_name = arguments["farm_name"]
            cursor = assessments_col.find({"farm_name": farm_name}).sort("timestamp", pymongo.ASCENDING)
            records = list(cursor)
            
            if len(records) < 2:
                return [TextContent(
                    type="text",
                    text=f"Insufficient evaluation history for '{farm_name}'. Only {len(records)} assessment(s) stored. Need at least 2 records for comparison."
                )]
            
            diffs = []
            for i in range(1, len(records)):
                prev = records[i-1]
                curr = records[i]
                diff = {
                    "prev_date": prev.get("timestamp"),
                    "curr_date": curr.get("timestamp"),
                    "prev_score": prev.get("overall_index"),
                    "curr_score": curr.get("overall_index"),
                    "index_delta": curr.get("overall_index", 0) - prev.get("overall_index", 0)
                }
                diffs.append(diff)
            
            return [TextContent(
                type="text",
                text=json.dumps({
                    "farm_name": farm_name,
                    "total_audits": len(records),
                    "milestones": diffs
                }, indent=2)
            )]
            
        else:
            raise ValueError(f"Unknown MCP tool request: {name}")

    except Exception as e:
        return [TextContent(
            type="text",
            text=f"MCP Error processing MongoDB tool transaction '{name}': {str(e)}"
        )]

if __name__ == "__main__":
    # Standard entrypoint for the MCP Server using stdio transport mapping
    import mcp.server.stdio
    import asyncio
    asyncio.run(mcp.server.stdio.start_server(app))
