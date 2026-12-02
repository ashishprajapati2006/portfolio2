export type ProjectTag = {
  name: string;
  color: string;
};

export type ProjectItem = {
  name: string;
  description: string;
  tags: readonly ProjectTag[];
  image: string;
  source_code_link: string;
  live_site_link?: string;
  highlights?: readonly string[];
  category: "data-analytics" | "ai-ml";
};

export const DATA_ANALYTICS_PROJECTS: readonly ProjectItem[] = [
  {
    name: "Customer Behavior Analysis",
    description:
      "Analyzed 3,900 customer records to understand purchasing patterns, revenue trends, customer segmentation, and shopping behavior.",
    highlights: [
      "Data cleaning and EDA using Python.",
      "PostgreSQL analysis using Joins, CTEs, and aggregations.",
      "Interactive Power BI dashboard.",
      "Identified 3,116 loyal, 701 returning, and 83 new customers.",
    ],
    tags: [
      { name: "Python", color: "blue-text-gradient" },
      { name: "Pandas", color: "green-text-gradient" },
      { name: "NumPy", color: "pink-text-gradient" },
      { name: "PostgreSQL", color: "blue-text-gradient" },
      { name: "Power BI", color: "orange-text-gradient" },
    ],
    image: "/img/Customer Behavior Analysis Dashboard.png",
    source_code_link:
      "https://github.com/ashishprajapati2006/Customer-Behavior-Analysis",
    category: "data-analytics",
  },
  {
    name: "Blinkit Grocery Sales Analysis",
    description:
      "Analyzed 8,523 grocery items to evaluate sales performance, product categories, outlet locations, and revenue trends.",
    highlights: [
      "Power Query data transformation.",
      "DAX-based KPI calculations.",
      "Interactive Power BI dashboard.",
      "$1.20M total sales, $141 average sales, and 3.9 average customer rating.",
    ],
    tags: [
      { name: "Microsoft Excel", color: "green-text-gradient" },
      { name: "Power BI", color: "orange-text-gradient" },
      { name: "Power Query", color: "blue-text-gradient" },
      { name: "DAX", color: "pink-text-gradient" },
    ],
    image: "/img/Blinkit Dashboard.png",
    source_code_link:
      "https://github.com/ashishprajapati2006/Blinkit-Grocery-Sales-Analysis",
    category: "data-analytics",
  },
  {
    name: "OLA Ride Booking Data Analysis",
    description:
      "Analyzed 93.15K+ ride bookings to understand booking trends, revenue, vehicle performance, and customer behavior.",
    highlights: [
      "SQL-based booking and revenue analysis.",
      "Payment and cancellation analysis.",
      "Five-page Power BI dashboard.",
      "32M booking value and identified a 28.08% cancellation rate.",
    ],
    tags: [
      { name: "SQL", color: "blue-text-gradient" },
      { name: "Power BI", color: "orange-text-gradient" },
      { name: "DAX", color: "pink-text-gradient" },
      { name: "Data Visualization", color: "green-text-gradient" },
    ],
    image: "/img/Ola Dashboard.png",
    source_code_link: "https://github.com/ashishprajapati2006/Ola-Project",
    category: "data-analytics",
  },
] as const;

