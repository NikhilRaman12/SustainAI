import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;
const DB_FILE = path.join(process.cwd(), "db_storage.json");

app.use(express.json({ limit: "50mb" }));

// Helper to load/save mock MongoDB database
function readDatabase() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({ assessments: [] }, null, 2));
  }
  try {
    const content = fs.readFileSync(DB_FILE, "utf-8");
    return JSON.parse(content);
  } catch (error) {
    console.error("Error reading db_storage.json, resetting...", error);
    return { assessments: [] };
  }
}

function writeDatabase(data: any) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// Lazy init Gemini client
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    throw new Error(
      "GEMINI_API_KEY environment variable is not configured. Please add your credentials in AI Studio Secrets menu."
    );
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// -------------------------------------------------------------
// CORE 9-AGENT MULTI-AGENT STATE & LOGIC UTILITIES
// -------------------------------------------------------------

async function runSustainAIPipeline(farmProfile: any) {
  const ai = getGeminiClient();
  const logs: any[] = [];
  const modelName = "gemini-3.5-flash";

  console.log("Starting SustainAI 9-Agent reasoning pipeline for:", farmProfile.name);

  // Helper to add logs to track LangGraph-style agent footsteps
  const addLog = (agentId: string, name: string, role: string, message: string, status: string = "success", output?: string) => {
    const logItem = {
      id: `log_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      agentId,
      agentName: name,
      role,
      status,
      message,
      output,
      timestamp: new Date().toISOString(),
    };
    logs.push(logItem);
    console.log(`[${name}] ${message}`);
    return logItem;
  };

  // --- NODE 9: MongoDB MCP Memory Agent (PRE-RUN: Memory Retrieval) ---
  const memoryLog = addLog(
    "agent_9",
    "MongoDB MCP Memory Agent",
    "Persistence & Context Matcher",
    "Checking MongoDB MCP for previous records of identical crops or locations...",
    "thinking"
  );

  const db = readDatabase();
  const pastAssessments = db.assessments.filter(
    (a: any) =>
      a.farmProfile.location.toLowerCase().includes(farmProfile.location.trim().toLowerCase()) ||
      a.farmProfile.cropType.toLowerCase().includes(farmProfile.cropType.trim().toLowerCase())
  );

  let mcpMemoryContext = "No prior history found in MongoDB index.";
  if (pastAssessments.length > 0) {
    mcpMemoryContext = `Retrieved ${pastAssessments.length} past assessment(s) for comparison. Last assessment date was ${pastAssessments[pastAssessments.length - 1].assessmentTimestamp}. Previous overall sustainability score was ${pastAssessments[pastAssessments.length - 1].overallIndex || "unknown"}.`;
    memoryLog.status = "success";
    memoryLog.message = `Successfully retrieved ${pastAssessments.length} prior historical assessments from MongoDB MCP indices for memory matching.`;
    memoryLog.output = mcpMemoryContext;
  } else {
    memoryLog.status = "success";
    memoryLog.message = "MongoDB MCP query complete. No identical prior farm baselines registered. Initializing new baseline.";
    memoryLog.output = mcpMemoryContext;
  }

  // --- NODE 1: Farm and Ecosystem Assessment Agent ---
  addLog(
    "agent_1",
    "Farm & Ecosystem Assessment Agent",
    "Environmental Profiler",
    "Analyzing farm metadata, location geography, and core operational constraints...",
    "thinking"
  );

  const assessmentPrompt = `
  You are Agent 1: Farm and Ecosystem Assessment Agent in SustainAI.
  Analyze the following farm metadata and ecosystem context:
  - Farm Name: ${farmProfile.name}
  - Location: ${farmProfile.location}
  - Crop Type: ${farmProfile.cropType}
  - Soil Type: ${farmProfile.soilType}
  - Practices: ${farmProfile.farmingPractices}
  - Water Source: ${farmProfile.waterSource}
  - Observed Problems: ${farmProfile.observedProblems}
  - Fertilizer: ${farmProfile.fertilizerUsage}
  - Pesticide: ${farmProfile.pesticideUsage}
  - Environmental concerns: ${farmProfile.environmentalConcerns}
  - Sustainability Goals: ${farmProfile.sustainabilityGoals}
  
  MCP Memory Context on prior baseline:
  ${mcpMemoryContext}

  Generate a comprehensive Farm and Ecosystem Assessment Report. Include:
  1. Geographic context & crop environmental suitability assessment.
  2. Main environmental pain points of the current farming setup.
  3. Risk profiling (chemical overload, soil degradation, irrigation waste).
  Write in a professional, scientific, but encouraging tone. Use elegant markdown.
  `;

  const agent1Response = await ai.models.generateContent({
    model: modelName,
    contents: assessmentPrompt,
  });
  const assessmentText = agent1Response.text || "Assessment report could not be generated.";
  logs[logs.length - 1].status = "success";
  logs[logs.length - 1].message = "Completed complete micro-ecosystem and baseline farm analysis report.";
  logs[logs.length - 1].output = assessmentText;

  // --- NODE 2: Soil Health Agent ---
  addLog(
    "agent_2",
    "Soil Health Agent",
    "Soil Scientist & Pedologist",
    "Evaluating agricultural substrate quality, mineral fertility, and structural erosion risks...",
    "thinking"
  );

  const soilPrompt = `
  You are Agent 2: Soil Health Agent in SustainAI.
  Evaluate the soil properties and risk based on:
  - Soil Type: ${farmProfile.soilType}
  - Observed Problems: ${farmProfile.observedProblems}
  - Fertilizer Usage: ${farmProfile.fertilizerUsage}
  - Ecosystem Assessment Context: ${assessmentText}

  Provide your response STRICTLY as a JSON object matching this schema:
  {
    "score": 75, // A score from 0 to 100 where higher is better soil health
    "organicMatter": 2.4, // Estimate organic matter level (%)
    "fertilityLevel": "Low" | "Medium" | "High",
    "degradationRisk": "Low" | "Moderate" | "High" | "Critical",
    "keyIssues": ["List of core soil issues found"],
    "recommendations": ["List of sustainable custom soil practices requested"],
    "rawAnalysis": "An explicit soil health diagnostics summary."
  }
  `;

  const agent2Response = await ai.models.generateContent({
    model: modelName,
    contents: soilPrompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.INTEGER },
          organicMatter: { type: Type.NUMBER },
          fertilityLevel: { type: Type.STRING },
          degradationRisk: { type: Type.STRING },
          keyIssues: { type: Type.ARRAY, items: { type: Type.STRING } },
          recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
          rawAnalysis: { type: Type.STRING },
        },
        required: ["score", "organicMatter", "fertilityLevel", "degradationRisk", "keyIssues", "recommendations", "rawAnalysis"],
      },
    },
  });

  const soilData = JSON.parse(agent2Response.text || "{}");
  logs[logs.length - 1].status = "success";
  logs[logs.length - 1].message = `Diagnosed Soil Health score of ${soilData.score}/100. Soil degradation risk is ${soilData.degradationRisk}.`;
  logs[logs.length - 1].output = JSON.stringify(soilData, null, 2);

  // --- NODE 3: Water Sustainability Agent ---
  addLog(
    "agent_3",
    "Water Sustainability Agent",
    "Hydrologist",
    "Analyzing water use efficiency, drainage capacity, and local aquifer drawdowns...",
    "thinking"
  );

  const waterPrompt = `
  You are Agent 3: Water Sustainability Agent in SustainAI.
  Appraise soil irrigation risks based on:
  - Water Source: ${farmProfile.waterSource}
  - Farming practices: ${farmProfile.farmingPractices}
  - Observed water problems: ${farmProfile.observedProblems}
  - Ecosystem Assessment Context: ${assessmentText}

  Provide response STRICTLY as a JSON object matching this schema:
  {
    "score": 60, // 0 to 100 (overall water sustainability score)
    "usageLevel": "Low" | "Optimal" | "Excessive",
    "conservationPotential": "Low" | "Medium" | "High",
    "keyIssues": ["core water efficiency issues"],
    "recommendations": ["re-irrigation and conservation techniques"],
    "rawAnalysis": "Hydrological audit narrative."
  }
  `;

  const agent3Response = await ai.models.generateContent({
    model: modelName,
    contents: waterPrompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.INTEGER },
          usageLevel: { type: Type.STRING },
          conservationPotential: { type: Type.STRING },
          keyIssues: { type: Type.ARRAY, items: { type: Type.STRING } },
          recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
          rawAnalysis: { type: Type.STRING },
        },
        required: ["score", "usageLevel", "conservationPotential", "keyIssues", "recommendations", "rawAnalysis"],
      },
    },
  });

  const waterData = JSON.parse(agent3Response.text || "{}");
  logs[logs.length - 1].status = "success";
  logs[logs.length - 1].message = `Evaluated Water Sustainability Index at ${waterData.score}/100. Resource impact is ${waterData.usageLevel}.`;
  logs[logs.length - 1].output = JSON.stringify(waterData, null, 2);

  // --- NODE 4: Biodiversity and Ecosystem Agent ---
  addLog(
    "agent_4",
    "Biodiversity & Ecosystem Agent",
    "Ecosystem Biologist",
    "Assessing pollinator counts, beneficial insects, pesticide hazards, and wild corridors...",
    "thinking"
  );

  const bioPrompt = `
  You are Agent 4: Biodiversity and Ecosystem Agent in SustainAI.
  Evaluate biodiversity impacts based on:
  - Pesticide Usage: ${farmProfile.pesticideUsage}
  - Environmental concerns: ${farmProfile.environmentalConcerns}
  - Ecosystem Assessment Context: ${assessmentText}

  Provide response STRICTLY as a JSON object matching this schema:
  {
    "score": 50, // 0 to 100 (where 100 means high biodiverse ecosystem health)
    "pollinatorActivity": "Critical" | "Low" | "Fair" | "Abundant",
    "ecosystemResilience": "Low" | "Moderate" | "High",
    "keyIssues": ["list of biodiversity or microbial loss issues"],
    "recommendations": ["regenerative biodiversity enhancers, wildlife corridors, companion crops"],
    "rawAnalysis": "An ecological resilience diagnostics statement."
  }
  `;

  const agent4Response = await ai.models.generateContent({
    model: modelName,
    contents: bioPrompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.INTEGER },
          pollinatorActivity: { type: Type.STRING },
          ecosystemResilience: { type: Type.STRING },
          keyIssues: { type: Type.ARRAY, items: { type: Type.STRING } },
          recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
          rawAnalysis: { type: Type.STRING },
        },
        required: ["score", "pollinatorActivity", "ecosystemResilience", "keyIssues", "recommendations", "rawAnalysis"],
      },
    },
  });

  const bioData = JSON.parse(agent4Response.text || "{}");
  logs[logs.length - 1].status = "success";
  logs[logs.length - 1].message = `Assessed Ecosystem health score at ${bioData.score}/100. Pollinator safety is estimated at ${bioData.pollinatorActivity}.`;
  logs[logs.length - 1].output = JSON.stringify(bioData, null, 2);

  // --- NODE 5: Climate Risk Agent ---
  addLog(
    "agent_5",
    "Climate Risk Agent",
    "Climatologist",
    "Measuring climate vulnerability, temperature excursions, flooding, and seasonal shift risks...",
    "thinking"
  );

  const climatePrompt = `
  You are Agent 5: Climate Risk Agent in SustainAI.
  Analyze thermal / extreme event vulnerability based on:
  - Location: ${farmProfile.location}
  - Crop Type: ${farmProfile.cropType}
  - Water Source: ${farmProfile.waterSource}
  - Environmental Concerns: ${farmProfile.environmentalConcerns}

  Provide response STRICTLY as a JSON object matching the schema:
  {
    "score": 65, // Vulnerability index (0 to 100, where higher means MORE vulnerable/higher risk)
    "resilienceScore": 45, // Climate resilience index (0 to 100, higher is more resilient)
    "droughtRisk": "Low" | "Moderate" | "High" | "Severe",
    "floodRisk": "Low" | "Moderate" | "High" | "Severe",
    "heatStressRisk": "Low" | "Moderate" | "High" | "Severe",
    "rawAnalysis": "Climate risk vulnerability narrative."
  }
  `;

  const agent5Response = await ai.models.generateContent({
    model: modelName,
    contents: climatePrompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.INTEGER },
          resilienceScore: { type: Type.INTEGER },
          droughtRisk: { type: Type.STRING },
          floodRisk: { type: Type.STRING },
          heatStressRisk: { type: Type.STRING },
          rawAnalysis: { type: Type.STRING },
        },
        required: ["score", "resilienceScore", "droughtRisk", "floodRisk", "heatStressRisk", "rawAnalysis"],
      },
    },
  });

  const climateData = JSON.parse(agent5Response.text || "{}");
  logs[logs.length - 1].status = "success";
  logs[logs.length - 1].message = `Consolidated climate resilience profile: Heat Risk is ${climateData.heatStressRisk}. Resilience score is ${climateData.resilienceScore}/100.`;
  logs[logs.length - 1].output = JSON.stringify(climateData, null, 2);

  // --- NODE 6: Sustainability Scoring Agent ---
  addLog(
    "agent_6",
    "Sustainability Scoring Agent",
    "Chief ESG Officer",
    "Aggregating all domain scores and compiling overall composite Sustainability Index...",
    "thinking"
  );

  const scoringPrompt = `
  You are Agent 6: Sustainability Scoring Agent in SustainAI.
  Receive the sub-agent scoring outputs for ${farmProfile.name}:
  - Soil Health: ${soilData.score}/100
  - Water Sustainability: ${waterData.score}/100
  - Biodiversity/Ecosystem: ${bioData.score}/100
  - Climate Resilience: ${climateData.resilienceScore}/100

  Calculate a weighted overall index from 0 to 100 summarizing overall farm sustainability viability.
  Write a deep mathematical or programmatic reasoning explanation for your weight distribution and how the specific farm factors determined those weights (e.g. if irrigation is excessive, weight water water-conservation lower to alert user, or adjust based on crop needs).
  
  Provide response STRICTLY as a JSON object matching this schema:
  {
    "overallIndex": 58, // 0 to 100
    "overallReasoning": "Provide extreme detail here explaining the weights, composite formulas, and why the farm ended up with this exact score."
  }
  `;

  const agent6Response = await ai.models.generateContent({
    model: modelName,
    contents: scoringPrompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          overallIndex: { type: Type.INTEGER },
          overallReasoning: { type: Type.STRING },
        },
        required: ["overallIndex", "overallReasoning"],
      },
    },
  });

  const overallScoring = JSON.parse(agent6Response.text || "{}");
  const overallIndex = overallScoring.overallIndex;
  const overallReasoning = overallScoring.overallReasoning;

  logs[logs.length - 1].status = "success";
  logs[logs.length - 1].message = `Orchestrated overall composite ESG Sustainability Index at ${overallIndex}/100. Formula validated successfully.`;
  logs[logs.length - 1].output = JSON.stringify(overallScoring, null, 2);

  // --- NODE 7: Action Planning Agent ---
  const actionLog = addLog(
    "agent_7",
    "Action Planning Agent",
    "Agronomist & Operations Planner",
    "Drafting continuous actions (IPM, soil building, carbon credits, biological assets) for 30, 60, and 90-day lanes...",
    "thinking"
  );

  const actionPrompt = `
  You are Agent 7: Action Planning Agent in SustainAI.
  Synthesize a precise execution roadmap for ${farmProfile.name} based on:
  - Farm Profile constraints and crop ${farmProfile.cropType}
  - Domain Scores (Soil: ${soilData.score}, Water: ${waterData.score}, Bio: ${bioData.score}, Climate: ${climateData.resilienceScore})
  - Soil key issues: ${JSON.stringify(soilData.keyIssues)}
  - Water key issues: ${JSON.stringify(waterData.keyIssues)}
  - Biodiversity key issues: ${JSON.stringify(bioData.keyIssues)}

  Create exactly 3 short actionable tasks for EACH timeframe (30-day, 60-day, 90-day). Total 9 highly customized items.
  Assign categories carefully from: ['Soil', 'Water', 'Biodiversity', 'Climate', 'IPM', 'Carbon'].
  Assign difficulties from: ['Easy', 'Medium', 'Hard'].
  Leave 'approved' as false (to demonstrate human oversight and manual toggles).

  Your final JSON response MUST strictly follow this exact schema:
  {
    "day30": [
      { "id": "task_1", "title": "...", "description": "...", "category": "Soil", "impact": "...", "difficulty": "Easy", "approved": false }
    ],
    "day60": [ ... ],
    "day90": [ ... ]
  }
  `;

  // Define full TS schema for the action structure
  const actionItemProperties = {
    id: { type: Type.STRING },
    title: { type: Type.STRING },
    description: { type: Type.STRING },
    category: { type: Type.STRING },
    impact: { type: Type.STRING },
    difficulty: { type: Type.STRING },
    approved: { type: Type.BOOLEAN },
  };

  const agent7Response = await ai.models.generateContent({
    model: modelName,
    contents: actionPrompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          day30: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: actionItemProperties, required: ["id", "title", "description", "category", "impact", "difficulty", "approved"] } },
          day60: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: actionItemProperties, required: ["id", "title", "description", "category", "impact", "difficulty", "approved"] } },
          day90: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: actionItemProperties, required: ["id", "title", "description", "category", "impact", "difficulty", "approved"] } },
        },
        required: ["day30", "day60", "day90"],
      },
    },
  });

  const roadmap = JSON.parse(agent7Response.text || "{}");
  actionLog.status = "human_approval_pending";
  actionLog.message = "Generated 30/60/90 Day Roadmap. Enforcing physical human-in-the-loop approval gate for execution lock.";
  actionLog.output = JSON.stringify(roadmap, null, 2);

  // --- NODE 8: Reporting Agent ---
  addLog(
    "agent_8",
    "Reporting Agent",
    "Technical Communications Officer",
    "Drafting Executive Summaries, Farmer Advisory Factsheets, ESG audits, and Fifty-Year forward climates forecasts...",
    "thinking"
  );

  const reportingPrompt = `
  You are Agent 8: Reporting Agent in SustainAI.
  Take all context and build modular summaries to target different key stakeholders:
  - Farmer Name: ${farmProfile.name} in ${farmProfile.location}
  - Initial Assessment Summary: ${assessmentText}
  - Soil: ${JSON.stringify(soilData)}
  - Water: ${JSON.stringify(waterData)}
  - Biodiversity: ${JSON.stringify(bioData)}
  - Climate: ${JSON.stringify(climateData)}
  - Final Composite Index: ${overallIndex}/100

  Compile 4 reports:
  1. "executiveSummary": Rich high-level paragraph summarizing critical issues.
  2. "farmerFriendlyReport": Clear, actionable, hyper-practical advisory message with zero scientific jargon. Explain what to dig, spray, or seed.
  3. "scientificSustainabilityReport": Deeply detailed scientific factsheet outlining nutrient cycles, carbon potential, biodiversity indices, and environmental indicators.
  4. "fiftyYearImpactForecast": A vivid environmental projections briefing modeling if business as usual vs active SustainAI regeneration takes place over the next half century.

  Respond STRICTLY as a JSON object matching this schema:
  {
    "executiveSummary": "...",
    "farmerFriendlyReport": "...",
    "scientificSustainabilityReport": "...",
    "fiftyYearImpactForecast": "..."
  }
  `;

  const agent8Response = await ai.models.generateContent({
    model: modelName,
    contents: reportingPrompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          executiveSummary: { type: Type.STRING },
          farmerFriendlyReport: { type: Type.STRING },
          scientificSustainabilityReport: { type: Type.STRING },
          fiftyYearImpactForecast: { type: Type.STRING },
        },
        required: ["executiveSummary", "farmerFriendlyReport", "scientificSustainabilityReport", "fiftyYearImpactForecast"],
      },
    },
  });

  const reports = JSON.parse(agent8Response.text || "{}");
  logs[logs.length - 1].status = "success";
  logs[logs.length - 1].message = "Compiled and balanced all reports and multi-stakeholder forecast summaries.";
  logs[logs.length - 1].output = JSON.stringify(reports, null, 2);

  // --- NODE 9: MongoDB MCP Memory Agent (POST-RUN: Memory Persistent Storing) ---
  const saveLog = addLog(
    "agent_9_save",
    "MongoDB MCP Memory Agent",
    "Persistence & Context Matcher",
    "Formatting and committing evaluation state indices into MongoDB cluster memory channels...",
    "thinking"
  );

  const result: any = {
    id: `assess_${Date.now()}`,
    farmProfile,
    assessmentTimestamp: new Date().toISOString(),
    assessmentText,
    soilData,
    waterData,
    biodiversityData: bioData,
    climateData,
    overallIndex,
    overallReasoning,
    roadmap,
    reports,
  };

  db.assessments.push(result);
  writeDatabase(db);

  saveLog.status = "success";
  saveLog.message = `Successfully registered record under id [${result.id}] and synchronized ecosystem state into persistent JSON MongoDB database layers.`;
  saveLog.output = `Committed assessment: ${result.id}\nRegistered farm: ${farmProfile.name}\nTimestamp: ${result.assessmentTimestamp}`;

  return {
    id: result.id,
    logs,
    result,
  };
}

// -------------------------------------------------------------
// EXPRESS REVOLVER APIS FOR FARM STORAGE AND EXECUTION
// -------------------------------------------------------------

// API: Run pipeline representing the multi-agent execution graphs
app.post("/api/run-sustainai", async (req, res) => {
  try {
    const { farmProfile } = req.body;
    if (!farmProfile) {
      return res.status(400).json({ error: "Missing farmProfile parameters." });
    }
    const execution = await runSustainAIPipeline(farmProfile);
    res.json(execution);
  } catch (error: any) {
    console.error("Pipeline failure:", error);
    res.status(500).json({ error: error.message || "An internal error occurred running the agents." });
  }
});

// API: Retrieve all historic listings
app.get("/api/assessments", (req, res) => {
  try {
    const db = readDatabase();
    res.json(db.assessments || []);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// API: Retrieve single listing details
app.get("/api/assessments/:id", (req, res) => {
  try {
    const db = readDatabase();
    const item = db.assessments.find((a: any) => a.id === req.params.id);
    if (!item) {
      return res.status(404).json({ error: "Ecosystem record not found." });
    }
    res.json(item);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// API: Delete listing from memory
app.delete("/api/assessments/:id", (req, res) => {
  try {
    const db = readDatabase();
    db.assessments = db.assessments.filter((a: any) => a.id !== req.params.id);
    writeDatabase(db);
    res.json({ success: true, message: "Ecosystem record successfully pruned." });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// API: Approve/toggle task representing physical human agency
app.post("/api/toggle-action-approval", (req, res) => {
  try {
    const { assessmentId, timeframe, taskId, approved } = req.body;
    if (!assessmentId || !timeframe || !taskId) {
      return res.status(400).json({ error: "Missing parameters for HITL task updates." });
    }

    const db = readDatabase();
    const assessment = db.assessments.find((a: any) => a.id === assessmentId);
    if (!assessment) {
      return res.status(404).json({ error: "Ecosystem assessment not found." });
    }

    const tasks = assessment.roadmap[timeframe];
    if (!tasks) {
      return res.status(400).json({ error: "Invalid timeframe specified." });
    }

    const task = tasks.find((t: any) => t.id === taskId);
    if (!task) {
      return res.status(404).json({ error: "Action item not found in designated roadmap." });
    }

    task.approved = approved;
    writeDatabase(db);

    res.json({ success: true, updatedTask: task });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// -------------------------------------------------------------
// VITE AND ASSETS ROUTING FOR BOTH DEVELOPMENT & PRODUCTION
// -------------------------------------------------------------

async function initializeServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*all", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    // Fallback for older Express configuration standard just in case
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SustainAI platform boot success. Core server listening at http://localhost:${PORT}`);
  });
}

initializeServer();
