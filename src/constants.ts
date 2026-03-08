import { 
  Lightbulb, 
  User, 
  Heart, 
  Search, 
  Layers, 
  ClipboardList, 
  GitBranch, 
  Map, 
  Compass 
} from 'lucide-react';

export type ToolType = 
  | 'FEATURE_BRAINSTORM'
  | 'USER_PERSONA'
  | 'EMPATHY_MAP'
  | 'PRODUCT_RESEARCH'
  | 'INFORMATION_ARCHITECTURE'
  | 'SURVEY_QUESTIONS'
  | 'USER_FLOW'
  | 'SITEMAP'
  | 'USER_JOURNEY_MAP';

export interface Tool {
  id: ToolType;
  name: string;
  description: string;
  icon: any;
  promptTemplate: string;
}

export type Theme = {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  bg: string;
  text: string;
  border: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    bg: string;
    text: string;
  };
};

export const THEMES: Theme[] = [
  {
    id: 'indigo',
    name: 'Indigo (Default)',
    primary: 'bg-indigo-600',
    secondary: 'bg-indigo-50',
    accent: 'text-indigo-600',
    bg: 'bg-indigo-50/50',
    text: 'text-indigo-900',
    border: 'border-indigo-100',
    colors: {
      primary: '#4f46e5',
      secondary: '#eef2ff',
      accent: '#4f46e5',
      bg: 'rgba(238, 242, 255, 0.5)',
      text: '#312e81',
    }
  },
  {
    id: 'emerald',
    name: 'Emerald',
    primary: 'bg-emerald-600',
    secondary: 'bg-emerald-50',
    accent: 'text-emerald-600',
    bg: 'bg-emerald-50/50',
    text: 'text-emerald-900',
    border: 'border-emerald-100',
    colors: {
      primary: '#059669',
      secondary: '#ecfdf5',
      accent: '#059669',
      bg: 'rgba(236, 253, 245, 0.5)',
      text: '#064e3b',
    }
  },
  {
    id: 'rose',
    name: 'Rose',
    primary: 'bg-rose-600',
    secondary: 'bg-rose-50',
    accent: 'text-rose-600',
    bg: 'bg-rose-50/50',
    text: 'text-rose-900',
    border: 'border-rose-100',
    colors: {
      primary: '#e11d48',
      secondary: '#fff1f2',
      accent: '#e11d48',
      bg: 'rgba(255, 241, 242, 0.5)',
      text: '#881337',
    }
  },
  {
    id: 'amber',
    name: 'Amber',
    primary: 'bg-amber-600',
    secondary: 'bg-amber-50',
    accent: 'text-amber-600',
    bg: 'bg-amber-50/50',
    text: 'text-amber-900',
    border: 'border-amber-100',
    colors: {
      primary: '#d97706',
      secondary: '#fffbeb',
      accent: '#d97706',
      bg: 'rgba(255, 251, 235, 0.5)',
      text: '#78350f',
    }
  },
  {
    id: 'slate',
    name: 'Slate',
    primary: 'bg-slate-800',
    secondary: 'bg-slate-100',
    accent: 'text-slate-800',
    bg: 'bg-slate-100/50',
    text: 'text-slate-900',
    border: 'border-slate-200',
    colors: {
      primary: '#1e293b',
      secondary: '#f1f5f9',
      accent: '#1e293b',
      bg: 'rgba(241, 245, 249, 0.5)',
      text: '#0f172a',
    }
  },
];

