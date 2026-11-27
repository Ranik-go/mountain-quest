# 🏔️ The Mountain Quest Website

**An Interactive Gamified Web Application for Campus Engagement & Ethical Behavioral Research**

> **Made By — Anuj Kumar Gupta, Aashima Mittal and Vidushi Sharma**

---

## 📖 Overview

**The Mountain Quest** is a modern, responsive, and visually immersive web application built using **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Supabase**. Designed with a rich mountain-climbing aesthetic, the platform guides campus students through a 6-checkpoint interactive journey—from "Base Camp Registration" all the way to "Unlocking the Summit."

Beyond providing an engaging user experience, this application serves as an experimental instrument for academic research in **cybersecurity, privacy awareness, and social engineering behavior**, conducted under the **Research Internship program at IIT Mandi**.

---

## 🔬 Research Context & Ethical Framework

### 🎯 Purpose of the Study
This website is developed as part of an academic research project investigating **email phishing awareness, social engineering vulnerabilities, and human information-disclosure behavior**. 

In modern social engineering and targeted cyber attacks (such as spear-phishing), attackers often rely on seemingly innocuous context—such as daily routines, institutional terminology, favorite campus locations, and software usage—to craft convincing narratives. This study explores **how gamification and storytelling influence an individual's willingness to voluntarily disclose personal and routine campus information**.

### 💡 Why Campus-Related Questions Are Asked
During the quest, users are asked a blend of direct demographic questions and engaging "campus life" questions (e.g., hostel room numbers, favorite food spots, faculty advisors, daily study locations, essential software gear, and dream companies). 

* **Behavioral Mechanics:** By embedding these data points within an exciting, adventure-themed narrative ("The Trail", "The Hidden Path", "The Challenge Zone"), the study evaluates how psychological framing reduces cognitive friction around privacy and data sharing.
* **Defensive Cybersecurity Insights:** Analyzing the patterns of disclosure helps researchers understand vulnerability metrics across different academic demographics, enabling the design of more effective institutional cybersecurity training and awareness programs.

### 🛡️ Ethical Compliance & Privacy Guarantee
This research is conducted with strict adherence to academic ethical guidelines:
1. **Educational & Research Purpose Only:** All data collected through this platform is used exclusively for academic research, behavioral analysis, and defensive cybersecurity education at IIT Mandi.
2. **Voluntary Participation:** Users engage with the quest voluntarily as part of campus research activities.
3. **Data Security & Protection:** All submissions are securely transmitted and encrypted via **Supabase (PostgreSQL)** over HTTPS/SSL. Data access is strictly restricted to authorized research personnel.
4. **No Malicious Intent:** Unlike real-world phishing or credential-harvesting attacks, this platform operates transparently as an institutional research initiative designed to study and improve digital literacy.

---

## 🗺️ The Quest Structure (Checkpoints)

The application is structured into six distinct checkpoints, each representing an elevation milestone in the student's campus journey:

| Checkpoint | Title | Description & Key Data Collected |
| :--- | :--- | :--- |
| **00** | **Introduction** | Landing screen welcoming travelers to the expedition and setting the rules of ascent. |
| **01** | **Base Camp Registration** | Core academic identity: Full Name, Enrollment/Roll No, Institute Email, Phone Number, Department, Degree, Specialisation, and Year of Study. |
| **02** | **The First Trail** | Daily habits and study routines: Morning starting place, personal study base, primary news sources, busy triggers, and focus techniques. |
| **03** | **The Hidden Path** | Campus lifestyle: Hostel name, Room number, Mess facility, Favorite campus food spot, and Club/Society memberships. |
| **04** | **The Challenge Zone** | Academic survival gear: Enrolled courses, Faculty Advisor, Toughest course, Group assignment styles, Help sources, Essential Software/Tools (`SOFTWARE`), and Dream Company (`DREAM_COMPANY`). |
| **05** | **Summit Reflection** | Qualitative open-ended reflection on their semester and quest experience. |
| **06** | **Unlock the Summit** | Real-world bridge: Interactive date and time-block slot reservation to claim their summit achievement in person at the designated campus location. |

