export const EXPERIENCES = [
  {
    title: "Machine Learning Intern",
    company_name: "PharmSight Research and Analytics",
    location: "Remote",
    iconLabel: "ML",
    iconBg: "#383E56",
    date: "June 2025 – July 2025 | Remote",
    points: [
      "Performed feature engineering and exploratory data analysis (EDA) on healthcare datasets using Python, Pandas, and NumPy.",
      "Implemented and benchmarked supervised and unsupervised models including SVM, KMeans, and Random Forest for clinical predictions.",
      "Developed and deployed a Multiple Disease Prediction System using SVM and Streamlit for real-time user access.",
      "Strengthened practical experience in data preprocessing, model evaluation, and deployment workflows.",
    ],
  },
  {
    title: "Research Intern – Cybersecurity",
    company_name: "MNIT Jaipur",
    location: "Jaipur",
    iconLabel: "SEC",
    iconBg: "#E6DEDD",
    date: "June 2025 – July 2025 | Jaipur",
    points: [
      "Conducted reverse engineering and exploit analysis in a controlled cybersecurity research environment.",
      "Analyzed real-world vulnerabilities and Metasploit payloads including EternalBlue, VSFTPD, and Samba.",
      "Gained hands-on security testing experience using Kali Linux, Metasploit Framework, and Meterpreter.",
      "Documented exploit execution behavior and defensive mitigations for technical lab reports.",
    ],
  },
] as const;

export const HACKATHON_ACHIEVEMENTS = [
  {
    title: "National CyberShield Hackathon",
    organization: "MP Police",
    achievement: "Top 35 – National CyberShield Hackathon",
    badge: "Top 35 Finalist",
  },
  {
    title: "Arjuna 2.0",
    organization: "NIT Agartala",
    achievement: "Top 5 – Arjuna 2.0, NIT Agartala",
    badge: "Top 5 Finalist",
  },
  {
    title: "TechJam 2.0",
    organization: "Code Rangers × Microsoft",
    achievement: "National Finalist (Top 40)",
    badge: "Top 40 Finalist",
  },
  {
    title: "6x National Hackathon Finalist",
    organization: "National Competitions",
    achievement:
      "Finalist across TechJam 2.0, Arjuna 2.0, National CyberShield Hackathon, Electrathon 8.0 & more",
    badge: "6x National Finalist",
  },
] as const;

export type CertificationItem = {
  title: string;
  issuer: string;
  url: string | null;
};

export const CERTIFICATIONS: readonly CertificationItem[] = [
  {
    title: "Complete Data Science, Machine Learning, Deep Learning & NLP Bootcamp",
    issuer: "Udemy",
    url: "https://www.udemy.com/certificate/UC-1374b0ee-8714-4f80-88ce-5c37b0af3f9a/",
  },
  {
    title: "Industrial Training in Cybersecurity",
    issuer: "MNIT Jaipur",
    url: "/Certificate/MNIT_ashish_certificate.pdf",
  },
  {
    title: "Industrial Training in AI/ML",
    issuer: "PharmSight Research and Analytics",
    url: "/Certificate/Ashish Pharmsight certi.pdf",
  },
  {
    title: "National CyberShield Hackathon Certificate",
    issuer: "MP Police",
    url: "/Certificate/National Cybershield Hackathon Certi.jpg",
  },
  {
    title: "AI/ML for Geodata Analysis",
    issuer: "ISRO",
    url: "/Certificate/AI ML certificate isro.png",
  },
  {
    title: "Arjuna 2.0 Hackathon Certificate",
    issuer: "NIT Agartala",
    url: "/Certificate/Arjuna 2.0 certificate.png",
  },
  {
    title: "Rajasthan Digifest X Tie Global Hackathon",
    issuer: "Rajasthan Government",
    url: "/Certificate/Rajasthan Digifest X Tie Global Hackathon certificate.jpg",
  },
] as const;
