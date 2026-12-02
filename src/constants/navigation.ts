import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail, MdPhone } from "react-icons/md";

export type NavLink = {
  id: string;
  title: string;
  link: string | null;
};

export type ResumeOption = {
  id: string;
  label: string;
  shortLabel: string;
  href: string;
  downloadName: string;
};

export const RESUMES: readonly ResumeOption[] = [
  {
    id: "data-analyst",
    label: "Download Data Analyst Resume",
    shortLabel: "Data Analyst Resume",
    href: "/resume/Data%20Analyst%20Resume.pdf",
    downloadName: "Ashish_Prajapati_Data_Analyst_Resume.pdf",
  },
  {
    id: "ai-ml",
    label: "Download AI/ML Resume",
    shortLabel: "AI/ML Resume",
    href: "/resume/AI%20ML%20Resume.pdf",
    downloadName: "Ashish_Prajapati_AI_ML_Resume.pdf",
  },
] as const;

export const NAV_LINKS: readonly NavLink[] = [
  { id: "about", title: "About", link: null },
  { id: "work", title: "Experience", link: null },
  { id: "tech", title: "Skills", link: null },
  { id: "projects", title: "Projects", link: null },
  { id: "achievements", title: "Achievements", link: null },
  { id: "contact", title: "Contact", link: null },
  {
    id: "source-code",
    title: "GitHub",
    link: "https://github.com/ashishprajapati2006",
  },
] as const;

export const CONTACT_INFO = [
  {
    icon: MdEmail,
    label: "Email",
    value: "ashish2772006@gmail.com",
    link: "mailto:ashish2772006@gmail.com",
  },
  {
    icon: MdPhone,
    label: "Phone",
    value: "+91 8168027116",
    link: "tel:+918168027116",
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "ashishprajapati27",
    link: "https://www.linkedin.com/in/ashishprajapati27",
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "ashishprajapati2006",
    link: "https://github.com/ashishprajapati2006",
  },
] as const;
