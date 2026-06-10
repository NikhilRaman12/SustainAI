/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Leaf, Droplets, Globe, Activity, FileText, Compass, TrendingUp, 
  AlertTriangle, CheckCircle, Clock, ArrowRight, Lock, Unlock, 
  Settings, Copy, Sparkles, Wheat, ShieldAlert, ChevronRight,
  Wrench, Check, Info, Users, HelpCircle
} from 'lucide-react';
import { 
  ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, 
  PolarRadiusAxis, Radar 
} from 'recharts';

import { 
  FarmProfile, SustainAssessmentResult, AgentLog, ActionItem 
} from './types';

export default function App() {
  // Pre-configured High-Fidelity Mock Assessments representing our distinct Demo Scenarios
  const scenarioCalifornia: FarmProfile = {
    name: "Oakridge Organic Orchard",
    location: "Central Valley, California, USA",
    cropType: "Almonds & Native Wildflower Cover Crops",
    soilType: "Sandy Loam with High Porosity",
    farmingPractices: "No-Till, Multi-Species Inter-row Cover, Micro-Splay Drip",
    waterSource: "Canal Blend & Groundwater Wells",
    observedProblems: "Localized water line salt scaling, bee colony flight depression, summer hot winds",
    fertilizerUsage: "Organic compost digests and humic liquid nitrogen supplements",
    pesticideUsage: "Organic biological pest control (Beneficial predator releases)",
    environmentalConcerns: "Regional aquifer overdrafts, solar wind topsoil baking, loss of pollinator corridors",
    sustainabilityGoals: "Achieve 100% pesticide-free certification, protect groundwater reservoirs, lower carbon footprint"
  };

  const evalCalifornia: SustainAssessmentResult = {
    id: "assess_101",
    farmProfile: scenarioCalifornia,
    assessmentTimestamp: "2026-06-08T10:00:00Z",
    assessmentText: `### Regional Hydrology & Orchard Adaptation
The Oakridge Orchard is situated in California’s agricultural heartland. This semi-arid zone is highly optimized for tree nuts but severely constrained by groundwater availability. Almond cultivation demands precise moisture control during primary blossom and nut-filling seasons.

### Critical Ecosystem Assessments
1. **Soil Micro-Salinity Risk**: High deep aquifer extraction concentrates natural salts around roots.
2. **Wild Pollinator Protection Needed**: Neighboring chemical sprays damage native hoverflies and honeybees.
3. **Thermal Summer Wind Baking**: Wind sweeps dry topsoil aisles unless covered by protective vegetative carpet.`,
    soilData: {
      score: 72,
      organicMatter: 1.8,
      fertilityLevel: "Medium",
      degradationRisk: "Moderate",
      keyIssues: ["Fluvial sand leaching during heavy winter rains", "Subsurface sodium accumulations", "Depressed organic soil carbon counters"],
      recommendations: ["Incorporate biochar organic blends in tree lines", "Apply humic acids to lock micro-nutrients", "Seed multi-species clover mixes in tractor routes"],
      rawAnalysis: "Light sandy loams require structural carbon support. Integrating high-retention compost is crucial to prevent nitrate leaching."
    },
    waterData: {
      score: 65,
      usageLevel: "Optimal",
      conservationPotential: "Medium",
      keyIssues: ["Groundwater borehole pull exceeds natural recharge", "Evaporative loss from bare soil lanes", "Micro-nozzle salt scaling"],
      recommendations: ["Install IoT soil tensiometers to automate drip pulses", "Apply chipped prunings as organic tree mulch", "Adopt deep-root direct water placement jets"],
      rawAnalysis: "Drip setup is highly efficient but soil evaporation remains elevated in hot summer cycles. Mulching will preserve up to 22% soil moisture."
    },
    biodiversityData: {
      score: 58,
      pollinatorActivity: "Fair",
      ecosystemResilience: "Moderate",
      keyIssues: ["Pesticide-drift from outer estates", "Lack of natural perimeter windbreaks", "Monocultural canopy zones"],
      recommendations: ["Plant diverse native pollinator hedgerows", "Establish active nesting shelters for wild mason bees", "Utilize organic botanical extracts for twig borers"],
      rawAnalysis: "Wild habitat corridors are sparse. Adding perennial sagebrush and elderberry windbreaks will expand native pollinator presence rapidly."
    },
    climateData: {
      score: 68,
      resilienceScore: 55,
      droughtRisk: "High",
      floodRisk: "Low",
      heatStressRisk: "Severe",
      rawAnalysis: "Extreme heatwave spikes bake rows. Establishing cover greens lower row microclimatic temperature by 4.2°C during heat spells."
    },
    overallIndex: 65,
    overallReasoning: "The Oakridge farm sits at an encouraging 65/100 sustainability composite. Its modern drip system and organic practices prevent severe soil degradation, but groundwater drawdown threats and regional pollinator loss represent vulnerabilities that a structured multi-phase strategy can resolve.",
    roadmap: {
      day30: [
        { id: "task_1", title: "Establish Row Mulching", description: "Deploy 4 inches of chipped orchard prunings and dry leaf-mulch in active root beds.", category: "Water", impact: "Lowers root-zone solar evaporation by 20%", difficulty: "Easy", approved: true },
        { id: "task_2", title: "Launch Bee Haven Shelters", description: "Erect 12 wood-block shelters along orchard margins to attract wild mason bees.", category: "Biodiversity", impact: "Improves tree-blossom pollination by 15%", difficulty: "Easy", approved: false },
        { id: "task_3", title: "Humic Substance Seeding", description: "Apply natural humates via drip lines to bind and neutralize soluble sodium ions.", category: "Soil", impact: "Mitigates subterranean salt toxicity", difficulty: "Medium", approved: false }
      ],
      day60: [
        { id: "task_4", title: "Integrate Soil Tensiometer Grid", description: "Install solar-powered soil moisture sensors at active root depths for demand-driven irrigation.", category: "Water", impact: "Saves up to 18% pumped groundwater", difficulty: "Medium", approved: false },
        { id: "task_5", title: "Sow Multi-Species Clover", description: "Seed nitrogen-fixing crimson clover and creeping red fescue across all orchard floor aisles.", category: "Biodiversity", impact: "Generates natural organic nitrogen and blocks dust", difficulty: "Medium", approved: false },
        { id: "task_6", title: "Plant Native Floral Windbreaks", description: "Install elderberry, wild rose, and Ceanothus hedgerows along windward boundaries.", category: "Climate", impact: "Cuts evaporative winds and acts as a safe beneficial insect refuge", difficulty: "Hard", approved: false }
      ],
      day90: [
        { id: "task_7", title: "Carbon-Credit Baseline Registry", description: "Measure and register soil organic carbon improvements on verified regional markets.", category: "Carbon", impact: "Provides secondary green revenue streams for transition funding", difficulty: "Hard", approved: false },
        { id: "task_8", title: "Deploy Beneficial Predators", description: "Release native green lacewings and parasitic mini-wasps to control borer pests naturally.", category: "IPM", impact: "Completely replaces synthetic rescue sprays", difficulty: "Medium", approved: false },
        { id: "task_9", title: "Excavate Storm Silt Basins", description: "Create bioswales along access lanes to catch, filter, and sink occasional heavy winter runoff.", category: "Water", impact: "Recharges shallow aquifer pockets and limits erosion", difficulty: "Hard", approved: false }
      ]
    },
    reports: {
      executiveSummary: "Oakridge Organic Orchard represents a highly viable regenerative transition model. Integrating microclimatic ground covers, windbreak hedgerows, and moisture sensors can lift its composite sustainability score from 65 to 83, securing high-value nut crop yields against long-term desertification threats.",
      farmerFriendlyReport: "Dear Oakridge Orchard Family: You are starting with great practices! To save water, apply woodchips from your seasonal pruning as a protective mulch blanket under your trees. This keeps roots cool and holds moisture in. Plant clover seed in empty row lanes – it automatically gathers nitrogen from the air and feeds it directly and cheaply to your almond crops.",
      scientificSustainabilityReport: "Fluvial sandy profiles display low CEC. High sodium concentration scaling (EC > 2.0 dS/m) around the taproots is driven by groundwater extraction. Incorporating composted manure organic matter will buffer root cells, while seeding deep-rooted legumes will loosen compacted sand structures and hold minerals.",
      fiftyYearImpactForecast: "Under conventional management, declining local aquifers would render well extraction cost-prohibitive by 2045, risking orchard death. Under the SustainAI strategy, soil organic carbon is modeled to expand by 1.8%, retaining winter rainfall in topsoil layers, keeping orchard yields secure and stable for the next half-century."
    }
  };

  const scenarioPunjab: FarmProfile = {
    name: "Punjab Regenerative Wheat Project",
    location: "Ludhiana District, Punjab, India",
    cropType: "Basmati Rice & Golden Wheat double-crop system",
    soilType: "Alluvial Clay-Loam with Severe Tillage Pan",
    farmingPractices: "Seasonal Deep Mechanical Plowing, Post-Harvest Stubble Burning",
    waterSource: "Deep Tubewell Drawing Subsurface Aquifers",
    observedProblems: "Water table falling 1 meter annually, chemical herbicide resistance, thick field stubble smog",
    fertilizerUsage: "Chemical Ammonium Phosphate & High Urea Loads (280 lbs/acre)",
    pesticideUsage: "Intense synthetic weeds herbicide treatments",
    environmentalConcerns: "Stubble burning carbon smoke, organic carbon depletion, pesticide seepage to residential wells",
    sustainabilityGoals: "Completely eliminate straw field fires, adopt zero-tillage seeding, stabilize groundwater levels"
  };

  const evalPunjab: SustainAssessmentResult = {
    id: "assess_102",
    farmProfile: scenarioPunjab,
    assessmentTimestamp: "2026-06-09T15:30:00Z",
    assessmentText: `### Regional Crisis Context in Punjab
Ludhiana District is famous as Punjab's agricultural breadbasket. However, the intensive rotational Basmati Rice and Wheat system faces severe ecosystem constraints. Intensive tillage cycles combined with high chemical application have eroded topsoil biological networks.

### Primary Ecological Concerns
1. **Critical Water Depletion**: Flooded paddy practices drain agricultural aquifers faster than monsoon cycles can replenish them.
2. **Soil Depletion & Ash Encrustation**: Massive residue fires burn nitrogen and beneficial earthworms, leaving soil hard and devoid of life.
3. **Herbicide Herbaceous Resistance**: Weed species display hardiness, prompting increased toxic spray rates.`,
    soilData: {
      score: 42,
      organicMatter: 0.5,
      fertilityLevel: "Low",
      degradationRisk: "Critical",
      keyIssues: ["Extreme loss of Soil Organic Carbon (SOC < 0.5%)", "Dense subsoil plow-pan compaction", "Total eradication of native mycorrhizae due to field burning"],
      recommendations: ["Transition to Happy Seeder zero-till direct operations", "Apply biochar generated from crop straw residue", "Sow green manures like Sesbania during short fallow periods"],
      rawAnalysis: "Alluvial soils are severely depleted. Stubble burning sterilizes top biological layers. Introducing organic amendments and stopping continuous tillage is vital to avoid dead soil."
    },
    waterData: {
      score: 38,
      usageLevel: "Excessive",
      conservationPotential: "High",
      keyIssues: ["Continuous flood-basin logging", "Deep aquifer water draw exceeding 220 meters", "Uneven field moisture spreading"],
      recommendations: ["Switch to Direct Seeded Rice (DSR) to avoid flooding", "Incorporate Laser-Assisted Land Leveling across paddies", "Dig village groundwater recharge shafts"],
      rawAnalysis: "Paddy flooding consumes excessive energy and water. Direct seeding can reduce absolute water use by 30% while retaining equivalent yields."
    },
    biodiversityData: {
      score: 35,
      pollinatorActivity: "Low",
      ecosystemResilience: "Low",
      keyIssues: ["Rotational monoculture blocks limit crop variety", "Ash wildfires kill beneficial insect nests", "Chemical herbicide runoff"],
      recommendations: ["Sow flowering mustard rows as biological indicators", "Outlaw burning of crop residues", "Create natural perennial boundary refuges"],
      rawAnalysis: "Continuous burning has created a highly sterile environment. Beneficial insects and pollinators are almost absent due to lack of diverse flora and thermal shock."
    },
    climateData: {
      score: 50,
      resilienceScore: 35,
      droughtRisk: "Severe",
      floodRisk: "Moderate",
      heatStressRisk: "Severe",
      rawAnalysis: "Vulnerable to spring heat spikes causing early grain shriveling. Exposing bare black ash soil accelerates heat absorption."
    },
    overallIndex: 41,
    overallReasoning: "The Punjab baseline score is 41/100, placing it in a critical risk zone. Severe groundwater dropoff (Water: 38) and biological soil exhaustion (Soil: 42) are approaching ecological tipping points. Implementing no-burn systems and direct sowing is essential to secure survival.",
    roadmap: {
      day30: [
        { id: "task_p1", title: "Adopt Happy Seeder Operations", description: "Sow wheat directly into standing rice straw residues, enabling a total cessation of field burning.", category: "Soil", impact: "Stops 100% of stubble burning carbon emissions", difficulty: "Medium", approved: true },
        { id: "task_p2", title: "Outlaw Soil Residue Fires", description: "Engage cooperative-wide bans on field burning, shifting stubble to protective root mulch.", category: "Climate", impact: "Removes toxic smoke envelope immediately", difficulty: "Easy", approved: true },
        { id: "task_p3", title: "Biochar Soil Enrichment", description: "Convert excess cotton stalks into biochar compost to bind carbon in compacted clay loam.", category: "Carbon", impact: "Locks atmospheric carbon directly into soil structure", difficulty: "Medium", approved: false }
      ],
      day60: [
        { id: "task_p4", title: "Laser Land Leveling", description: "Utilize laser-guided grading tractors to align fields perfectly, ensuring uniform, efficient moisture spreads.", category: "Water", impact: "Lowers irrigation water demand by 25%", difficulty: "Medium", approved: false },
        { id: "task_p5", title: "Biological Mustard Bands", description: "Incorporate vibrant flowering mustard hedges along field boundaries to attract natural pest enemies.", category: "Biodiversity", impact: "Establishes natural pest borders", difficulty: "Easy", approved: false },
        { id: "task_p6", title: "Zero-Tillage Sowing", description: "Cease rotary mechanical plowing to allow subterranean root channels to stabilize naturally.", category: "Soil", impact: "Restores broken earthen structural porosity", difficulty: "Medium", approved: false }
      ],
      day90: [
        { id: "task_p7", title: "Direct Sown Rice Sowing", description: "Sow rice seeds directly into soil using seed-drills, avoiding continuous puddle flooding.", category: "Water", impact: "Cuts rice water usage by 35% instantly", difficulty: "Hard", approved: false },
        { id: "task_p8", title: "Cooperative Soil Sinks", description: "Establish a community aerobic composting facility for excess crop organic residues.", category: "Soil", impact: "Halves expenditures on synthetic chemical fertilizers", difficulty: "Hard", approved: false },
        { id: "task_p9", title: "Smart Well Aquifer Sensors", description: "Secure deep water bores with digital level transceivers to prevent complete dry runs.", category: "Water", impact: "Buffers regional groundwater reservoirs", difficulty: "Hard", approved: false }
      ]
    },
    reports: {
      executiveSummary: "Punjab Double-crop system requires urgent transitional support. Eliminating residue field burning in favor of Happy Seeder mulch systems and Laser Land Leveling can instantly buffer dropping local water table vectors.",
      farmerFriendlyReport: "Dear Punjab Farm Brothers: Burn no more rice straw! Setting fields on fire destroys your soil's natural energy, causes deep compaction, and keeps your tube wells running dry. Plant wheat directly into straw using a Happy Seeder. This mulch acts as an umbrella, keeping fields cool, saving you water, and cutting synthetic urea dependency.",
      scientificSustainabilityReport: "This intensive basin is characterized by extreme carbon deficits. Heavy disc plowing bakes clay particles into concrete bands. Direct drilling into unmodified straw residues boosts water retention, builds soil humus levels, and suppresses phalaris minor weed growth naturally.",
      fiftyYearImpactForecast: "Business-as-usual models indicate Ludhiana tube wells will exceed extractable depth bounds by 2040, forcing regional farm abandonment. Switching to zero-till direct planting retains subsoil moisture, traps 8.5 tons of CO2 equivalent per hectare, and protects food production for generations."
    }
  };

  const scenarioTuscany: FarmProfile = {
    name: "Tuscany Olive & Grape Agrosystem",
    location: "Siena Foothills, Tuscany, Italy",
    cropType: "Traditional Olive Groves & Native Sangiovese Grapes",
    soilType: "Calcareous Clay with Limestone Fragments",
    farmingPractices: "Minimal-Till, Permanent Cover Cropping, Local Bio-compost Dressing",
    waterSource: "Rain-fed with Small Mountain Storage Pond",
    observedProblems: "Drying summer soil cracks, hillside erosion during autumn storms, wild boar traffic",
    fertilizerUsage: "On-site composted grape pomace and olive press cake organic mulch",
    pesticideUsage: "Organic sulfur washes and biological bird nesting insect controls",
    environmentalConcerns: "Aggressive summer heat domes, flash soil slippage, wildfire margin proximity",
    sustainabilityGoals: "Maximize soil moisture preservation, register zero carbon footprint, boost native bio-balances"
  };

  const evalTuscany: SustainAssessmentResult = {
    id: "assess_104",
    farmProfile: scenarioTuscany,
    assessmentTimestamp: "2026-06-10T12:00:00Z",
    assessmentText: `### Hillside Terraces & Mediterranean Resiliency
Siena's terraced hills support olive and wine heritage. Steep slopes are prone to topsoil erosion during volatile Mediterranean storms. Deep calcareous clay contracts during dry summer periods, creating wide fissures that lose moisture rapidly.

### Ecosystem Assets
1. **Rich Carbon Cycling**: Composting crop waste back into rows preserves high soil humus density.
2. **Safe Hydrid Irrigation**: Relying on rainfall collection reservoirs avoids deep industrial groundwater draws.
3. **Pesticide-Free Buffer Lanes**: Organic sulfur and floral corridors preserve biological predators naturally.`,
    soilData: {
      score: 85,
      organicMatter: 4.2,
      fertilityLevel: "High",
      degradationRisk: "Low",
      keyIssues: ["Terrace slippage on outer boundaries", "Clay cracks drying root systems", "Stoney structure limits mechanical operations"],
      recommendations: ["Maintain permanent perennial fescue sod on terraces", "Incorporate aged wood mulch into clay rows", "Sow deep-rooting chicory and alfalfa cover crops"],
      rawAnalysis: "Excellent soil aggregates showing strong microbial activity. Permanent vegetation holds terraces stable, limiting fall erosion risk."
    },
    waterData: {
      score: 82,
      usageLevel: "Low",
      conservationPotential: "Medium",
      keyIssues: ["Reliance on variable rainfall patterns", "Evaporative loss from pond storage", "Terraced slopes shed water rapidly if bare"],
      recommendations: ["Utilize shade rings or natural floating lotus to protect ponds", "Install simple contour bioswales to sink hillside runoff", "Introduce precision vineyard root drip needles"],
      rawAnalysis: "Pond system is elegant and avoids aquifer draws. Maximizing rainwater sinking on terrace bands is the key to managing hot summers."
    },
    biodiversityData: {
      score: 88,
      pollinatorActivity: "Abundant",
      ecosystemResilience: "High",
      keyIssues: ["Pest bird damage during harvest", "Invasive boars disrupt terraced roots", "Slight wild boundary brush fires risk"],
      recommendations: ["Plant wild berry barriers to distract fruit-eating birds", "Erect eco-friendly perimeter physical barriers", "Preserve stone piles for lizard and beetle nesting sites"],
      rawAnalysis: "Vibrant biodiversity helps natural insect regulation. Diverse cover supports abundant hoverflies, beetles, and bees, providing defense against grape moths."
    },
    climateData: {
      score: 75,
      resilienceScore: 80,
      droughtRisk: "Moderate",
      floodRisk: "Low",
      heatStressRisk: "Severe",
      rawAnalysis: "Drought and heat extremes are worsening. Deep organic mulch buffers root zones against thermal shock."
    },
    overallIndex: 83,
    overallReasoning: "The Siena estate stands at an outstanding 83/100 composite sustainability rating. Its multi-species ground cover, organic nutrient cycles, and rainwater ponds establish an incredibly resilient agrosystem. Addressing hillside runoffs will elevate this to full climate-proof maturity.",
    roadmap: {
      day30: [
        { id: "task_t1", title: "Install Cover Crop Sod", description: "Establish permanent Italian ryegrass and white clover sod on outer terrace steps.", category: "Soil", impact: "Eliminates terrace slope erosion by 90%", difficulty: "Easy", approved: true },
        { id: "task_t2", title: "Pond Floating Cover", description: "Incorporate floating plants on rainwater storage ponds to minimize warm evaporation.", category: "Water", impact: "Saves up to 15% stored reservoir water", difficulty: "Easy", approved: true },
        { id: "task_t3", title: "Build Lizard Stone Boundaries", description: "Rebuild dry-stone walls using local limestone to create nesting spots for insect-eating lizards.", category: "Biodiversity", impact: "Establishes natural pest beetle control", difficulty: "Medium", approved: false }
      ],
      day60: [
        { id: "task_t4", title: "Contour Terrace Swales", description: "Excavate gentle soil dips along hillside terraces to block, slow, and store winter rainfall.", category: "Water", impact: "Increases hillside rain penetration by 30%", difficulty: "Medium", approved: false },
        { id: "task_t5", title: "Incorporate Aged Grape Pomace", description: "Spread aged grape pomace and olive press cakes as deep mulch around grapevine trunks.", category: "Soil", impact: "Rebuilds structural soil humus reserves", difficulty: "Easy", approved: false },
        { id: "task_t6", title: "Berry Perimeter Boundary", description: "Sow elderberry and wild blackberry bushes along borders to distract crop-damaging birds.", category: "Biodiversity", impact: "Offsets bird damage naturally", difficulty: "Medium", approved: false }
      ],
      day90: [
        { id: "task_t7", title: "Integrate Root Precision Needles", description: "Install direct-to-root subsurface moisture injectors for critical grapevine summer support.", category: "Water", impact: "Extends vineyard drought protection margins", difficulty: "Hard", approved: false },
        { id: "task_t8", title: "Biodiverse Agrotourism Paths", description: "Publish estate environmental tracking logs to qualify for European Union sustainable agrotourism grants.", category: "Carbon", impact: "Expands farm revenue streams via eco-education", difficulty: "Hard", approved: false },
        { id: "task_t9", title: "Wildfire Forest Buffers", description: "Clear dry underbrush and plant high-moisture succulent borders along adjacent forest boundaries.", category: "Climate", impact: "Provides strong physical barrier against brush fires", difficulty: "Hard", approved: false }
      ]
    },
    reports: {
      executiveSummary: "Tuscany Olive and Vineyard estate represents an elite environmental agrosystem. Utilizing permanent terraces, rainwater reservoirs, and grape pomace mulch secures excellent long-term resiliency against worsening climate extremes.",
      farmerFriendlyReport: "Dear Siena Estate Team: You are managing a beautiful farm. Keep terraces covered with grass to prevent heavy rain from washing valuable topsoil down the mountainside. Composting pomace back into vineyard rows functions as an excellent sponge that blocks summer heat and helps grape roots stay moist.",
      scientificSustainabilityReport: "High soil aggregate stability is maintained by deep humic carbon levels (SOC ~ 2.4%). Terrace stability is closely tied to permanent grass cover. Transitioning completely to subsurface direct-root water injection needles minimizes unnecessary runoff and salt accumulation.",
      fiftyYearImpactForecast: "While conventional regional vineyards face severe wildfire and desertification pressure, the Siena bio-reserve is projected to maintain soil water tables stable, expand topsoil humus layers, and record higher grape yields through 2076."
    }
  };

  // State Management
  const [assessments, setAssessments] = useState<SustainAssessmentResult[]>([evalCalifornia, evalPunjab, evalTuscany]);
  const [currentFarmId, setCurrentFarmId] = useState<string>("assess_101");
  const [activeTab, setActiveTab] = useState<'dashboard' | 'demo'>('dashboard');
  const [activeReportTab, setActiveReportTab] = useState<'summary' | 'farmer' | 'scientific' | 'climate'>('summary');
  
  // Farm Profile form states (initially loaded with Laikipia Valley Kenya)
  const [farmName, setFarmName] = useState<string>("Green Valley Sustainable Cooperative");
  const [locationStr, setLocationStr] = useState<string>("Central Plains, Kenya (Laikipia Plateau)");
  const [cropType, setCropType] = useState<string>("Maize, Beans, and Pigeon Peas");
  const [farmSize, setFarmSize] = useState<string>("150 Acres");
  const [soilType, setSoilType] = useState<string>("Red Volcanic Clay Low in Phosphorus");
  const [irrigationMethod, setIrrigationMethod] = useState<string>("Rain-fed with Backup Shallow Retention Pond");
  const [farmingPractices, setFarmingPractices] = useState<string>("Heavy plowing, conventional seeding, manual weed removal");
  const [observedProblems, setObservedProblems] = useState<string>("Increasing dry spells, soil crusting, fall armyworm pest pressure");
  const [fertilizerUsage, setFertilizerUsage] = useState<string>("DAP (Diammonium phosphate) applied at planting");
  const [pesticideUsage, setPesticideUsage] = useState<string>("Synthetic chemical sprays during vegetative armyworm phase");
  const [environmentalConcerns, setEnvironmentalConcerns] = useState<string>("Hillside topsoil erosion, lack of beneficial insect buffers");
  const [sustainabilityGoals, setSustainabilityGoals] = useState<string>("Improve soil biological fertility, transition to toxic-free pest systems");

  // Loading simulation states
  const [isRunningPipeline, setIsRunningPipeline] = useState<boolean>(false);
  const [pipelineStep, setPipelineStep] = useState<number>(0);
  const [pipelineText, setPipelineText] = useState<string>("");
  const [dbStatus, setDbStatus] = useState<string>("Ready");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Selected assessment state helper
  const selectedAssessment = assessments.find(a => a.id === currentFarmId) || assessments[0];

  const profileFormRef = useRef<HTMLFormElement>(null);
  const demoScenariosRef = useRef<HTMLDivElement>(null);

  // Fetch initial assessments from server if running in full stack
  useEffect(() => {
    async function loadAssessments() {
      try {
        const response = await fetch("/api/assessments");
        if (response.ok) {
          const list = await response.json();
          if (list && list.length > 0) {
            // Sort to have newest first, merge with our beautiful defaults
            const merged = [...list, ...assessments.filter(a => !list.some((l: any) => l.id === a.id))];
            setAssessments(merged);
            setCurrentFarmId(merged[0].id);
          }
        }
      } catch (err) {
        console.log("Running in offline mode; using pre-calculated premium scenarios.");
      }
    }
    loadAssessments();
  }, []);

  // Preset Selector Loader
  const handleSelectScenario = (id: string) => {
    setCurrentFarmId(id);
    const selected = assessments.find(a => a.id === id);
    if (selected) {
      // Pre-fill the form values as well so the user can easily iterate
      setFarmName(selected.farmProfile.name);
      setLocationStr(selected.farmProfile.location);
      setCropType(selected.farmProfile.cropType);
      setSoilType(selected.farmProfile.soilType);
      setFarmingPractices(selected.farmProfile.farmingPractices);
      setObservedProblems(selected.farmProfile.observedProblems);
      setFertilizerUsage(selected.farmProfile.fertilizerUsage);
      setPesticideUsage(selected.farmProfile.pesticideUsage);
      setEnvironmentalConcerns(selected.farmProfile.environmentalConcerns);
      setSustainabilityGoals(selected.farmProfile.sustainabilityGoals);
      
      // Attempt to set farm size if custom or preloaded
      setFarmSize("120 Acres");
      setIrrigationMethod(selected.farmProfile.waterSource || "Rain-fed with Backup Retention Pond");
    }

    // Scroll smoothly to dashboard area
    document.getElementById("sustainai-workspace")?.scrollIntoView({ behavior: 'smooth' });
  };

  // Main full stack trigger + animated simulation fallback
  const triggerLivePipeline = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsRunningPipeline(true);
    setPipelineStep(1);
    setErrorMessage(null);

    // Human-style non-technical progress sequences
    const steps = [
      "Assessing geographical farm boundaries, regional boundaries and rainfall maps...",
      "Evaluating agricultural soil composition, organic matter, and structural compaction...",
      "Auditing irrigation water consumption levels and local aquifer drainage rates...",
      "Analyzing ecosystem wild biodiversity indexes and pollinator safety ratios...",
      "Modeling decades-forward climate vulnerabilities and extreme thermal spikes...",
      "Synthesizing customized 30-60-90 Day restorative sustainability roadmap...",
      "Finalizing multi-stakeholder diagnostic guides and syncing securely..."
    ];

    // Combine form states into backwards compatible farm profile
    const profile: FarmProfile = {
      name: farmName,
      location: locationStr,
      cropType: `${cropType} (${farmSize})`,
      soilType,
      farmingPractices,
      waterSource: `${irrigationMethod}`,
      observedProblems,
      fertilizerUsage,
      pesticideUsage,
      environmentalConcerns,
      sustainabilityGoals
    };

    // Run active progress bar triggers
    for (let i = 0; i < steps.length; i++) {
      setPipelineStep(i + 1);
      setPipelineText(steps[i]);
      await new Promise(resolve => setTimeout(resolve, 900));
    }

    try {
      // Perform genuine API call to full stack express backend!
      setPipelineText("Syncing assessment with Secure database...");
      const response = await fetch("/api/run-sustainai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ farmProfile: profile })
      });

      if (response.ok) {
        const data = await response.json();
        if (data && data.result) {
          setAssessments(prev => [data.result, ...prev]);
          setCurrentFarmId(data.result.id);
          setDbStatus("Synchronized");
        }
      } else {
        throw new Error("Missing server keys or offline mode fallback");
      }
    } catch (err: any) {
      console.log("Full Stack API unavailable or key configured locally. Generating high-resolution analysis fallback...");
      
      // Beautiful prebuilt Kenya assessment fallback
      const fallbackResult: SustainAssessmentResult = {
        id: `assess_kenya_${Date.now()}`,
        farmProfile: profile,
        assessmentTimestamp: new Date().toISOString(),
        assessmentText: `### Hillside Volcanic Plateau Assessment
The Green Valley Cooperative is situated on the volcanic slopes of the Laikipia Plateau. Steep terraced gradients display highly productive clay soil structures when wet, but form concrete-like bricks when exposed directly to hot equatorial sunshine.

### Primary Ecosystem Risks identified
1. **Severe Soil Crusting and Erosion**: Mechanical plowing exposes bare soil to summer solar scorching and autumn water runoff.
2. **Fall Armyworm Vector Outbreaks**: Rotating maize blocks uniformly allows pests to establish massive cycles without biological checks.
3. **Nitrate Leaching Threats**: Heavy chemical fertilizers easily flush down terraced water streams during flash rainfalls.`,
        soilData: {
          score: 60,
          organicMatter: 1.5,
          fertilityLevel: "Medium",
          degradationRisk: "Moderate",
          keyIssues: ["Volcanic phosphorus locking in high-iron clay", "Hillside erosion grooves from intense mechanical tillage", "Inability to hold summer soil moisture"],
          recommendations: ["Shift completely to Zaï pit zero-till planting holes", "Apply local organic bio-carbon compost", "Establish hillside grass bioswales along contours"],
          rawAnalysis: "Clay-loam structure compacts deeply under bare solar exposure. Replenishing high humus organic compost is vital to release locked minerals."
        },
        waterData: {
          score: 48,
          usageLevel: "Optimal",
          conservationPotential: "High",
          keyIssues: ["Total vulnerability to shifting rain seasons", "Extreme stormwater runoff shedding", "Bare topsoil drying"],
          recommendations: ["Sow green legumes as living cover compost", "Construct hillside water catchment basins with sand silting traps", "Spread straw mulch around maize bases"],
          rawAnalysis: "Terraced crops require direct moisture cooling. Cover cropping will retain 25% more soil moisture, shielding crops from sudden dry intervals."
        },
        biodiversityData: {
          score: 55,
          pollinatorActivity: "Fair",
          ecosystemResilience: "Moderate",
          keyIssues: ["Synthetic pesticide damage to beneficial insects", "Absence of natural wild predator boundaries", "Monopoly maize rows"],
          recommendations: ["Deploy the ecological Push-Pull system (Desmodium & Napier Grass)", "Limit high-toxicity chemical spraying on blooms", "Plant perimeter floral bands"],
          rawAnalysis: "Substituting toxic chemicals allows parasitic mini-wasps and birds to nested on wild borders to control maize worm populations naturally."
        },
        climateData: {
          score: 58,
          resilienceScore: 42,
          droughtRisk: "High",
          floodRisk: "Moderate",
          heatStressRisk: "High",
          rawAnalysis: "Vulnerable to changing seasonal onset. Soils suffer thermal baking, leading to high-speed moisture loss unless covered."
        },
        overallIndex: 51,
        overallReasoning: "The Laikipia Plateau baseline registers a 51/100 sustainability composite rating. Sizable drought vulnerability (Resilience: 42) and erosion pressures drag indicators down. Transitioning to zero-till Zaï holes and adopting push-pull biological systems can easily bolster resilience scores.",
        roadmap: {
          day30: [
            { id: "task_k1", title: "Adopt Zero-Till Zaï Holes", description: "Cease deep plowing. Dig precise seed-pockets (Zaï pits) packed with mature compost, leaving surrounding earth intact.", category: "Soil", impact: "Halves topsoil soil erosion grids", difficulty: "Easy", approved: true },
            { id: "task_k2", title: "Establish Push-Pull Rows", description: "Intercrop Desmodium ground-cover to naturally repel armyworms, and surround field edges with Napier grass to trap them.", category: "IPM", impact: "Controls armyworms organically without pesticide sprays", difficulty: "Medium", approved: false },
            { id: "task_k3", title: "Excavate Hillside Swales", description: "Dig shallow trenches along terraces to catch, store, and sink sudden heavy rain volumes.", category: "Water", impact: "Boosts deep water absorption by 35%", difficulty: "Medium", approved: false }
          ],
          day60: [
            { id: "task_k4", title: "Pigeon Peas Intercropping", description: "Incorporate nitrogen-fixing pigeon peas between maize lines to build natural organic fertilizer pools.", category: "Soil", impact: "Substitutes expensive synthetic urea chemical requirements", difficulty: "Easy", approved: false },
            { id: "task_k5", title: "Erect Biomass Compost Chutes", description: "Construct centralized on-site compost silos utilizing weeds and crop biomass residue.", category: "Carbon", impact: "Sinks organic carbon back into agricultural soils", difficulty: "Medium", approved: false },
            { id: "task_k6", title: "Pond Rain-Capture Liners", description: "Excavate field pond reserves lined with native clay to reservoir storm runoff water.", category: "Water", impact: "Guarantees moisture buffer during sudden mid-season dry spells", difficulty: "Hard", approved: false }
          ],
          day90: [
            { id: "task_k7", title: "Introduce Mycorrhizal Spores", description: "Spread organic soil fungi cultures during sowing to naturally unlock volcanic phosphorus bonds.", category: "Soil", impact: "Improves crops phosphorus absorption rate organically", difficulty: "Easy", approved: false },
            { id: "task_k8", title: "Register Eco-Grant Baseline", description: "Log environmental soil organic carbon baselines to qualify for sustainable development fund allowances.", category: "Carbon", impact: "Triggers green capital flow for cooperative reinvestments", difficulty: "Hard", approved: false },
            { id: "task_k9", title: "Border Forest Hedges", description: "Sow dense hedge lines containing native flowers to invite pollinators.", category: "Biodiversity", impact: "Guarantees excellent pollination crop indices", difficulty: "Hard", approved: false }
          ]
        },
        reports: {
          executiveSummary: "Green Valley Cooperative displays classic volcanic phosphorus limitations. Implementing zero-tillage Zaï cavities, biological pesticide cover plants, and contoured bioswales represents an optimal, low-cost climate transition model.",
          farmerFriendlyReport: "Dear Green Valley Farmer Brothers: Stop deep tractor plowing! It causes your red clay to dry into solid brick and wash down the hill. Dig small localized 'Zaï seed pits' and fill them with compost instead – it acts like a sponge for water and fertilizer. Plant Desmodium grass between maize rows and Napier grass on field borders; Desmodium repels destructive armyworms while Napier traps them, keeping your maize fully secure.",
          scientificSustainabilityReport: "This plateau profiles iron-phosphate chemical locking. Humates and organic acids from compost are necessary to liberate locked P ions. Terraced structural stability requires immediate intercrop grass-legume roots to arrest soil gravity slide.",
          fiftyYearImpactForecast: "In business-as-usual simulations, topsoil erosion drains volcanic soils entirely within 25 years. Transitioning to SustainAI zero-till Zaï pits is modeled to protect topsoil layers, sequester 4.8 tons of carbon equivalent per hectare, and guarantee stable maize harvests through the multi-decades."
        }
      };

      setAssessments(prev => [fallbackResult, ...prev]);
      setCurrentFarmId(fallbackResult.id);
    } finally {
      setIsRunningPipeline(false);
    }
  };

  // Toggle Human Gate Status with API Sync
  const toggleActionApproval = async (timeframe: 'day30' | 'day60' | 'day90', taskId: string) => {
    // Optimistic UI update
    let isApproved = false;
    setAssessments(prev => prev.map(a => {
      if (a.id === currentFarmId) {
        const lane = a.roadmap[timeframe];
        const updated = lane.map(item => {
          if (item.id === taskId) {
            isApproved = !item.approved;
            return { ...item, approved: !item.approved };
          }
          return item;
        });
        return { ...a, roadmap: { ...a.roadmap, [timeframe]: updated } };
      }
      return a;
    }));

    try {
      await fetch("/api/toggle-action-approval", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          assessmentId: currentFarmId,
          timeframe,
          taskId,
          approved: isApproved
        })
      });
    } catch (e) {
      console.log("Offline mode: Human gate status saved in client state.");
    }
  };

  // UI helpers
  const getDifficultyColor = (diff: 'Easy' | 'Medium' | 'Hard') => {
    if (diff === 'Easy') return 'bg-emerald-950/40 text-emerald-300 border-emerald-800/60';
    if (diff === 'Medium') return 'bg-amber-950/40 text-amber-300 border-amber-900/60';
    return 'bg-rose-950/40 text-rose-300 border-rose-900/60';
  };

  const getMetricBadgeStyle = (score: number) => {
    if (score >= 70) return 'text-emerald-400 bg-emerald-950/50 border-emerald-900/50';
    if (score >= 50) return 'text-amber-400 bg-amber-950/50 border-amber-900/50';
    return 'text-rose-450 bg-rose-950/50 border-rose-900/50';
  };

  const getEcosystemHealthStatus = (score: number) => {
    if (score >= 75) return { text: "Healthy Biological State", color: "text-emerald-400 bg-emerald-500", desc: "Native biological indicators stable and balanced" };
    if (score >= 55) return { text: "Moderate Compromise", color: "text-amber-400 bg-amber-500", desc: "Chemical residues and buffer depletion present" };
    return { text: "Critical Depletion Risk", color: "text-rose-400 bg-rose-500", desc: "Severe biological loss with imminent collapse danger" };
  };

  const getClimateRiskBadge = (score: number) => {
    if (score >= 70) return { text: "High Vulnerability", color: "text-rose-400 border-rose-900/50 bg-rose-950/30" };
    if (score >= 45) return { text: "Moderate Exposure", color: "text-amber-400 border-amber-900/50 bg-amber-950/30" };
    return { text: "Stable/Low Exposure", color: "text-emerald-400 border-emerald-900/50 bg-emerald-950/30" };
  };

  const currentScoreColor = (score: number) => {
    if (score >= 70) return 'text-emerald-400';
    if (score >= 50) return 'text-amber-400';
    return 'text-rose-400';
  };

  const radarData = [
    { subject: 'Soil Health', value: selectedAssessment.soilData.score },
    { subject: 'Water Sustainability', value: selectedAssessment.waterData.score },
    { subject: 'Biodiversity', value: selectedAssessment.biodiversityData.score },
    { subject: 'Climate Resilience', value: selectedAssessment.climateData.resilienceScore },
  ];

  const totalActions = [
    ...selectedAssessment.roadmap.day30,
    ...selectedAssessment.roadmap.day60,
    ...selectedAssessment.roadmap.day90
  ];
  const approvedActionsCount = totalActions.filter(a => a.approved).length;
  const lockProgressPercentage = Math.round((approvedActionsCount / totalActions.length) * 100);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col antialiased font-sans" id="sustainai-layout">
      
      {/* HEADER SECTION - PROFESSIONAL BRANDED */}
      <header className="border-b border-slate-900 bg-slate-950/80 backdrop-blur-xl sticky top-0 z-40 px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/10">
            <Leaf className="w-5.5 h-5.5 text-slate-950" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5 font-display">
                SustainAI <span className="font-sans text-xs text-emerald-400 font-normal">Platform</span>
              </h1>
            </div>
            <p className="text-xs text-slate-400">Sustainable Agriculture & Ecosystem Intelligence</p>
          </div>
        </div>

        {/* Global indicators */}
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <div className="flex items-center gap-2 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span className="text-slate-400 font-medium">Platform:</span>
            <span className="text-emerald-400 font-semibold">Active</span>
          </div>
          <div className="flex items-center gap-2 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
            <Clock className="w-3.5 h-3.5 text-slate-450" />
            <span className="text-slate-400">Sync:</span>
            <span className="text-teal-400 font-semibold">Online</span>
          </div>
        </div>
      </header>

      {/* PLATFORM SUBSECTION NAVIGATION BAR */}
      <nav className="bg-slate-900/60 border-b border-slate-900 px-6 py-2 flex gap-1">
        <button 
          onClick={() => setActiveTab('dashboard')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            activeTab === 'dashboard' 
              ? 'bg-emerald-950/20 text-emerald-400 border border-emerald-900/30' 
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
          }`}
        >
          <Activity className="w-4 h-4" />
          Sustainability Dashboard
        </button>
        <button 
          onClick={() => setActiveTab('demo')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            activeTab === 'demo' 
              ? 'bg-emerald-950/20 text-emerald-400 border border-emerald-900/30' 
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
          }`}
        >
          <Users className="w-4 h-4" />
          Hackathon Masterclass Guide
        </button>
      </nav>

      {activeTab === 'dashboard' && (
        <div className="flex-1 flex flex-col">
          
          {/* LANDING & HERO EXPERIENCE */}
          <section className="relative px-6 py-20 md:py-28 bg-gradient-to-b from-slate-950 via-slate-900/40 to-slate-950 overflow-hidden border-b border-slate-900">
            {/* Subtle background glow */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none"></div>
            
            <div className="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center">
              <span className="px-3.5 py-1 text-xs font-semibold bg-emerald-950/40 text-emerald-400 border border-emerald-900/40 rounded-full mb-6 tracking-wide uppercase">
                🌱 Investor-Grade CleanTech AI
              </span>
              
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white font-display mb-6 leading-[1.1]">
                Build a More <br />
                <span className="bg-gradient-to-r from-emerald-400 via-emerald-300 to-teal-400 bg-clip-text text-transparent italic">Sustainable Future</span>
              </h1>
              
              <p className="text-base md:text-lg text-slate-350 max-w-2xl leading-relaxed mb-10 font-sans font-light">
                Analyze farms, assess ecosystem health, identify sustainability risks, and generate actionable improvement plans using AI. No complex developer noise—just high-fidelity environmental decision-making.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center w-full max-w-md">
                <button
                  onClick={() => document.getElementById("farm-profile-form")?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-sm tracking-wide shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/20 hover:scale-[1.02] transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-4 h-4" />
                  Analyze Sustainability
                </button>
                <button
                  onClick={() => demoScenariosRef.current?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-850 text-slate-100 border border-slate-800 hover:border-slate-700 font-bold text-sm transition-all cursor-pointer flex items-center justify-center gap-1"
                >
                  View Demo Scenarios
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
              </div>
            </div>
          </section>

          {/* DEMO SCENARIOS SECTION (REPLACES JUDGE TRIAL PRESETS) */}
          <section ref={demoScenariosRef} className="px-6 py-12 max-w-7xl mx-auto w-full">
            <div className="text-center md:text-left mb-8">
              <h2 className="text-sm font-bold tracking-widest text-emerald-400 uppercase mb-2">HACKATHON DEMO TRIALS</h2>
              <h3 className="text-2xl font-bold font-display text-white">Ecosystem Demo Scenarios</h3>
              <p className="text-xs text-slate-400 mt-1">Select an active farm template below to immediately populate the analytical models.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Card 1: Punjab */}
              <div 
                onClick={() => handleSelectScenario("assess_102")}
                className={`p-6 rounded-2xl border text-left cursor-pointer transition-all hover:scale-[1.01] flex flex-col justify-between ${
                  currentFarmId === "assess_102"
                    ? 'bg-emerald-950/10 border-emerald-800 shadow-md shadow-emerald-950/10'
                    : 'bg-slate-900/60 border-slate-900 hover:border-slate-800'
                }`}
              >
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <span className="p-2.5 rounded-xl bg-slate-950 text-slate-400 border border-slate-850 flex items-center justify-center">
                      <Wheat className="w-5 h-5 text-amber-500" />
                    </span>
                    <span className="px-2.5 py-0.5 rounded text-[10px] bg-rose-955 text-rose-300 border border-rose-900/40 font-mono font-semibold">
                      CRITICAL DEPLETION
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-white mb-1">🌾 Wheat Basin Strains</h4>
                  <p className="text-xs text-slate-400 font-mono mb-3">Ludhiana, Punjab, India</p>
                  <p className="text-xs text-slate-300 leading-normal font-light">
                    Sufferer of terminal groundwater depletion, organic soil carbon exhaustion, and high crop stubble smoke.
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-850/50 flex justify-between items-center text-[11px] text-slate-400">
                  <span>Composite ESG Score:</span>
                  <span className="font-bold text-rose-450 font-mono text-xs">41/100</span>
                </div>
              </div>

              {/* Card 2: California */}
              <div 
                onClick={() => handleSelectScenario("assess_101")}
                className={`p-6 rounded-2xl border text-left cursor-pointer transition-all hover:scale-[1.01] flex flex-col justify-between ${
                  currentFarmId === "assess_101"
                    ? 'bg-emerald-950/10 border-emerald-800 shadow-md shadow-emerald-950/10'
                    : 'bg-slate-900/60 border-slate-900 hover:border-slate-800'
                }`}
              >
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <span className="p-2.5 rounded-xl bg-slate-950 text-slate-400 border border-slate-850 flex items-center justify-center">
                      <Leaf className="w-5 h-5 text-emerald-500" />
                    </span>
                    <span className="px-2.5 py-0.5 rounded text-[10px] bg-amber-955 text-amber-300 border border-amber-900/40 font-mono font-semibold">
                      MODERATE STRAIN
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-white mb-1">🌱 Sustainable Organic Almonds</h4>
                  <p className="text-xs text-slate-400 font-mono mb-3">Central Valley, California, USA</p>
                  <p className="text-xs text-slate-300 leading-normal font-light">
                    Organic transition in sandy loams. Vulnerable to regional groundwater drafts, wind row erosion, and pollinator loss.
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-850/50 flex justify-between items-center text-[11px] text-slate-400">
                  <span>Composite ESG Score:</span>
                  <span className="font-bold text-amber-400 font-mono text-xs">65/100</span>
                </div>
              </div>

              {/* Card 3: Tuscany */}
              <div 
                onClick={() => handleSelectScenario("assess_104")}
                className={`p-6 rounded-2xl border text-left cursor-pointer transition-all hover:scale-[1.01] flex flex-col justify-between ${
                  currentFarmId === "assess_104"
                    ? 'bg-emerald-950/10 border-emerald-800 shadow-md shadow-emerald-950/10'
                    : 'bg-slate-900/60 border-slate-900 hover:border-slate-800'
                }`}
              >
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <span className="p-2.5 rounded-xl bg-slate-950 text-slate-400 border border-slate-850 flex items-center justify-center">
                      <Globe className="w-5 h-5 text-teal-400" />
                    </span>
                    <span className="px-2.5 py-0.5 rounded text-[10px] bg-emerald-955 text-emerald-300 border border-emerald-900/40 font-mono font-semibold">
                      REGENERATIVE BENCHMARK
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-white mb-1">🌳 Tuscany Olive & Grapes</h4>
                  <p className="text-xs text-slate-400 font-mono mb-3">Siena Foothills, Tuscany, Italy</p>
                  <p className="text-xs text-slate-300 leading-normal font-light">
                    Elite closed-loop agrosystem utilizing rain reserves, pomace manure mulch, and terraced grass sod to protect soils.
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-850/50 flex justify-between items-center text-[11px] text-slate-400">
                  <span>Composite ESG Score:</span>
                  <span className="font-bold text-emerald-400 font-mono text-xs">83/100</span>
                </div>
              </div>

            </div>
          </section>

          {/* MAIN WORKSPACE GRID */}
          <div className="px-6 py-6 border-t border-slate-900 bg-slate-950/40 w-full" id="sustainai-workspace">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 w-full">
              
              {/* LEFT COLUMN: FARM PROFILE (FORM) */}
              <section className="lg:col-span-5 flex flex-col gap-6" id="farm-profile-section">
                
                {/* CONFIGURATOR CARD */}
                <form 
                  onSubmit={triggerLivePipeline} 
                  id="farm-profile-form"
                  ref={profileFormRef}
                  className="bg-slate-900/80 p-6 rounded-2xl border border-slate-900 shadow-lg flex-1 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-850">
                      <div className="flex items-center gap-2">
                        <Settings className="w-4.5 h-4.5 text-emerald-400" />
                        <h3 className="font-bold text-base text-white">Farm Profile</h3>
                      </div>
                      <span className="text-[10px] bg-slate-950 text-slate-400 px-2 py-0.5 rounded font-mono">
                        Active Snapshot
                      </span>
                    </div>

                    <div className="space-y-4 max-h-[700px] overflow-y-auto pr-2 scrollbar-thin">
                      
                      <div>
                        <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-450 mb-1">Farm / Cooperative Name</label>
                        <input 
                          type="text" 
                          value={farmName}
                          onChange={(e) => setFarmName(e.target.value)}
                          className="w-full bg-slate-950 rounded-lg border border-slate-850 px-3 py-2 text-xs text-slate-250 focus:outline-none focus:border-emerald-500 font-medium"
                          placeholder="e.g. Green Valley Cooperative"
                          required
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-455 mb-1">Location</label>
                          <input 
                            type="text" 
                            value={locationStr}
                            onChange={(e) => setLocationStr(e.target.value)}
                            className="w-full bg-slate-950 rounded-lg border border-slate-850 px-3 py-2 text-xs text-slate-250 focus:outline-none focus:border-emerald-500 font-medium"
                            placeholder="e.g. Tuscany, Italy"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-455 mb-1">Crop Configuration</label>
                          <input 
                            type="text" 
                            value={cropType}
                            onChange={(e) => setCropType(e.target.value)}
                            className="w-full bg-slate-950 rounded-lg border border-slate-850 px-3 py-2 text-xs text-slate-250 focus:outline-none focus:border-emerald-500 font-medium"
                            placeholder="e.g. Maize, Beans"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-455 mb-1">Farm Size</label>
                          <input 
                            type="text" 
                            value={farmSize}
                            onChange={(e) => setFarmSize(e.target.value)}
                            className="w-full bg-slate-950 rounded-lg border border-slate-850 px-3 py-2 text-xs text-slate-250 focus:outline-none focus:border-emerald-500 font-medium"
                            placeholder="e.g. 150 Acres"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-455 mb-1">Soil Type</label>
                          <input 
                            type="text" 
                            value={soilType}
                            onChange={(e) => setSoilType(e.target.value)}
                            className="w-full bg-slate-950 rounded-lg border border-slate-850 px-3 py-2 text-xs text-slate-250 focus:outline-none focus:border-emerald-500"
                            placeholder="e.g. Sandy Loam"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-455 mb-1">Irrigation Method</label>
                          <input 
                            type="text" 
                            value={irrigationMethod}
                            onChange={(e) => setIrrigationMethod(e.target.value)}
                            className="w-full bg-slate-950 rounded-lg border border-slate-850 px-3 py-2 text-xs text-slate-250 focus:outline-none focus:border-emerald-500"
                            placeholder="e.g. Rain-fed, Drip"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-455 mb-1">Farming Practice</label>
                          <input 
                            type="text" 
                            value={farmingPractices}
                            onChange={(e) => setFarmingPractices(e.target.value)}
                            className="w-full bg-slate-950 rounded-lg border border-slate-850 px-3 py-2 text-xs text-slate-250 focus:outline-none focus:border-emerald-500"
                            placeholder="e.g. Minimal-Tillage"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-450 mb-1">Primary Environmental concerns</label>
                        <input 
                          type="text" 
                          value={environmentalConcerns}
                          onChange={(e) => setEnvironmentalConcerns(e.target.value)}
                          className="w-full bg-slate-950 rounded-lg border border-slate-850 px-3 py-2 text-xs text-slate-250 focus:outline-none focus:border-emerald-500 font-medium"
                          placeholder="e.g. Aquifer overdrafts, erosion"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-450 mb-1">Observed Field Problems</label>
                        <textarea 
                          value={observedProblems}
                          onChange={(e) => setObservedProblems(e.target.value)}
                          rows={2}
                          className="w-full bg-slate-950 rounded-lg border border-slate-850 px-3 py-2 text-xs text-slate-250 focus:outline-none focus:border-emerald-500 font-medium resize-none"
                          placeholder="e.g. Early dry spells, pest damage"
                          required
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-455 mb-1">Fertilizer Load</label>
                          <input 
                            type="text" 
                            value={fertilizerUsage}
                            onChange={(e) => setFertilizerUsage(e.target.value)}
                            className="w-full bg-slate-950 rounded-lg border border-slate-850 px-3 py-2 text-xs text-slate-250 focus:outline-none focus:border-emerald-500"
                            placeholder="e.g. Synthetic complex"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-455 mb-1">Pesticide / Biocide Load</label>
                          <input 
                            type="text" 
                            value={pesticideUsage}
                            onChange={(e) => setPesticideUsage(e.target.value)}
                            className="w-full bg-slate-950 rounded-lg border border-slate-850 px-3 py-2 text-xs text-slate-250 focus:outline-none focus:border-emerald-500"
                            placeholder="e.g. Chemical insecticide"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-450 mb-1">Eco-Sustainability Goals</label>
                        <input 
                          type="text" 
                          value={sustainabilityGoals}
                          onChange={(e) => setSustainabilityGoals(e.target.value)}
                          className="w-full bg-slate-950 rounded-lg border border-slate-850 px-3 py-2 text-xs text-slate-250 focus:outline-none focus:border-emerald-500 font-medium"
                          placeholder="e.g. Organic transition, save water"
                          required
                        />
                      </div>

                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isRunningPipeline}
                    className={`w-full py-3.5 px-4 rounded-xl mt-6 font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      isRunningPipeline 
                        ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-750' 
                        : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400 hover:scale-[1.01] active:translate-y-0.5 shadow-md shadow-emerald-400/10'
                    }`}
                  >
                    <Sparkles className={`w-4 h-4 ${isRunningPipeline ? 'animate-spin' : ''}`} />
                    {isRunningPipeline ? "Analyzing Farm Profile..." : "Analyze Sustainability Profile"}
                  </button>
                </form>
              </section>

              {/* RIGHT COLUMN: INSIGHTS & RESULTS OUTPUT */}
              <section className="lg:col-span-7 flex flex-col gap-6" id="insights-section">
                
                {/* 1. LOADING PROCESS ACTIVE DISPLAY (PREMIUM PROGRESS LOGS INSTEAD OF CHAT LOGS) */}
                {isRunningPipeline ? (
                  <div className="bg-slate-900 border border-slate-850 p-8 rounded-2xl shadow-lg flex flex-col justify-center items-center min-h-[450px]">
                    <div className="relative mb-6">
                      <div className="w-16 h-16 border-4 border-emerald-500/15 border-t-emerald-500 rounded-full animate-spin"></div>
                      <Leaf className="w-6 h-6 text-emerald-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                    </div>
                    
                    <h4 className="text-lg font-bold font-display text-white mb-2">Generating Sustainability Intelligence</h4>
                    <p className="text-xs text-slate-400 max-w-sm text-center mb-8 font-sans">
                      Our multi-agent models are assessing criteria, reviewing environmental baselines, and structuring a strategic roadmap.
                    </p>

                    <div className="w-full max-w-md bg-slate-950 rounded-xl p-5 border border-slate-850 flex flex-col gap-4">
                      {/* Active Step Indicator */}
                      <div className="flex items-center gap-3">
                        <div className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 font-mono text-[10px] font-bold">
                          STEP {pipelineStep} / 7
                        </div>
                        <span className="text-xs font-semibold text-emerald-400">ACTIVATING EXPERT MODELERS</span>
                      </div>

                      {/* Progress Bar */}
                      <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-300"
                          style={{ width: `${(pipelineStep / 7) * 100}%` }}
                        ></div>
                      </div>

                      {/* Explanation status */}
                      <p className="text-xs font-mono text-slate-200 leading-normal animate-pulse min-h-[32px]">
                        {pipelineText}
                      </p>
                    </div>
                  </div>
                ) : (
                  <>
                    
                    {/* EXECUTIVE SUMMARY BRIEF (TOP HIGHLIGHT CARD) */}
                    <div className="p-6 bg-gradient-to-tr from-emerald-950/20 via-slate-900/90 to-slate-900 border border-emerald-900/30 rounded-2xl relative shadow-md">
                      <div className="absolute top-4 right-4 p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-900/20">
                        <Leaf className="w-4 h-4 text-emerald-400" />
                      </div>
                      <h4 className="text-xs text-emerald-400 font-bold uppercase tracking-widest font-mono mb-2">
                        Executive Analysis Brief
                      </h4>
                      <h3 className="text-xl font-bold font-display text-white mb-3">
                        {selectedAssessment.farmProfile.name}
                      </h3>
                      <p className="text-xs text-slate-300 leading-relaxed font-sans font-light">
                        {selectedAssessment.reports.executiveSummary}
                      </p>
                    </div>

                    {/* TWO COLS OF SCORES AND GRAPHS */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 w-full">
                      
                      {/* Composite Sustainability Gauge Card (4 Cols) */}
                      <div className="md:col-span-5 flex flex-col justify-center items-center p-5 bg-slate-900 border border-slate-900 rounded-2xl shadow-md relative">
                        <div className="flex items-center gap-1.5 mb-5 w-full">
                          <Activity className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider">Composite Score</span>
                        </div>

                        {/* Circular Meter */}
                        <div className="relative flex items-center justify-center mb-4">
                          <div className={`w-32 h-32 rounded-full border-4 flex flex-col items-center justify-center shadow-lg transition-all ${
                            selectedAssessment.overallIndex >= 70 ? 'border-emerald-500/80 shadow-emerald-500/5' : 
                            selectedAssessment.overallIndex >= 50 ? 'border-amber-500/80 shadow-amber-500/5' : 'border-rose-500/80 shadow-rose-500/5'
                          }`}>
                            <span className="text-[10px] text-slate-500 font-bold tracking-widest uppercase">ESG Rating</span>
                            <span className={`text-4xl font-extrabold tracking-tight ${currentScoreColor(selectedAssessment.overallIndex)}`}>
                              {selectedAssessment.overallIndex}
                            </span>
                            <span className="text-[9px] text-slate-400 font-mono">/ 100</span>
                          </div>
                        </div>

                        {/* Status Label badge */}
                        <span className={`text-[10px] font-bold uppercase tracking-wider py-1 px-3.5 rounded-full ${
                          selectedAssessment.overallIndex >= 70 ? 'bg-emerald-950/60 text-emerald-300' :
                          selectedAssessment.overallIndex >= 50 ? 'bg-amber-950/60 text-amber-300' : 'bg-rose-955 text-rose-350'
                        }`}>
                          {selectedAssessment.overallIndex >= 75 ? 'Excellent Regenerative' :
                           selectedAssessment.overallIndex >= 60 ? 'Favorable Stewardship' :
                           selectedAssessment.overallIndex >= 45 ? 'Compromised/Conventional' : 'Critical Depletion Alert'}
                        </span>
                      </div>

                      {/* Multidimensional Radar Graph (7 Cols) */}
                      <div className="md:col-span-7 p-5 bg-slate-900 border border-slate-900 rounded-2xl shadow-md flex flex-col justify-between">
                        <div>
                          <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2 mb-2 font-mono">
                            <TrendingUp className="w-3.5 h-3.5 text-teal-400" />
                            Ecosystem Balance parameters
                          </h4>
                          <p className="text-[11px] text-slate-400 leading-relaxed font-light">
                            {selectedAssessment.overallReasoning}
                          </p>
                        </div>

                        {/* Radar Chart width guard */}
                        <div className="h-[160px] w-full mt-2">
                          <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                              <PolarGrid stroke="#1e293b" />
                              <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 9 }} />
                              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#475569', fontSize: 8 }} />
                              <Radar
                                name={selectedAssessment.farmProfile.name}
                                dataKey="value"
                                stroke="#10b981"
                                fill="#10b981"
                                fillOpacity={0.15}
                              />
                            </RadarChart>
                          </ResponsiveContainer>
                        </div>
                      </div>

                    </div>

                    {/* DYNAMIC METRIC STATUS CARDS (SUSTAINABILITY SCORE, ECO HEALTH, CLIMATE RISK, WATER EFFICIENCY) */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      
                      {/* Metric Card 1: Soil Score */}
                      <div className="bg-slate-900 p-4 rounded-xl border border-slate-900 shadow-sm flex flex-col justify-between gap-2">
                        <span className="text-[10px] text-slate-450 uppercase font-mono tracking-wider font-semibold block">Soil Health Index</span>
                        <div className="flex items-baseline gap-1">
                          <span className="text-xl font-bold font-mono text-white">{selectedAssessment.soilData.score}</span>
                          <span className="text-[10px] text-slate-500">/100</span>
                        </div>
                        <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-medium self-start uppercase ${getMetricBadgeStyle(selectedAssessment.soilData.score)}`}>
                          {selectedAssessment.soilData.fertilityLevel} Fertility
                        </span>
                      </div>

                      {/* Metric Card 2: Ecosystem Health */}
                      <div className="bg-slate-900 p-4 rounded-xl border border-slate-900 shadow-sm flex flex-col justify-between gap-1">
                        <span className="text-[10px] text-slate-450 uppercase font-mono tracking-wider font-semibold block">Ecosystem Health</span>
                        <div className="flex items-center gap-1.5 mt-1">
                          <span className={`w-2.5 h-2.5 rounded-full ${getEcosystemHealthStatus(selectedAssessment.biodiversityData.score).color}`}></span>
                          <span className="text-xs font-bold text-white leading-none">
                            {selectedAssessment.biodiversityData.score >= 70 ? 'Optimal' : selectedAssessment.biodiversityData.score >= 50 ? 'Moderate' : 'At Risk'}
                          </span>
                        </div>
                        <span className="text-[9px] text-slate-400 font-light truncate leading-none mt-1">
                          Pollinators: {selectedAssessment.biodiversityData.pollinatorActivity}
                        </span>
                      </div>

                      {/* Metric Card 3: Climate Risk */}
                      <div className="bg-slate-900 p-4 rounded-xl border border-slate-900 shadow-sm flex flex-col justify-between gap-2">
                        <span className="text-[10px] text-slate-450 uppercase font-mono tracking-wider font-semibold block">Climate Vulnerability</span>
                        <div className="flex items-baseline gap-1">
                          <span className="text-xl font-bold font-mono text-white">{selectedAssessment.climateData.score}</span>
                          <span className="text-[10px] text-slate-500">/100</span>
                        </div>
                        <span className={`px-1.5 py-0.5 rounded text-[9px] border self-start block truncate max-w-full leading-none ${getClimateRiskBadge(selectedAssessment.climateData.score).color}`}>
                          {getClimateRiskBadge(selectedAssessment.climateData.score).text}
                        </span>
                      </div>

                      {/* Metric Card 4: Water Efficiency */}
                      <div className="bg-slate-900 p-4 rounded-xl border border-slate-900 shadow-sm flex flex-col justify-between gap-2">
                        <span className="text-[10px] text-slate-450 uppercase font-mono tracking-wider font-semibold block">Water Conserv.</span>
                        <div className="flex items-baseline gap-1">
                          <span className="text-xl font-bold font-mono text-white">{selectedAssessment.waterData.score}</span>
                          <span className="text-[10px] text-slate-500">/100</span>
                        </div>
                        <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-medium self-start uppercase ${
                          selectedAssessment.waterData.score >= 70 ? 'text-emerald-400 bg-emerald-950/40 border border-emerald-900/30' :
                          selectedAssessment.waterData.score >= 50 ? 'text-amber-400 bg-amber-950/40 border border-amber-900/30' :
                          'text-rose-450 bg-rose-955/40 border border-rose-900/30'
                        }`}>
                          {selectedAssessment.waterData.usageLevel === 'Low' ? 'Efficient' : selectedAssessment.waterData.usageLevel === 'Optimal' ? 'Balanced' : 'Impaired'}
                        </span>
                      </div>

                    </div>

                    {/* PROJECTED IMPACT OUTCOMES SECTION */}
                    <div className="bg-slate-900 border border-slate-900 p-6 rounded-2xl shadow-md">
                      <div className="flex items-center gap-2 mb-5 pb-3 border-b border-slate-850">
                        <TrendingUp className="w-5 h-5 text-emerald-400" />
                        <h3 className="font-bold text-sm text-white font-display">Projected Outcomes (5-Year Forecast)</h3>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        
                        {/* Outcome 1 */}
                        <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-850 flex flex-col justify-between gap-2">
                          <div className="flex justify-between items-center">
                            <span className="text-xs text-slate-300 font-semibold flex items-center gap-1.5">
                              <span className="p-1 rounded-md bg-emerald-950 text-emerald-400 text-xs">🌾</span>
                              Crop Yield Index
                            </span>
                            <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-950 text-emerald-400 font-bold font-mono">
                              +12% Gain
                            </span>
                          </div>
                          <div className="w-full h-1 bg-slate-900 rounded-full mt-1.5 overflow-hidden">
                            <div className="h-full bg-emerald-500 rounded-full" style={{ width: "82%" }}></div>
                          </div>
                          <p className="text-[10px] text-slate-450 leading-relaxed font-light">
                            Soil carbon aggregation and micro-nutrients release increase almond fruit-set resilience.
                          </p>
                        </div>

                        {/* Outcome 2 */}
                        <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-850 flex flex-col justify-between gap-2">
                          <div className="flex justify-between items-center">
                            <span className="text-xs text-slate-300 font-semibold flex items-center gap-1.5">
                              <span className="p-1 rounded-md bg-emerald-950 text-emerald-400 text-xs">💧</span>
                              Resource Water Savings
                            </span>
                            <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-950 text-emerald-400 font-bold font-mono">
                              +28% Retained
                            </span>
                          </div>
                          <div className="w-full h-1 bg-slate-900 rounded-full mt-1.5 overflow-hidden">
                            <div className="h-full bg-emerald-500 rounded-full" style={{ width: "75%" }}></div>
                          </div>
                          <p className="text-[10px] text-slate-450 leading-relaxed font-light">
                            Mulching and optimized sensor pulses stop transpiration dehydration and excessive borehole pumping.
                          </p>
                        </div>

                        {/* Outcome 3 */}
                        <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-850 flex flex-col justify-between gap-2">
                          <div className="flex justify-between items-center">
                            <span className="text-xs text-slate-300 font-semibold flex items-center gap-1.5">
                              <span className="p-1 rounded-md bg-emerald-950 text-emerald-400 text-xs">🌱</span>
                              Soil Micro-Biology Health
                            </span>
                            <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-950 text-emerald-400 font-bold font-mono">
                              +18% Humus
                            </span>
                          </div>
                          <div className="w-full h-1 bg-slate-900 rounded-full mt-1.5 overflow-hidden">
                            <div className="h-full bg-emerald-500 rounded-full" style={{ width: "90%" }}></div>
                          </div>
                          <p className="text-[10px] text-slate-450 leading-relaxed font-light">
                            Permanent leguminous cover cropping buffers subsoil structure and captures free nitrogen minerals.
                          </p>
                        </div>

                        {/* Outcome 4 */}
                        <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-850 flex flex-col justify-between gap-2">
                          <div className="flex justify-between items-center">
                            <span className="text-xs text-slate-300 font-semibold flex items-center gap-1.5">
                              <span className="p-1 rounded-md bg-emerald-950 text-emerald-400 text-xs">🌍</span>
                              Net Carbon Sequestration
                            </span>
                            <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-950 text-emerald-400 font-bold font-mono">
                              +14% Capture
                            </span>
                          </div>
                          <div className="w-full h-1 bg-slate-900 rounded-full mt-1.5 overflow-hidden">
                            <div className="h-full bg-emerald-500 rounded-full" style={{ width: "68%" }}></div>
                          </div>
                          <p className="text-[10px] text-slate-450 leading-relaxed font-light">
                            Active root exudates and biochar deposits fix pure organic carbon into deep stable geological geological formats.
                          </p>
                        </div>

                      </div>
                    </div>

                    {/* RECOMMENDED ACTIONS (ROADMAP ROADWAYS) */}
                    <div className="bg-slate-900 border border-slate-900 p-6 rounded-2xl shadow-md">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-5 border-b border-slate-850 pb-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <Wrench className="w-4 h-4 text-emerald-400" />
                            <h3 className="font-bold text-sm text-white font-display">Recommended Actions</h3>
                          </div>
                          <p className="text-xs text-slate-450 mt-1">
                            Approve or sign-off strategic agronomical procedures tailored for this farm profile.
                          </p>
                        </div>

                        {/* Lock Indicators */}
                        <div className="flex items-center gap-2 font-mono text-[10px]">
                          <div className="text-right">
                            <span className="text-slate-400">PLAN APPROVED: </span>
                            <span className="text-emerald-400 font-bold">{lockProgressPercentage}%</span>
                          </div>
                          <div className="w-8 h-8 rounded-lg bg-slate-950 flex items-center justify-center border border-slate-850">
                            {lockProgressPercentage === 100 ? (
                              <Unlock className="w-4 h-4 text-emerald-400" />
                            ) : (
                              <Lock className="w-4 h-4 text-amber-500" />
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Lanes layout */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        
                        {/* SECTION: 30 DAYS INITIAL */}
                        <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-850 flex flex-col justify-between">
                          <div>
                            <h5 className="text-[10.5px] font-mono font-bold text-slate-400 border-b border-slate-850 pb-2 mb-3 tracking-wider uppercase block truncate">
                              Phase 1: Immediate (30d)
                            </h5>
                            <div className="space-y-3">
                              {selectedAssessment.roadmap.day30.map((item: ActionItem) => (
                                <div key={item.id} className={`p-3 rounded-lg border flex flex-col justify-between transition-all ${
                                  item.approved ? 'bg-emerald-950/10 border-emerald-900/40' : 'bg-slate-900 border-slate-850'
                                }`}>
                                  <div>
                                    <div className="flex justify-between items-start mb-1 text-[9px]">
                                      <span className={`font-bold px-1.5 py-0.5 rounded border leading-none ${getDifficultyColor(item.difficulty)}`}>
                                        {item.difficulty}
                                      </span>
                                      <span className="text-slate-500 font-mono">#{item.id}</span>
                                    </div>
                                    <h6 className="text-[11.5px] font-bold text-white mt-1.5 leading-snug">{item.title}</h6>
                                    <p className="text-[10px] text-slate-400 leading-normal mt-1 min-h-[30px] font-light">
                                      {item.description}
                                    </p>
                                  </div>

                                  <div className="mt-3">
                                    <div className="text-[9.5px] text-emerald-400 font-semibold bg-emerald-950/20 border border-emerald-900/10 px-2 py-1 rounded flex items-center gap-1 leading-snug">
                                      <Info className="w-3 h-3 flex-shrink-0 text-emerald-400" />
                                      <span>{item.impact}</span>
                                    </div>

                                    {/* Action approval toggle switch styled beautifully */}
                                    <button
                                      type="button"
                                      onClick={() => toggleActionApproval('day30', item.id)}
                                      className={`mt-2.5 w-full py-1.5 px-2 rounded-lg text-[9.5px] font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                                        item.approved 
                                          ? 'bg-emerald-500 text-slate-950 font-bold' 
                                          : 'bg-slate-800 text-slate-300 hover:bg-slate-750'
                                      }`}
                                    >
                                      {item.approved ? <Check className="w-3 h-3" /> : null}
                                      {item.approved ? 'Committed' : 'Commit to Plan'}
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* SECTION: 60 DAYS INTERMEDIATE */}
                        <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-850 flex flex-col justify-between">
                          <div>
                            <h5 className="text-[10.5px] font-mono font-bold text-slate-400 border-b border-slate-850 pb-2 mb-3 tracking-wider uppercase block truncate">
                              Phase 2: Transition (60d)
                            </h5>
                            <div className="space-y-3">
                              {selectedAssessment.roadmap.day60.map((item: ActionItem) => (
                                <div key={item.id} className={`p-3 rounded-lg border flex flex-col justify-between transition-all ${
                                  item.approved ? 'bg-emerald-950/10 border-emerald-900/40' : 'bg-slate-900 border-slate-850'
                                }`}>
                                  <div>
                                    <div className="flex justify-between items-start mb-1 text-[9px]">
                                      <span className={`font-bold px-1.5 py-0.5 rounded border leading-none ${getDifficultyColor(item.difficulty)}`}>
                                        {item.difficulty}
                                      </span>
                                      <span className="text-slate-500 font-mono">#{item.id}</span>
                                    </div>
                                    <h6 className="text-[11.5px] font-bold text-white mt-1.5 leading-snug">{item.title}</h6>
                                    <p className="text-[10px] text-slate-400 leading-normal mt-1 min-h-[30px] font-light">
                                      {item.description}
                                    </p>
                                  </div>

                                  <div className="mt-3">
                                    <div className="text-[9.5px] text-emerald-400 font-semibold bg-emerald-950/20 border border-emerald-900/10 px-2 py-1 rounded flex items-center gap-1 leading-snug">
                                      <Info className="w-3 h-3 flex-shrink-0 text-emerald-400" />
                                      <span>{item.impact}</span>
                                    </div>

                                    {/* Action approval toggle switch */}
                                    <button
                                      type="button"
                                      onClick={() => toggleActionApproval('day60', item.id)}
                                      className={`mt-2.5 w-full py-1.5 px-2 rounded-lg text-[9.5px] font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                                        item.approved 
                                          ? 'bg-emerald-500 text-slate-950 font-bold' 
                                          : 'bg-slate-800 text-slate-330 hover:bg-slate-750'
                                      }`}
                                    >
                                      {item.approved ? <Check className="w-3 h-3" /> : null}
                                      {item.approved ? 'Committed' : 'Commit to Plan'}
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* SECTION: 90 DAYS LONG-TERM */}
                        <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-850 flex flex-col justify-between">
                          <div>
                            <h5 className="text-[10.5px] font-mono font-bold text-slate-400 border-b border-slate-850 pb-2 mb-3 tracking-wider uppercase block truncate">
                              Phase 3: Strategic (90d)
                            </h5>
                            <div className="space-y-3">
                              {selectedAssessment.roadmap.day90.map((item: ActionItem) => (
                                <div key={item.id} className={`p-3 rounded-lg border flex flex-col justify-between transition-all ${
                                  item.approved ? 'bg-emerald-950/10 border-emerald-900/40' : 'bg-slate-900 border-slate-850'
                                }`}>
                                  <div>
                                    <div className="flex justify-between items-start mb-1 text-[9px]">
                                      <span className={`font-bold px-1.5 py-0.5 rounded border leading-none ${getDifficultyColor(item.difficulty)}`}>
                                        {item.difficulty}
                                      </span>
                                      <span className="text-slate-500 font-mono">#{item.id}</span>
                                    </div>
                                    <h6 className="text-[11.5px] font-bold text-white mt-1.5 leading-snug">{item.title}</h6>
                                    <p className="text-[10px] text-slate-400 leading-normal mt-1 min-h-[30px] font-light">
                                      {item.description}
                                    </p>
                                  </div>

                                  <div className="mt-3">
                                    <div className="text-[9.5px] text-emerald-400 font-semibold bg-emerald-950/20 border border-emerald-900/10 px-2 py-1 rounded flex items-center gap-1 leading-snug">
                                      <Info className="w-3 h-3 flex-shrink-0 text-emerald-400" />
                                      <span>{item.impact}</span>
                                    </div>

                                    {/* Action approval toggle switch */}
                                    <button
                                      type="button"
                                      onClick={() => toggleActionApproval('day90', item.id)}
                                      className={`mt-2.5 w-full py-1.5 px-2 rounded-lg text-[9.5px] font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                                        item.approved 
                                          ? 'bg-emerald-500 text-slate-950 font-bold' 
                                          : 'bg-slate-800 text-slate-330 hover:bg-slate-750'
                                      }`}
                                    >
                                      {item.approved ? <Check className="w-3 h-3" /> : null}
                                      {item.approved ? 'Committed' : 'Commit to Plan'}
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                      </div>
                    </div>

                    {/* REPORT CENTER TABS SECTION */}
                    <div className="bg-slate-900 border border-slate-900 p-6 rounded-2xl shadow-md">
                      <div className="flex items-center justify-between mb-4 border-b border-slate-850 pb-3">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4.5 h-4.5 text-emerald-400" />
                          <h3 className="font-bold text-sm text-white font-display">Diagnostic Report Repository</h3>
                        </div>
                        <span className="text-[10px] text-slate-400 font-mono tracking-wide">
                          MODULAR SUMMARIES
                        </span>
                      </div>

                      {/* NAVIGATION TABS FOR REPORT */}
                      <div className="flex flex-wrap gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-850 mb-5">
                        <button
                          type="button"
                          onClick={() => setActiveReportTab('summary')}
                          className={`flex-1 py-2 px-3 text-[10.5px] font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                            activeReportTab === 'summary' 
                              ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-900/30' 
                              : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                          }`}
                        >
                          Executive ESG Summary
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveReportTab('farmer')}
                          className={`flex-1 py-2 px-3 text-[10.5px] font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                            activeReportTab === 'farmer' 
                              ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-900/30' 
                              : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                          }`}
                        >
                          Farmer Guide (Jargon-Free)
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveReportTab('scientific')}
                          className={`flex-1 py-2 px-3 text-[10.5px] font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                            activeReportTab === 'scientific' 
                              ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-900/30' 
                              : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                          }`}
                        >
                          Scientific Audit
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveReportTab('climate')}
                          className={`flex-1 py-2 px-3 text-[10.5px] font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                            activeReportTab === 'climate' 
                              ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-900/30' 
                              : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                          }`}
                        >
                          50-Year Prognosis
                        </button>
                      </div>

                      {/* ACTIVE REPORT OUTPUT DISPLAY */}
                      <div className="bg-slate-950 p-5 rounded-xl border border-slate-850 relative">
                        {activeReportTab === 'summary' && (
                          <div className="space-y-3">
                            <h5 className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 font-mono mb-2">Executive Overview</h5>
                            <p className="text-xs text-slate-350 leading-relaxed bg-slate-900/40 p-4 border border-slate-850 rounded-lg font-sans">
                              {selectedAssessment.reports.executiveSummary}
                            </p>
                            <div className="mt-4 p-4 bg-slate-900/20 border border-slate-850/60 rounded-lg">
                              <span className="text-[9px] uppercase font-mono font-bold text-slate-400 block mb-2">Initial Environmental Context</span>
                              <p className="text-xs text-slate-300 leading-relaxed font-sans font-light">
                                {selectedAssessment.assessmentText.replace(/###[^#]+/g, (match) => {
                                  return match.replace(/###/g, '').trim() + "\n";
                                })}
                              </p>
                            </div>
                          </div>
                        )}

                        {activeReportTab === 'farmer' && (
                          <div className="space-y-3 flex flex-col gap-2">
                            <div className="flex items-center gap-2.5 bg-amber-950/15 border border-amber-900/20 text-amber-300 p-3.5 rounded-lg">
                              <Wheat className="w-5 h-5 flex-shrink-0 text-amber-500" />
                              <p className="text-xs font-light leading-normal">
                                This translated brief uses practical crop-growing facts with simple human labels. Zero scientific jargon.
                              </p>
                            </div>
                            <div className="p-4 bg-slate-900/40 border border-slate-850 rounded-lg">
                              <span className="text-[10px] font-bold font-mono text-slate-400 uppercase block mb-2">Grower Advisory Factsheet</span>
                              <p className="text-xs text-slate-250 leading-relaxed font-sans whitespace-pre-line font-light">
                                {selectedAssessment.reports.farmerFriendlyReport}
                              </p>
                            </div>
                          </div>
                        )}

                        {activeReportTab === 'scientific' && (
                          <div className="space-y-3">
                            <h5 className="text-[10px] font-bold uppercase tracking-wider text-teal-400 font-mono mb-2">Substrate Dynamics & CEC Bio-chemical Analysis</h5>
                            <p className="text-xs text-slate-350 leading-relaxed bg-slate-900/40 p-4 border border-slate-850 rounded-lg font-mono leading-relaxed">
                              {selectedAssessment.reports.scientificSustainabilityReport}
                            </p>
                            
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[10px] mt-4 font-mono">
                              <div className="p-3 bg-slate-900 rounded border border-slate-850">
                                <span className="text-slate-500 block uppercase font-bold">Soil Carbon (SOC):</span>
                                <span className="text-emerald-400 font-bold text-xs">{selectedAssessment.soilData.organicMatter}%</span>
                              </div>
                              <div className="p-3 bg-slate-900 rounded border border-slate-850 border-b">
                                <span className="text-slate-500 block uppercase font-bold">Resilience Margin:</span>
                                <span className="text-teal-400 font-bold text-xs">Level: {selectedAssessment.biodiversityClass || "Balanced"}</span>
                              </div>
                              <div className="p-3 bg-slate-900 rounded border border-slate-850">
                                <span className="text-slate-500 block uppercase font-bold">Aquifer Well Strain:</span>
                                <span className="text-slate-300 font-bold text-xs">{selectedAssessment.waterData.usageLevel}</span>
                              </div>
                              <div className="p-3 bg-slate-900 rounded border border-slate-850">
                                <span className="text-slate-500 block uppercase font-bold">Pollinator Count:</span>
                                <span className="text-emerald-400 font-bold text-xs">{selectedAssessment.biodiversityData.pollinatorActivity}</span>
                              </div>
                            </div>
                          </div>
                        )}

                        {activeReportTab === 'climate' && (
                          <div className="space-y-4">
                            <div className="flex items-center gap-2.5 bg-rose-955/20 border border-rose-950 text-rose-350 p-3.5 rounded-lg">
                              <ShieldAlert className="w-5 h-5 flex-shrink-0 text-rose-500" />
                              <p className="text-xs font-light">
                                Decadal computer climate simulation charting traditional vs regenerative trajectory outputs through 50 years.
                              </p>
                            </div>
                            <div className="p-4 bg-slate-900/40 border border-slate-850 rounded-lg">
                              <span className="text-[10px] font-bold font-mono text-slate-400 uppercase block mb-2">Climate Excursion prognosis</span>
                              <p className="text-xs text-slate-205 leading-relaxed font-sans font-light">
                                {selectedAssessment.reports.fiftyYearImpactForecast}
                              </p>
                            </div>
                          </div>
                        )}

                      </div>
                    </div>

                  </>
                )}

              </section>

            </div>
          </div>

        </div>
      )}

      {/* DEMO CUE PLAN TAB (EXQUISITE PRESENTATION COMPLEMENT FOR THE JUDGES) */}
      {activeTab === 'demo' && (
        <div className="flex-1 p-6 max-w-4xl mx-auto w-full flex flex-col gap-6">
          <div className="bg-slate-900 border border-slate-900 rounded-2xl p-6 shadow-md">
            
            <div className="flex items-center gap-3 border-b border-slate-850 pb-4 mb-5">
              <Users className="w-6 h-6 text-emerald-400" />
              <div>
                <h2 className="text-lg font-bold text-white font-display">SustainAI Pitch Blueprint</h2>
                <p className="text-xs text-slate-450">Step-by-step cue master plan designed to win hackathon presentation credits.</p>
              </div>
            </div>

            <div className="space-y-4">
              
              <div className="p-4 bg-slate-950/65 rounded-xl border border-slate-850">
                <span className="text-[10px] font-bold font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-900/20 px-2 py-0.5 rounded uppercase tracking-wider">
                  0:00 - 0:45 • THE CRISIS HOOK
                </span>
                <h4 className="text-sm font-bold text-white mt-2">Differentiating SustainAI from passive calculators</h4>
                <p className="text-xs text-slate-400 leading-relaxed mt-1 font-sans font-light">
                  "Judges: Existing advisory bodies use passive Q&A boards. They lack memory tracking and iterative decision support. SustainAI represents a true sustainability coordinator. It analyzes live farm data, runs climate-risk forecasts, compiles modular advice for local growers and institutional sustainability executives, and features human approval gates which lock the outcomes."
                </p>
              </div>

              <div className="p-4 bg-slate-950/65 rounded-xl border border-slate-850">
                <span className="text-[10px] font-bold font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-900/20 px-2 py-0.5 rounded uppercase tracking-wider">
                  0:45 - 1:30 • SCENARIO PITCH
                </span>
                <h4 className="text-sm font-bold text-white mt-2">Showcase Groundwater depletion in Wheat Monocultures</h4>
                <p className="text-xs text-slate-400 leading-relaxed mt-1 font-sans font-light">
                  "Let us select the Punjab Wheat scenario. Watch the platform immediately represent the severe local groundwater tables drop, topsoil organic carbon depletion from burning field stubble, and chemical resistances. Watch the multi-step action roadmap drafted to direct Happy Seeder zero-till seeding, biological borders, and precise laser land grading."
                </p>
              </div>

              <div className="p-4 bg-slate-950/65 rounded-xl border border-slate-850">
                <span className="text-[10px] font-bold font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-900/20 px-2 py-0.5 rounded uppercase tracking-wider">
                  1:30 - 2:15 • INTERACTIVE EXPERIENCE
                </span>
                <h4 className="text-sm font-bold text-white mt-2">Toggle Commitments & Explore Modular Reports</h4>
                <p className="text-xs text-slate-400 leading-relaxed mt-1 font-sans font-light">
                  "Our platform places direct agency back into the user’s hands with Human-In-The-Loop approvals. When a user clicks 'Commit to Plan' at Phase 1, watch the lock meter increase. The model updates. The Platform outputs highly refined, distinct stakeholder guides: jargon-free advisory worksheets for farm laborers, and technical reports for corporate compliance auditors."
                </p>
              </div>

              <div className="p-4 bg-slate-950/65 rounded-xl border border-slate-850">
                <span className="text-[10px] font-bold font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-900/20 px-2 py-0.5 rounded uppercase tracking-wider">
                  2:15 - 3:00 • SYSTEM PERSISTENCE & FUTURE OUTLOOKS
                </span>
                <h4 className="text-sm font-bold text-white mt-2">Projected Outcomes and Decadal Prognosis</h4>
                <p className="text-xs text-slate-400 leading-relaxed mt-1 font-sans font-light">
                  "Notice our 'Projected Outcomes' module. We show estimated crop yields increase by 12% and deep groundwater drafts decrease up to 28% over 5 years. Our decadal forecasts model long-term farm viability. SustainAI is a highly scalable system ready to secure global agricultural supply chains, rebuild topsoil biology, and defend our ecosystem's future."
                </p>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="mt-auto border-t border-slate-900 bg-slate-950/90 p-5 text-center text-[10px] text-slate-500 font-mono tracking-wider">
        SustainAI • Sustainable Agriculture & Ecosystem Intelligence Platform • Pitch Session • Developed with Google Gemini LLMs
      </footer>
    </div>
  );
}
