<a name="readme-top"></a>

# Ashish Prajapati — Data Analytics & AI/ML 3D Portfolio

An interactive 3D portfolio built with React, TypeScript, Three.js, Framer Motion, and Tailwind CSS, showcasing projects across **Data Analytics & Business Intelligence** and **AI / Machine Learning**.

🔗 **Live Portfolio**: [portfolio2-uc45.vercel.app](https://portfolio2-uc45.vercel.app/)

[![GitHub license](https://flat.badgen.net/github/license/ashishprajapati2006/Portfolio2?icon=github&color=black&scale=1.01)](https://github.com/ashishprajapati2006/Portfolio2/blob/main/LICENSE "GitHub license")
[![Maintenance](https://flat.badgen.net/static/Maintained/yes?icon=github&color=black&scale=1.01)](https://github.com/ashishprajapati2006/Portfolio2/commits/main "Maintenance")

## ✨ Key Features

- **Equal Data Analytics & AI/ML Positioning**: Dual resume downloads (**Data Analyst** & **AI/ML**), balanced focus areas, and categorized project filtering.
- **Interactive 3D Graphics & Scroll Depth**: Scroll-reactive 3D desktop workstation, rotating 3D Earth, starfield backdrop, 3D glossy skill orbs, and `Scroll3DCard` perspective animations respecting `prefers-reduced-motion`.
- **Dashboard Lightbox Preview**: Full-size modal viewer for Power BI dashboards and AI/ML application screenshots.
- **Serverless Contact Form**: Protected `/api/contact` endpoint powered by Vercel Serverless Functions and Resend with rate limiting, honeypot spam protection, and HTML escaping.
- **Custom 404 Route**: React Router fallback route matching the portfolio theme.

## 🚀 Featured Projects

### Data Analytics & BI Dashboards
- **Customer Behavior Analysis** — Python EDA, PostgreSQL (Joins, CTEs), and Power BI dashboard across 3,900 customer records.
- **Blinkit Grocery Sales Analysis** — Excel, Power Query, DAX KPIs, and Power BI dashboard analyzing 8,523 items ($1.20M sales).
- **OLA Ride Booking Data Analysis** — SQL analysis and 5-page Power BI dashboard covering 93.15K+ ride bookings.

### AI & Machine Learning
- **EcoPilot AI** — Carbon footprint platform using Next.js, TypeScript, FastAPI, MongoDB, and Gemini Vision OCR.
- **Multi-Language Translator** — Fine-tuned mBART Transformer + LSTM Seq2Seq with Flask and Streamlit.
- **Face Mask Recognizer** — Real-time CNN detector using TensorFlow/Keras and OpenCV.
- **Movie Sentiment Analysis System** — SimpleRNN deep learning model trained on IMDB.
- **Multiple Disease Prediction System** — SVM clinical predictor deployed on Streamlit.
- **Forest Fire Weather Index (FWI) Prediction** & **Student Performance Prediction**.

## 🧰 Getting Started

1. Clone this repository:
   ```bash
   git clone https://github.com/ashishprajapati2006/Portfolio2.git
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and set your Resend credentials:
   ```env
   RESEND_API_KEY=your_resend_api_key
   SENDER_EMAIL=onboarding@resend.dev
   RECEIVER_EMAIL=ashish2772006@gmail.com
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Build for production:
   ```bash
   npm run check-types && npm run build
   ```

## 📬 Contact

- **Email**: [ashish2772006@gmail.com](mailto:ashish2772006@gmail.com)
- **LinkedIn**: [ashishprajapati27](https://www.linkedin.com/in/ashishprajapati27)
- **GitHub**: [ashishprajapati2006](https://github.com/ashishprajapati2006)
