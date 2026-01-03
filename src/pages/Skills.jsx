// src/pages/Skills.jsx
import React from "react";
import { motion } from "framer-motion";

import {
  FaChartBar,
  FaDatabase,
  FaMicrosoft,
  FaServer,
  FaFileAlt,
  FaCalculator,
  FaFilter,
  FaProjectDiagram,
  FaBroom,
  FaChartLine,
  FaBookOpen,
  FaTasks,
  FaJira,
} from "react-icons/fa";

/* Brand / theme colors */
const BRAND = {
  // Analytical tools
  "Power BI Desktop": "#F2C811",
  "Power BI Service": "#F2C811",
  "SSRS (SQL Server Reporting Services)": "#2563EB",
  "Power BI Report Builder": "#F2C811",

  // Languages
  SQL: "#2563EB",
  "DAX (Data Analysis Expressions)": "#7C3AED",
  "Power Query (M)": "#10B981",

  // Database
  "MS SQL Server": "#2563EB",

  // Technical skills
  "Data Visualization": "#6366F1",
  "Predictive Analytics": "#F97316",
  "Data Cleaning": "#22C55E",
  "Data Modeling": "#0EA5E9",
  "Data Storytelling": "#EC4899",

  // Productivity
  JIRA: "#0052CC",
  "Rally (Agile Central)": "#14B8A6",
};

/* Safe icon map */
const ICONS = {
  // Analytical tools
  "Power BI Desktop": FaChartBar,
  "Power BI Service": FaMicrosoft,
  "SSRS (SQL Server Reporting Services)": FaFileAlt,
  "Power BI Report Builder": FaFileAlt,

  // Languages
  SQL: FaDatabase,
  "DAX (Data Analysis Expressions)": FaCalculator,
  "Power Query (M)": FaFilter,

  // Database
  "MS SQL Server": FaServer,

  // Technical skills
  "Data Visualization": FaChartBar,
  "Predictive Analytics": FaChartLine,
  "Data Cleaning": FaBroom,
  "Data Modeling": FaProjectDiagram,
  "Data Storytelling": FaBookOpen,

  // Productivity
  JIRA: FaJira,
  "Rally (Agile Central)": FaTasks,
};

/* Helpful links */
const LINKS = {
  // Power BI
  "Power BI Desktop": "https://learn.microsoft.com/power-bi/fundamentals/desktop-what-is-desktop",
  "Power BI Service": "https://learn.microsoft.com/power-bi/fundamentals/power-bi-service-overview",
  "Power BI Report Builder": "https://learn.microsoft.com/power-bi/paginated-reports/report-builder-power-bi",
  "SSRS (SQL Server Reporting Services)":
    "https://learn.microsoft.com/sql/reporting-services/create-deploy-and-manage-mobile-and-paginated-reports?view=sql-server-ver16",

  // Languages
  SQL: "https://learn.microsoft.com/sql/?view=sql-server-ver16",
  "DAX (Data Analysis Expressions)": "https://learn.microsoft.com/dax/",
  "Power Query (M)": "https://learn.microsoft.com/powerquery-m/",

  // Database
  "MS SQL Server": "https://learn.microsoft.com/sql/sql-server/?view=sql-server-ver16",

  // Technical skills (kept as practical references)
  "Data Visualization": "https://learn.microsoft.com/power-bi/visuals/power-bi-visualization-types-for-reports-and-q-and-a",
  "Predictive Analytics": "https://learn.microsoft.com/azure/architecture/data-science-process/overview",
  "Data Cleaning": "https://learn.microsoft.com/power-query/power-query-dataflows-best-practices",
  "Data Modeling": "https://learn.microsoft.com/power-bi/transform-model/desktop-data-modeling",
  "Data Storytelling": "https://learn.microsoft.com/power-bi/guidance/power-bi-visuals-storytelling",

  // Productivity tools
  JIRA: "https://support.atlassian.com/jira-software-cloud/",
  "Rally (Agile Central)": "https://docs.broadcom.com/doc/rally-agile-central",
};

/* Groups (as you provided) */
const GROUPS = [
  {
    title: "Analytical Tools",
    items: [
      "Power BI Desktop",
      "Power BI Service",
      "SSRS (SQL Server Reporting Services)",
      "Power BI Report Builder",
    ],
  },
  {
    title: "Languages Known",
    items: ["SQL", "DAX (Data Analysis Expressions)", "Power Query (M)"],
  },
  {
    title: "Database",
    items: ["MS SQL Server"],
  },
  {
    title: "Technical Skills",
    items: [
      "Data Visualization",
      "Predictive Analytics",
      "Data Cleaning",
      "Data Modeling",
      "Data Storytelling",
    ],
  },
  {
    title: "Productivity Tools",
    items: ["Rally (Agile Central)", "JIRA"],
  },
];

function hexToRgba(hex, alpha = 0.28) {
  const h = hex.replace("#", "");
  const n = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const v = parseInt(n, 16);
  const r = (v >> 16) & 255,
    g = (v >> 8) & 255,
    b = v & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function SkillButton({ name }) {
  const Icon = ICONS[name] || FaTasks;
  const color = BRAND[name] || "#6366F1";
  const href = LINKS[name] || "#";

  return (
    <motion.button
      className="flex flex-col items-center bg-transparent border-none outline-none cursor-pointer focus:outline-none"
      whileHover={{ scale: 1.16, boxShadow: `0 10px 28px ${hexToRgba(color)}` }}
      whileTap={{ scale: 0.95 }}
      onClick={() => href !== "#" && window.open(href, "_blank", "noopener,noreferrer")}
      title={name}
      style={{ transition: "box-shadow 0.2s ease" }}
      aria-label={`Open ${name} reference`}
    >
      <span className="mb-2" style={{ color }}>
        <Icon size={30} />
      </span>
      <span className="text-sm text-gray-700 dark:text-gray-200 text-center">
        {name}
      </span>
    </motion.button>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-4 max-w-6xl mx-auto">
      <h3 className="text-3xl font-bold mb-8 text-center">Skills</h3>

      <div className="space-y-10">
        {GROUPS.map((group) => (
          <section key={group.title}>
            <div className="mb-4 flex items-center gap-3">
              <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                {group.title}
              </h4>
              <div className="h-px w-24 bg-gradient-to-r from-indigo-500 via-sky-400 to-fuchsia-500 rounded-full" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 justify-items-center">
              {group.items.map((name) => (
                <SkillButton key={name} name={name} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
