import type { IconType } from "react-icons";
import {
  SiCplusplus,
  SiFlask,
  SiGit,
  SiGithub,
  SiGooglecolab,
  SiHuggingface,
  SiJupyter,
  SiKeras,
  SiMysql,
  SiNumpy,
  SiPandas,
  SiPostgresql,
  SiPython,
  SiScikitlearn,
  SiStreamlit,
  SiTensorflow,
} from "react-icons/si";
import {
  FaBrain,
  FaChartBar,
  FaChartLine,
  FaCode,
  FaCogs,
  FaDatabase,
  FaEye,
  FaFilter,
  FaProjectDiagram,
  FaTable,
  FaTools,
} from "react-icons/fa";
import { PiMicrosoftExcelLogoFill } from "react-icons/pi";
import { RiBarChartBoxFill } from "react-icons/ri";
import {
  TbChartHistogram,
  TbDatabaseSearch,
  TbMathFunction,
  TbSql,
} from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";

import { backend, creator, mobile, web } from "../assets";

export const SERVICES = [
  { title: "Data Analytics & EDA", icon: web },
  { title: "BI & Dashboards", icon: creator },
  { title: "Machine Learning & NLP", icon: backend },
  { title: "Applied AI Systems", icon: mobile },
] as const;

export type SkillItem = {
  name: string;
  icon: IconType;
  color: string;
  highlighted?: boolean;
};

export type SkillCategory = {
  category: string;
  subtitle: string;
  icon: IconType;
  accentColor: string;
  skills: readonly SkillItem[];
};

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    category: "Data Analytics",
    subtitle: "Data wrangling, BI reporting & statistical insights",
    icon: FaChartLine,
    accentColor: "#00CEA8",
    skills: [
      { name: "Pandas", icon: SiPandas, color: "#A78BFA", highlighted: true },
      { name: "NumPy", icon: SiNumpy, color: "#4DABCF" },
      {
        name: "Power BI",
        icon: RiBarChartBoxFill,
        color: "#F2C811",
        highlighted: true,
      },
      {
        name: "Excel",
        icon: PiMicrosoftExcelLogoFill,
        color: "#22C55E",
        highlighted: true,
      },
      { name: "EDA", icon: TbChartHistogram, color: "#00CEA8" },
      { name: "Data Cleaning", icon: FaFilter, color: "#38BDF8" },
      { name: "DAX", icon: TbMathFunction, color: "#FBBF24" },
      { name: "Power Query", icon: FaCogs, color: "#34D399" },
      { name: "KPI Development", icon: FaChartBar, color: "#2DD4BF" },
      { name: "Pivot Tables", icon: FaTable, color: "#4ADE80" },
    ],
  },
  {
    category: "AI / ML",
    subtitle: "Predictive modeling, deep learning & NLP systems",
    icon: FaBrain,
    accentColor: "#915EFF",
    skills: [
      {
        name: "Scikit-learn",
        icon: SiScikitlearn,
        color: "#F7931E",
        highlighted: true,
      },
      {
        name: "TensorFlow",
        icon: SiTensorflow,
        color: "#FF6F00",
        highlighted: true,
      },
      { name: "Keras", icon: SiKeras, color: "#EF4444" },
      { name: "NLP", icon: FaBrain, color: "#C084FC" },
      { name: "CNN", icon: FaEye, color: "#60A5FA" },
      { name: "RNN / LSTM", icon: FaProjectDiagram, color: "#EC4899" },
      { name: "Hugging Face", icon: SiHuggingface, color: "#FACC15" },
      { name: "Statistical ML", icon: TbMathFunction, color: "#A78BFA" },
    ],
  },
  {
    category: "Programming",
    subtitle: "Core languages, SQL querying & relational databases",
    icon: FaCode,
    accentColor: "#38BDF8",
    skills: [
      { name: "Python", icon: SiPython, color: "#3776AB", highlighted: true },
      { name: "SQL", icon: TbSql, color: "#00D8FF", highlighted: true },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#60A5FA" },
      { name: "MySQL", icon: SiMysql, color: "#38BDF8" },
      { name: "C++", icon: SiCplusplus, color: "#3B82F6" },
      { name: "DSA in C++", icon: FaCode, color: "#93C5FD" },
      { name: "Joins & CTEs", icon: TbDatabaseSearch, color: "#00CEA8" },
      { name: "Window Functions", icon: FaDatabase, color: "#818CF8" },
    ],
  },
  {
    category: "Tools",
    subtitle: "Notebooks, deployment frameworks & developer workflow",
    icon: FaTools,
    accentColor: "#F59E0B",
    skills: [
      { name: "Jupyter", icon: SiJupyter, color: "#F37626" },
      { name: "Google Colab", icon: SiGooglecolab, color: "#F9AB00" },
      { name: "Streamlit", icon: SiStreamlit, color: "#FF4B4B" },
      { name: "Flask", icon: SiFlask, color: "#E5E7EB" },
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#F3F4F6" },
      { name: "VS Code", icon: VscVscode, color: "#38BDF8" },
    ],
  },
] as const;
