# EHRS | Electronic Health Record System 🏥

A modern, integrated solution designed to digitize medical records and facilitate seamless communication between doctors and patients, featuring real-time monitoring of vital signs via IoT.

---

## 🚀 Overview
The **EHRS Frontend** provides a streamlined and secure experience for healthcare professionals. It allows them to manage patient histories, access detailed medical reports, and monitor live health data transmitted from measurement devices.

## ✨ Key Features
* **👤 Comprehensive Dashboards:** Specialized interfaces for Doctors and Patients.
* **📊 Vital Signs Visualization:** Real-time charts for heart rate, oxygen levels, and temperature.
* **📂 Medical Records:** Digital management of prescriptions, diagnoses, and lab results.
* **🔔 Live Notifications:** Instant alerts for abnormal vital sign readings.
* **📱 Responsive UI:** Optimized for all devices using a "Mobile-First" approach.

## 🛠️ Tech Stack
* **Core:** [React.js](https://reactjs.org/) & [TypeScript](https://www.typescriptlang.org/)
* **Build Tool:** [Vite](https://vitejs.dev/)
* **Styling:** [Tailwind CSS](https://tailwindcss.com/) & [Shadcn/ui](https://ui.shadcn.com/)
* **State & Data Fetching:** [TanStack Query (v5)](https://tanstack.com/query/latest)
* **Icons & Animation:** [Lucide React](https://lucide.dev/) & [Framer Motion](https://www.framer.com/motion/)
* **Validation:** [Zod](https://zod.dev/) & [React Hook Form](https://react-hook-form.com/)

## 📂 Project Structure
```text
src/
├── assets/          # Static files (images, icons)
├── components/      # Reusable UI components (shadcn/ui custom)
├── hooks/           # Custom hooks for Bluetooth & Logic
├── pages/           # Main views (Dashboard, Patient Profile, etc.)
├── services/        # API calls and IoT/BLE integration
├── store/           # Global state management
└── utils/           # Helper functions and formatting