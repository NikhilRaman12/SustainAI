# -*- coding: utf-8 -*-
"""
SustainAI - MongoDB Model Context Protocol (MCP) Server
Implements an MCP-compliant server using pymongo as the direct context injection mechanism.
Provides custom tools for farm context ingestion and memory retrieval.
"""

import os
import json
from typing import List, Dict, Any, Optional
from mcp.server.fastmcp import FastMCP
from pymongo import MongoClient
from bson.objectid import ObjectId

# Initialize FastMCP Server Instance
mcp = FastMCP("SustainAI-MongoDB-MCP")

# Lazy initialization function for MongoDB Client Connection
def get_mongo_db():
    """
    Connects to target MongoDB cluster configured from secrets and retrieves database pointer.
    """
    mongo_uri = os.getenv("MONGODB_URI", "mongodb://localhost:27017/sustainai")
    client = MongoClient(mongo_uri)
    # Defaulting to database name 'sustainai'
    return client.get_database("sustainai")


# --- MCP RESEARCH & MEMORY RETRIEVAL TOOLS ---

@mcp.tool()
def search_prior_assessments(crop_type: str, region: str) -> str:
    """
    Search historical SustainAI assessments stored in MongoDB for prior crop types or geographic regions.
    Use this to retrieve previous environmental scores and agricultural baselines.
    """
    try:
        db = get_mongo_db()
        collection = db.get_collection("assessments")
        
        # Build query matching crop or region
        query = {
            "$or": [
                {"farmProfile.cropType": {"$regex": crop_type, "$options": "i"}},
                {"farmProfile.location": {"$regex": region, "$options": "i"}}
            ]
        }
        
        results = list(collection.find(query).sort("assessmentTimestamp", -1).limit(3))
        
        if not results:
            return "No historical assessments found in MongoDB matching the specified crop or region criteria."
            
        summary = f"Retrieved {len(results)} matches from MongoDB MCP Core:\n"
        for idx, doc in enumerate(results):
            summary += (
                f"\n--- MATCH {idx + 1} ({doc.get('assessmentTimestamp', 'unknown')}) ---\n"
                f"ID: {str(doc['_id'])}\n"
                f"Farm: {doc['farmProfile']['name']}\n"
                f"Composite Score: {doc.get('overallIndex', 'unknown')}/100\n"
                f"Soil Health: {doc.get('soilData', {}).get('score', 'N/A')}/100\n"
                f"Water Score: {doc.get('waterData', {}).get('score', 'N/A')}/100\n"
                f"Recommendations: {', '.join(doc.get('soilData', {}).get('keyIssues', []))}\n"
            )
        return summary
    except Exception as e:
        return f"MCP Engine Error searching database: {str(e)}. Defaulting to empty baseline."


@mcp.tool()
def save_farm_assessment(assessment_result_json: str) -> str:
    """
    Store a compiled SustainAI multi-agent assessment result into the primary MongoDB data cluster.
    Returns status confirmation and assigned MongoDB Object ID.
    """
    try:
        db = get_mongo_db()
        collection = db.get_collection("assessments")
        
        # Parse result data
        parsed_data = json.loads(assessment_result_json)
        
        # Insert document
        insert_id = collection.insert_one(parsed_data).inserted_id
        
        return f"Successfully committed assessment into MongoDB. Database Object ID: {str(insert_id)}."
    except Exception as e:
        return f"MCP Registry failed committing record: {str(e)}."


@mcp.tool()
def filter_unapproved_actions() -> str:
    """
    Queries active task planning logs in MongoDB to isolate items that are unapproved (Human-in-the-Loop pending gates).
    """
    try:
        db = get_mongo_db()
        collection = db.get_collection("assessments")
        
        # Retrieve all pending unapproved task documents
        pipeline = [
            {"$project": {
                "farmName": "$farmProfile.name",
                "roadmap": "$roadmap",
                "timestamp": "$assessmentTimestamp"
            }}
        ]
        
        results = list(collection.find({}, {"farmProfile.name": 1, "roadmap": 1}).limit(5))
        pending_list = []
        
        for doc in results:
            farm_name = doc.get("farmProfile", {}).get("name", "Unknown Farm")
            roadmap = doc.get("roadmap", {})
            for timeframe in ["day30", "day60", "day90"]:
                tasks = roadmap.get(timeframe, [])
                for t in tasks:
                    if not t.get("approved", False):
                        pending_list.append(f"- [{farm_name} - {timeframe}] Task '{t.get('title')}' - {t.get('description')}")
                        
        if not pending_list:
            return "All operational roadmap directives have been approved. Zero outstanding human gates pending."
            
        return "Pending Human Oversight Approvals Isolated:\n" + "\n".join(pending_list)
    except Exception as e:
        return f"MCP query failure: {str(e)}."


if __name__ == "__main__":
    # Start the FastMCP microservice
    print("Initializing SustainAI MongoDB MCP microservice on loopback controller...")
    mcp.run()