export const TOOLS: Tool[] = [
  {
    id: 'FEATURE_BRAINSTORM',
    name: 'Feature Brainstorm',
    description: 'Generate creative, viable, and differentiated product feature and interface ideas.',
    icon: Lightbulb,
    promptTemplate: `TOOL 1 — FEATURE BRAINSTORM
What it renders: A 5-tab interface — Feature cards, Interface concepts, Micro-interactions, Differentiators, Quick wins.
You are a senior product designer. For this product: "{context}"
Return ONLY valid JSON, no markdown:

{
  "product": "product name",
  "features": [{ "name": "", "description": "", "interaction": "", "benefit": "" }],
  "interfaces": [{ "concept": "", "pattern": "", "description": "" }],
  "microinteractions": [{ "moment": "", "description": "" }],
  "differentiators": [{ "title": "", "description": "" }],
  "quickwins": [{ "feature": "", "why": "" }]
}

features = 8 items | interfaces = 5 | microinteractions = 4 | differentiators = 4 | quickwins = 3

Rules:
- Feature names should be memorable, not descriptions
- "interaction" = a specific UI pattern (e.g. inline edit, swipe to reveal, progressive disclosure)
- "benefit" = the user outcome, not the feature description
- At least 2 features should be genuinely novel ideas
- Differentiators must explain WHY they're different competitively`
  },
  {
    id: 'USER_PERSONA',
    name: 'User Persona',
    description: 'Create a vivid, credible primary user persona grounded in behavioral psychology.',
    icon: User,
    promptTemplate: `TOOL 2 — USER PERSONA
What it renders: A persona profile card with hero section, quote, goals grid, frustrations, motivation pillars, and tech profile bar.
You are a UX researcher. For this product: "{context}"
Return ONLY valid JSON, no markdown:

{
  "name": "",
  "age": 0,
  "role": "",
  "location": "",
  "quote": "",
  "background": "",
  "goals": [{ "label": "", "type": "primary" }],
  "frustrations": [""],
  "motivations": [{ "driver": "", "description": "" }],
  "dayinlife": "",
  "techProfile": { "fluency": "Intermediate", "devices": [""], "apps": [""] },
  "successLooksLike": ""
}

goals = 5 items (mix of "primary" and "hidden") | frustrations = 5 | motivations = 3

Rules:
- The quote must feel like a real person — avoid generic wisdom
- "hidden" goals reveal what users won't say: fear of judgment, desire for status, etc.
- frustrations must be specific and emotional, not generic UX complaints
- fluency must be one of: Beginner / Intermediate / Advanced / Expert
- "successLooksLike" should be written in first-person voice`
  },
  {
    id: 'EMPATHY_MAP',
    name: 'Empathy Map',
    description: 'Surface the internal and external world of the user to build genuine design empathy.',
    icon: Heart,
    promptTemplate: `TOOL 3 — EMPATHY MAP
What it renders: A 2×2 quadrant grid (Thinks/Sees/Says/Hears) + Pains with opportunity arrows + Gains with type badges + Key insights.
You are a UX researcher. For this product: "{context}"
Return ONLY valid JSON, no markdown:

{
  "user": "",
  "thinks": [""],
  "sees": [""],
  "says": [""],
  "hears": [""],
  "pains": [{ "pain": "", "opportunity": "" }],
  "gains": [{ "gain": "", "type": "functional" }],
  "synthesis": [""]
}

thinks = 6 | sees = 5 | says = 6 | hears = 5 | pains = 5 | gains = 5 | synthesis = 3

Rules:
- "thinks" must include fears and anxieties, not just aspirations
- "says" items can be things they say OR behaviors they perform
- Each "pain" must include an "opportunity" — a design direction it suggests
- "gains" type must be "functional" or "emotional"
- "synthesis" items reveal tensions from the full map — contradictions between what users say vs do`
  },
  {
    id: 'PRODUCT_RESEARCH',
    name: 'Product Research',
    description: 'Produce a strategic product research brief that informs investment and design.',
    icon: Search,
    promptTemplate: `TOOL 4 — PRODUCT RESEARCH
What it renders: Summary hero card, trend cards, competitive grid, opportunity list with impact/feasibility badges, next steps.
You are a product strategist. For this product: "{context}"
Return ONLY valid JSON, no markdown:

{
  "product": "",
  "summary": "",
  "marketSize": "",
  "trends": [{ "trend": "", "implication": "" }],
  "segments": [{ "name": "", "description": "" }],
  "competitors": [{ "name": "", "strength": "", "weakness": "", "uxDiff": "" }],
  "whitespace": "",
  "jtbd": [{ "job": "", "type": "functional", "unmet": "" }],
  "opportunities": [{ "area": "", "impact": "High", "feasibility": "High", "description": "" }],
  "risks": [{ "risk": "", "type": "market", "mitigation": "" }],
  "nextSteps": [""]
}

trends = 4 | segments = 3 | competitors = 4 | jtbd = 3 | opportunities = 4 | risks = 4 | nextSteps = 5

Rules:
- "impact" and "feasibility" must be: High / Medium / Low
- "jtbd.type" must be: functional / emotional / social
- "risks.type" must be: market / technical / behavioral / competitive
- Jobs-to-be-done should be written from the user's perspective
- nextSteps must be immediately actionable — name the action and expected output`
  },
  {
    id: 'INFORMATION_ARCHITECTURE',
    name: 'Information Architecture',
    description: 'Design a clear, logical, and scalable structure for content and navigation.',
    icon: Layers,
    promptTemplate: `TOOL 5 — INFORMATION ARCHITECTURE
What it renders: Nav model card, IA principles list, collapsible hierarchy tree, anti-patterns panel with fix badges.
You are an information architect. For this product: "{context}"
Return ONLY valid JSON, no markdown:

{
  "product": "",
  "navigationModel": { "pattern": "", "rationale": "" },
  "principles": [{ "principle": "", "why": "" }],
  "contentTypes": [{ "type": "", "category": "static", "examples": "" }],
  "hierarchy": [{ "level1": "", "level2": [""], "level3": {} }],
  "labels": [{ "label": "", "avoid": "", "use": "" }],
  "searchFilters": [""],
  "antipatterns": [{ "pattern": "", "why": "", "fix": "" }]
}

principles = 4 | contentTypes = 5 | hierarchy = 5 top-level sections with 3+ children each
labels = 4 | searchFilters = 5 | antipatterns = 3

Rules:
- "contentTypes.category" must be: user-generated / system / static / transactional
- Level-1 hierarchy names must match user mental models, not database structure
- "labels.avoid" must explain the cognitive reason a label causes confusion
- Antipatterns should be specific to this product type, not generic IA advice`
  },
  {
    id: 'SURVEY_QUESTIONS',
    name: 'Survey Questions',
    description: 'Generate research-quality survey questions that uncover meaningful insights.',
    icon: ClipboardList,
    promptTemplate: `TOOL 6 — SURVEY QUESTIONS
What it renders: Header card with time/respondent badges, accordion sections, question cards with type badges and answer options.
You are a UX researcher. For this product: "{context}"
Return ONLY valid JSON, no markdown:

{
  "title": "",
  "purpose": "",
  "targetRespondent": "",
  "estimatedTime": "",
  "sections": [{
    "name": "",
    "purpose": "",
    "questions": [{
      "q": "",
      "type": "Single Select",
      "why": "",
      "options": [""]
    }]
  }]
}

Exactly 7 sections in this order:
1. Screener (3 questions) — qualify respondents
2. Demographics & Context (4 questions)
3. Current Behavior & Habits (5 questions)
4. Needs & Pain Points (5 questions)
5. Product Exploration (6 questions)
6. Prioritization (3 questions)
7. Open-Ended Feedback (3 questions — include a "magic wand" question)

"type" must be one of:
Single Select | Multi-Select | Rating 1-5 | Open Text | Yes-No | Ranking | Matrix

Rules:
- No leading questions ("How much did you enjoy...?")
- No double-barreled questions ("How easy and useful was this?")
- "options" should be populated for Single Select, Multi-Select, Ranking — leave empty [] for Open Text
- Every question must have a "why" explaining what insight it generates`
  },
  {
    id: 'USER_FLOW',
    name: 'User Flow',
    description: 'Map the complete interaction sequence for a key task and failure states.',
    icon: GitBranch,
    promptTemplate: `TOOL 7 — USER FLOW
What it renders: Header card with entry point badges, vertical step-by-step flow with node shapes, error states panel, drop-off risks panel.
You are a UX designer. For this product/task: "{context}"
Return ONLY valid JSON, no markdown:

{
  "flowName": "",
  "user": "",
  "goal": "",
  "entryPoints": [""],
  "steps": [{ "id": 1, "type": "start", "label": "", "action": "", "note": "" }],
  "alternativeFlows": [{ "name": "", "steps": [""], "trigger": "" }],
  "errorStates": [{ "step": "", "error": "", "recovery": "" }],
  "edgeCases": [{ "case": "", "design": "" }],
  "dropoffRisks": [{ "point": "", "reason": "", "fix": "" }],
  "metrics": [""]
}

entryPoints = 3 | steps = 9–12 | alternativeFlows = 2 | errorStates = 3
edgeCases = 3 | dropoffRisks = 3 | metrics = 4

Rules:
- "steps.type" must be one of: start / screen / decision / end
- Must include at least 1 "decision" step and end with an "end" step
- "action" describes what the USER does, not what the system does
- "dropoffRisks.fix" must be a specific design action, not a vague principle
- "note" is optional but useful for UX considerations or copy flags`
  },
  {
    id: 'SITEMAP',
    name: 'Sitemap',
    description: 'Create a comprehensive, hierarchical map of all pages, screens, and states.',
    icon: Map,
    promptTemplate: `TOOL 8 — SITEMAP
What it renders: Color-coded section blocks with page hierarchy using ├── and └── notation, tag badges, and consolidation/missing pages cards.
You are a UX architect. For this product: "{context}"
Return ONLY valid JSON, no markdown:

{
  "product": "",
  "sections": [{
    "name": "",
    "color": "#60A5FA",
    "pages": [{
      "name": "",
      "tags": ["Public"],
      "children": [{ "name": "", "tags": [""] }]
    }]
  }],
  "deepestPath": "",
  "consolidationOpportunities": [""],
  "missingPages": [""]
}

Exactly 7 sections: Marketing | Authentication | Core App | Account & Settings
                    Notifications | Admin | Utility & Legal

Each section needs a unique hex color.
consolidationOpportunities = 2 | missingPages = 3

Allowed tags (use exactly as written):
Public | Auth Required | Admin Only | Dynamic | Static | Modal | Drawer

Rules:
- Core App section needs at least 5 pages with children
- Page names should match how users think, not internal system names
- "missingPages" should name specific pages commonly overlooked in this product type
- "deepestPath" should trace the literal longest navigation path`
  },
  {
    id: 'USER_JOURNEY_MAP',
    name: 'User Journey Map',
    description: 'Visualize the full emotional and behavioral experience of a user.',
    icon: Compass,
    promptTemplate: `TOOL 9 — USER JOURNEY
What it renders: Header card, clickable emotion-tab stage selector, stage detail with actions/touchpoints/thoughts/pains/opportunities, Moment of Truth and Biggest Opportunity cards.
You are a CX strategist. For this product: "{context}"
Return ONLY valid JSON, no markdown:

{
  "journeyName": "",
  "user": "",
  "goal": "",
  "timeframe": "",
  "stages": [{
    "name": "",
    "emotion": "neutral",
    "emotionScore": 3,
    "actions": [""],
    "touchpoints": [""],
    "thoughts": [""],
    "pains": [""],
    "opportunities": [""]
  }],
  "emotionalArc": "",
  "momentOfTruth": "",
  "biggestOpportunity": "",
  "priorityFixes": [{ "fix": "", "stage": "", "impact": "High" }]
}

Exactly 6 stages in order:
Awareness | Consideration | Onboarding | First Value | Regular Use | Advocacy

Per stage: actions = 3 | touchpoints = 3 | thoughts = 2 | pains = 2 | opportunities = 2
priorityFixes = 3

Rules:
- "emotion" must be: positive / neutral / negative
- "emotionScore" must be 1–5 (negative=1–2, neutral=3, positive=4–5)
- "impact" must be: High / Medium / Low
- "thoughts" should be written in first-person voice ("Will this actually work for my team?")
- "momentOfTruth" should name a specific moment, not a vague principle
- "emotionalArc" should describe where the journey peaks and dips`
  }
];

