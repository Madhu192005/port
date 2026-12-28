import {
  Database,
  MonitorSmartphone,
  ArrowLeftRight,
  ClipboardCheck,
  LayoutTemplate,
  PanelsTopLeft,
  Route,
  Contact,
  Filter,
  ChartPie,
  FileChartColumn,
  Gauge,
  ClipboardList,
  Waypoints,
  BookUser,
  BetweenHorizontalStart,
  UsersRound,
  GitPullRequest,
  Repeat2,
  RefreshCw,
  FileSearch2,
  Link2,
  SearchCode,
  Search,
  Newspaper,
  Share2,
  PenLine,
  MousePointerClick,
  Mail,
  Puzzle,
  Lightbulb,
  ChartSpline,
  MessagesSquare,
  Clock,
  Shuffle,
  Send,
  type LucideIcon,
} from "lucide-react";
import iconMap from "../iconMap.json";

const drawings: Record<string, string> = {
  JWT: "M12 2 21 6v6q0 6-9 10-9-4-9-10V6ZM12 7l4 2v5l-4 2-4-2V9Z",
  RBAC: "M15 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M7 12q5-8 10 0M12 10v5M5 18v-3h14v3M2 18h6v4H2ZM16 18h6v4h-6Z",
  RAG: "M10 21H3V3h10l4 4v3M6 8h5m-5 4h3m2 1h9v8h-9zM14 11v2m3-2v2m-3 8v2m3-2v2m3-7h2m-2 3h2m-8-2h3",
  "Machine Learning":
    "M6 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M14 5a2 2 0 1 1-4 0 2 2 0 1 1 4 0M14 19a2 2 0 1 1-4 0 2 2 0 1 1 4 0M22 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M6 11l4-5m4 0 4 5m0 2-4 5m-4 0-4-5M12 7v10",
  "Data Analysis":
    "M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6M6 13v-3m4 3V6m4 7V8",
  "Attention to Detail":
    "M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6M6 10l3 3 5-6",
  "Team Collaboration":
    "M15 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M8 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0M9 6Q4 8 4 13M15 6q5 2 5 7M8 19q4 3 8 0",
  Prototyping:
    "M2 3h8v13H2ZM14 8h8v13h-8ZM5 13h2m10 5h2M11 5h7l-2-2M13 19H6l2 2",
};
const concepts: Record<string, LucideIcon> = {
  SQL: Database,
  "Responsive Design": MonitorSmartphone,
  "REST APIs": ArrowLeftRight,
  "API Testing": Send,
  "Test Cases": ClipboardCheck,
  "UI/UX Design": LayoutTemplate,
  Wireframing: PanelsTopLeft,
  "User Flows": Route,
  "User-Centered Design": Contact,
  "Data Cleaning": Filter,
  "Data Visualization": ChartPie,
  Reporting: FileChartColumn,
  "KPI Analysis": Gauge,
  "Requirements Gathering": ClipboardList,
  "Business Process Analysis": Waypoints,
  "User Stories": BookUser,
  "Gap Analysis": BetweenHorizontalStart,
  "Stakeholder Analysis": UsersRound,
  SDLC: GitPullRequest,
  Agile: Repeat2,
  Scrum: RefreshCw,
  "On-page SEO": FileSearch2,
  "Off-page SEO": Link2,
  "Technical SEO": SearchCode,
  "Keyword Research": Search,
  "Content Marketing": Newspaper,
  "Social Media Marketing": Share2,
  Copywriting: PenLine,
  "PPC Fundamentals": MousePointerClick,
  "Email Marketing": Mail,
  "Problem Solving": Puzzle,
  "Creative Thinking": Lightbulb,
  "Analytical Thinking": ChartSpline,
  Communication: MessagesSquare,
  "Time Management": Clock,
  Adaptability: Shuffle,
};
const effects: Record<string, string> = {
  Java: "steam",
  JavaScript: "brackets",
  TypeScript: "brackets",
  React: "orbit",
  "Node.js": "nodes",
  "Docker (Basics)": "boxes",
  Git: "branch",
  Postman: "exchange",
  "REST APIs": "exchange",
  "Machine Learning": "nodes",
  "Power BI": "bars",
  "Test Cases": "verify",
  SQL: "data",
  MySQL: "data",
  PostgreSQL: "data",
  MongoDB: "data",
};
const details: Record<string, string> = {
  steam: "M15 8q-3-2 0-5M21 7q-3-2 0-5M27 8q-3-2 0-5",
  brackets: "M6 15l-5 6 5 6m30-12 5 6-5 6",
  orbit: "M21 2a19 19 0 1 1-13 5",
  nodes: "M4 30V11l16-9 18 9v19M2 11h4m30 0h4M18 2h4",
  boxes: "M9 5h5v5H9zM17 5h5v5h-5zM25 5h5v5h-5z",
  branch: "M36 35V8m0 16q-7-2-7-9",
  exchange: "M8 4h25l-3-3M34 38H9l3 3",
  bars: "M30 38v-6m5 6V27m5 11V22",
  verify: "M29 31l4 4 7-9",
  data: "M37 8v25l-3-4m3 4 3-4",
};
export function SkillIcon({ name }: { name: string }) {
  const file = iconMap[name as keyof typeof iconMap];
  const Icon = concepts[name];
  const effect = effects[name];
  return (
    <span className={"glyph " + (effect || "")} aria-hidden="true">
      {file ? (
        <img
          loading="lazy"
          src={import.meta.env.BASE_URL + "icons/" + file}
          alt=""
          width="28"
          height="28"
        />
      ) : drawings[name] ? (
        <svg
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          <path d={drawings[name]} />
        </svg>
      ) : (
        <Icon />
      )}
      {effect && (
        <svg
          className="accent"
          viewBox="0 0 42 42"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path pathLength="1" d={details[effect]} />
        </svg>
      )}
    </span>
  );
}