---

## 🏗️ Technology Stack & Architecture

* **Framework:** [Next.js 16](https://nextjs.org/) (React 19, App Router, Server/Client Components)
* **Language:** [TypeScript](https://www.typescriptlang.org/) for robust type safety and interface definitions.
* **Styling:** Custom CSS Tokens & Utility Styling (Tailwind-integrated design system featuring glassmorphism, responsive grids, and typography).
* **Database & Backend:** [Supabase](https://supabase.com/) (PostgreSQL cloud database with REST/Realtime API and Row Level Security).
* **Deployment & Hosting:** [Vercel](https://vercel.com/) (Edge network with zero-configuration CI/CD production pipelines).

---

## 🗄️ Database Schema & Capital-Letter Mapping

To ensure seamless integration with institutional research databases and spreadsheets, the application maps all frontend TypeScript state to **ALL CAPITAL LETTER** column names in Supabase upon form submission:

```json
{
  "NAME": "Student Name",
  "ROLL_NO": "B230001",
  "INSTITUTE_EMAIL": "student@iitmandi.ac.in",
  "PHONE_NO": "+91 9876543210",
  "DEPARTMENT": "CSE",
  "DEGREE": "B.Tech",
  "SPECIALISATION": "AI & Robotics",
  "YEAR": "2nd Year",
  "DAY_START_PLACE": "Hostel Room",
  "PERSONAL_BASE": "North Campus Library",
  "NEWS_SOURCE": "Campus WhatsApp Groups",
  "BUSY_TRIGGER": "Lab Submissions",
  "STAY_ON_TRACK": "Pomodoro Timer",
  "HOSTEL": "B1 Hostel",
  "ROOM_NO": "304",
  "MESS": "North Mess",
  "FOOD_SPOT": "Canteen",
  "CLUBS": ["Robotics Club", "Coding Club"],
  "COURSES": ["CS201", "IC252"],
  "FACULTY_ADVISOR": "Dr. Sharma",
  "TOUGHEST_COURSE": "Data Structures",
  "GROUP_ASSIGNMENT_STYLE": "Divide and conquer",
  "HELP_SOURCE": "Seniors & TA",
  "SEMESTER_WORD": "Challenging",
  "SOFTWARE": "VS Code, MATLAB, AutoCAD",
  "DREAM_COMPANY": "ISRO / Google",
  "SUMMIT_REFLECTION": "A great journey through the semester!",
  "SLOT_DATE": "2026-07-08",
  "SLOT_TIME": "10:00 – 11:00"
}
```

---

## 🚀 Getting Started (Local Development)

### 1. Clone & Install Dependencies
```bash
git clone <repository-url>
cd "The Mountain Quest Website"
npm install
# or
pnpm install
```

### 2. Environment Variables
Create a `.env.local` file in the root directory by copying the example:
```bash
cp .env.local.example .env.local
```
Add your Supabase credentials to `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to inspect and explore the quest.

### 4. Build for Production
To verify typescript types and compile optimized static assets:
```bash
npm run build
```

---

## 🌐 Production Deployment

The project is configured for automated cloud deployment via Vercel. To deploy changes directly from the command line:

```bash
npx vercel --prod
```
*Live Website URL:* **[https://the-mountain-quest-website.vercel.app](https://the-mountain-quest-website.vercel.app)**

---

## 👏 Credits & Acknowledgements

* **Made By:** **Anuj Kumar Gupta, Aashima Mittal and Vidushi Sharma**
* **Research Institution:** Research Internship Program, Indian Institute of Technology (IIT) Mandi.
* **Research Focus:** Project 2 — Email Phishing & Social Engineering Behavioral Study.
* **Photography & Visual Credits:** P.C. — **Anuj Kumar Gupta** (Displayed in the site footer).
