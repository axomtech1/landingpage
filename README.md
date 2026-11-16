# Axom Tech — Modern Software & Digital Engineering

> **Build • Innovate • Transform**  
> Centralized Education CRM / ERP platforms and high-performance custom digital solutions built for schools, colleges, and growing enterprises in Assam and across India.

---

## 🌟 Overview

**Axom Tech** is an emerging technology company based in Assam, India. We build modular, cloud-ready software products and custom digital systems designed around real operational workflows. 

Our mission is to eliminate manual paperwork bottlenecks, disconnected spreadsheets, and fragmented tools for institutions and businesses, empowering them with secure, intuitive, and scalable technology.

- 🌐 **Website**: [https://axomtech.co.in](https://axomtech.co.in)
- ✉️ **Inquiries**: [contact@axomtech.co.in](mailto:contact@axomtech.co.in)
- 📍 **Headquarters**: Assam, India

---

## 🚀 Core Offerings & Features

### 1. Flagship Product: Education Management Platform (CRM / ERP)
A comprehensive, modular institutional ecosystem tailored for schools, colleges, and universities:
- **Administration & Admissions**: Digital application forms, merit list generation, document verification, biometric attendance, and staff management.
- **Academic & Curriculum**: Timetable scheduling, course allocation, grading systems, automated report cards, and LMS integrations.
- **Finance & Payments**: Fee structures, online payment gateways, automated fee receipts, pending balance alerts, and financial auditing.
- **Portals & Communication**: Student/parent web portal, instant SMS/WhatsApp alerts, teacher communication channels, and notice boards.
- **Analytics & Reporting**: Real-time enrollment KPIs, fee collection charts, academic performance insights, and government compliance exports.

### 2. Comprehensive Digital Engineering Services
- **Web Development**: High-performance institutional websites, corporate portals, and high-conversion landing pages.
- **Mobile App Development**: Cross-platform iOS & Android applications with offline-first support and push notifications.
- **Custom Software Engineering**: Workflow automation engines, bespoke internal CRM/ERP software, and database-driven enterprise tools.
- **UI/UX Design Systems**: Design systems, interactive Figma prototypes, accessible user flows, and modern design aesthetics.
- **Digital Transformation**: Legacy data migration, cloud deployment (AWS/GCP), API integrations, and continuous support.

### 3. Trust Pillars ("Why Us")
1. **Built for Real Organizations**: Zero-friction, practical solutions that address real operational headaches.
2. **Deep Local Understanding**: Rooted in Assam, engineered to accommodate regional, linguistic, and regulatory operational dynamics.
3. **Modular & Scalable**: Pay only for the modules needed now, scale seamlessly as the institution grows.
4. **Modern User Experience**: Clean typography, intuitive navigation, and dark glassmorphic aesthetics.
5. **Scalable Enterprise Stack**: Secure role-based access control (RBAC), data encryption, and resilient cloud architectures.
6. **Long-Term Technology Partner**: Hands-on onboarding, staff training, guaranteed SLAs, and dedicated technical maintenance.

### 4. 6-Phase Engagement Lifecycle
`01 Discover` ➔ `02 Plan` ➔ `03 Design` ➔ `04 Build` ➔ `05 Deploy` ➔ `06 Support`

---

## 👥 Engineering & Leadership Team

| Name | Role | Profile Summary |
| :--- | :--- | :--- |
| **Omed** | Senior Software Engineer | Distributed systems architecture, cloud infrastructure, and robust backend engineering. |
| **Deepjyoti** | Sales Lead | Client partnerships, institutional outreach, and business growth strategy across Assam. |
| **Parbin** | Marketing Lead | Brand strategy, digital campaign execution, and community engagement. |
| **SR** | Software Developer | Full-stack web applications, UI design systems, and responsive front-end engineering. |

---

## 🛠️ Technology Stack

- **Core**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS v3, Custom Design System Tokens, CSS Glassmorphism
- **Icons**: Lucide React
- **Assets**: High-resolution 3D AI-generated artworks, official brand logo (Assam rhino & digital 'A' emblem with transparent background)
- **SEO & Structured Data**: JSON-LD schema, OpenGraph & Twitter cards, semantic HTML5

---

## 📁 Repository Structure

```text
Axom Tech/
├── public/
│   ├── assets/
│   │   ├── logo.png                  # Transparent official brand logo badge
│   │   ├── logo-icon.png             # Standalone transparent 'A' + Rhino icon emblem
│   │   ├── hero-bg.jpg               # 3D futuristic AI-generated Hero visual
│   │   ├── education-dashboard.png   # Education ERP live dashboard preview
│   │   ├── team-omed.jpg             # 3D executive portrait (Omed)
│   │   ├── team-deepjyoti.jpg        # 3D executive portrait (Deepjyoti)
│   │   ├── team-parbin.jpg           # 3D executive portrait (Parbin)
│   │   └── team-sr.jpg               # 3D executive portrait (SR)
│   └── favicon.svg                   # Brand favicon
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx            # Sticky transparent-to-glass header navigation
│   │   │   └── Footer.tsx            # Comprehensive dark brand footer & links
│   │   ├── sections/
│   │   │   ├── Hero.tsx              # Hero section with 3D visual & clear CTAs
│   │   │   ├── EducationERP.tsx      # Flagship product interactive module showcase
│   │   │   ├── ServicesGrid.tsx      # 5 core digital services + integrated card
│   │   │   ├── WhyAxomTech.tsx       # 6 trust pillars
│   │   │   ├── Process.tsx           # 6-phase development methodology
│   │   │   ├── Team.tsx              # 4-member executive team grid
│   │   │   └── ContactSection.tsx    # Direct in-page lead inquiry form
│   │   ├── ui/
│   │   │   ├── Badge.tsx             # Pulsing status and category badges
│   │   │   ├── Button.tsx            # Primary, secondary, outline, and ghost buttons
│   │   │   ├── Modal.tsx             # Accessible backdrop dialog modal
│   │   │   └── SectionHeading.tsx    # Streamlined compact section header component
│   │   ├── forms/
│   │   │   └── RequestDemoModal.tsx  # Multi-step demo request lead capture modal
│   │   └── seo/
│   │       └── MetaTags.tsx          # Dynamic document title, meta, and JSON-LD schema
│   ├── data/
│   │   ├── educationModules.ts       # ERP modules & categories data mapping
│   │   ├── services.ts               # Digital services list and deliverable chips
│   │   ├── pillars.ts                # Why Us trust pillars
│   │   ├── process.ts                # 6-step engagement process
│   │   └── team.ts                   # Team member details & roles
│   ├── lib/
│   │   ├── leadService.ts            # Lead submission & local persistence service
│   │   └── utils.ts                  # Smooth scrolling helper & clsx/twMerge utility
│   ├── App.tsx                       # Root application component
│   ├── main.tsx                      # Vite React DOM entry point
│   └── index.css                     # Design system CSS variables, glassmorphism & gradients
├── index.html                        # Base HTML template with primary SEO tags
├── package.json                      # Dependencies and build scripts
├── tailwind.config.js                # Tailwind theme extensions & custom color tokens
├── tsconfig.json                     # TypeScript compiler configuration
└── vite.config.ts                    # Vite build configuration
```

---

## ⚡ Getting Started

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm** or **yarn**

### Installation
1. Clone or open the repository:
   ```bash
   cd "Axom Tech"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Launch development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

4. Build for production:
   ```bash
   npm run build
   ```

5. Preview production build:
   ```bash
   npm run preview
   ```

---

## 📄 License & Brand Rights

Copyright © 2026 **Axom Tech**. All rights reserved.  
Official brand assets, logos, and proprietary software designs belong exclusively to Axom Tech.