export const AI_ML_PROJECTS: readonly ProjectItem[] = [
  {
    name: "EcoPilot AI",
    description:
      "AI-powered Net Zero platform with carbon calculation, utility bill scanning (Gemini Vision OCR), visual appliance audits, and conversational coaching.",
    tags: [
      { name: "Next.js", color: "blue-text-gradient" },
      { name: "Gemini API", color: "green-text-gradient" },
      { name: "TypeScript", color: "pink-text-gradient" },
      { name: "TailwindCSS", color: "blue-text-gradient" },
    ],
    image: "/img/Ecopilot ai.png",
    source_code_link:
      "https://github.com/ashishprajapati2006/Carbon-Footprint",
    live_site_link: "https://carbon-footprint-dun.vercel.app/",
    category: "ai-ml",
  },
  {
    name: "Multi-Language Translator",
    description:
      "Combines fine-tuned mBART (Transformer) and custom LSTM Seq2Seq for flexible translation, delivered via Flask and Streamlit with Hugging Face.",
    tags: [
      { name: "mBART", color: "blue-text-gradient" },
      { name: "Transformer", color: "green-text-gradient" },
      { name: "LSTM", color: "pink-text-gradient" },
      { name: "Flask", color: "blue-text-gradient" },
      { name: "Streamlit", color: "green-text-gradient" },
      { name: "Hugging Face", color: "pink-text-gradient" },
    ],
    image: "/img/Multi Language Translator.jpeg",
    source_code_link:
      "https://github.com/ashishprajapati2006/Multi-Language-Translator",
    live_site_link: "https://multi-language-translator.streamlit.app/",
    category: "ai-ml",
  },
  {
    name: "Face Mask Recognizer",
    description:
      "CNN-based face mask detection model using TensorFlow/Keras and OpenCV for single images, group photos, and live webcam inference.",
    tags: [
      { name: "CNN", color: "blue-text-gradient" },
      { name: "TensorFlow", color: "green-text-gradient" },
      { name: "Keras", color: "pink-text-gradient" },
      { name: "OpenCV", color: "blue-text-gradient" },
      { name: "Streamlit", color: "green-text-gradient" },
      { name: "Flask", color: "pink-text-gradient" },
    ],
    image: "/img/FACE MASK RECOGNIZER.jpeg",
    source_code_link:
      "https://github.com/ashishprajapati2006/Face-Mask-recognition",
    live_site_link: "https://face-mask-recognition.streamlit.app/",
    category: "ai-ml",
  },
  {
    name: "Movie Sentiment Analysis System",
    description:
      "Sentiment analyzer using a SimpleRNN deep learning model trained on IMDB with 128-dim word embeddings, sequence padding, and Streamlit UI.",
    tags: [
      { name: "SimpleRNN", color: "blue-text-gradient" },
      { name: "Deep Learning", color: "green-text-gradient" },
      { name: "Python", color: "pink-text-gradient" },
      { name: "IMDB", color: "blue-text-gradient" },
      { name: "Streamlit", color: "green-text-gradient" },
    ],
    image: "/img/MOVIE SENTIMENT ANALYSIS SYSTEM.jpeg",
    source_code_link:
      "https://github.com/ashishprajapati2006/Movie-Sentiment-Analyzer",
    live_site_link: "https://movie-sentiment-analyzer-app.streamlit.app/",
    category: "ai-ml",
  },
  {
    name: "Multiple Disease Prediction System",
    description:
      "Multi-disease prediction system for Diabetes, Heart Disease, and Parkinson's using SVM, integrated into one Streamlit web app.",
    tags: [
      { name: "Python", color: "blue-text-gradient" },
      { name: "SVM", color: "green-text-gradient" },
      { name: "Streamlit", color: "pink-text-gradient" },
    ],
    image: "/img/multiple disease prediction systeam.jpeg",
    source_code_link:
      "https://github.com/ashishprajapati2006/Multiple-disease-prediction-system",
    live_site_link:
      "https://multiple-disease-prediction-system-j33cjgvi47vrzknqyigkag.streamlit.app/",
    category: "ai-ml",
  },
  {
    name: "Forest Fire Weather Index (FWI) Prediction System",
    description:
      "Ridge Regression model to predict forest fire risk with an interactive Streamlit web app deployed on Streamlit Cloud.",
    tags: [
      { name: "Python", color: "blue-text-gradient" },
      { name: "Ridge Regression", color: "green-text-gradient" },
      { name: "Streamlit", color: "pink-text-gradient" },
    ],
    image: "/img/Forest Fire Weather Index (FWI) Prediction System.jpeg",
    source_code_link:
      "https://github.com/ashishprajapati2006/Fire-Weather-Index",
    live_site_link: "https://fire-weather-index.streamlit.app/",
    category: "ai-ml",
  },
  {
    name: "Student Performance Prediction System",
    description:
      "ML models to predict student exam scores across multiple algorithms, with Flask and Streamlit apps for testing and demonstration.",
    tags: [
      { name: "Python", color: "blue-text-gradient" },
      { name: "Machine Learning", color: "green-text-gradient" },
      { name: "Flask", color: "pink-text-gradient" },
      { name: "Streamlit", color: "blue-text-gradient" },
    ],
    image: "/img/Student Performance Prediction System.jpeg",
    source_code_link:
      "https://github.com/ashishprajapati2006/student-performance-flask",
    live_site_link: "https://student-exam.streamlit.app/",
    category: "ai-ml",
  },
] as const;

export const PROJECTS = [...DATA_ANALYTICS_PROJECTS, ...AI_ML_PROJECTS] as const;
