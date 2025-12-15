# 🏦 AI-Powered Digital Personal Loan Assistant

<div align="center">

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6.2-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-5.4.11-646CFF?logo=vite)

An intelligent, conversational loan application system that simulates the complete end-to-end personal loan journey from application to sanction letter generation.

[Features](#-features) • [Demo](#-demo) • [Installation](#-installation) • [Architecture](#-architecture) • [Tech Stack](#-tech-stack)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Demo](#-demo)
- [Installation](#-installation)
- [Usage](#-usage)
- [Architecture](#-architecture)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Key Components](#-key-components)
- [Services](#-services)
- [Testing](#-testing)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 Overview

This **AI-Powered Digital Personal Loan Assistant** is a modern, conversational UI that simulates a complete loan application workflow. Built as a hackathon demo, it showcases how AI and automation can streamline the traditionally complex loan approval process into an intuitive chat experience.

The system handles:
- 💬 **Conversational Application** - Natural language loan application flow
- 🔐 **Mock KYC Verification** - Simulated identity verification using PAN and phone
- 📊 **Credit Assessment** - Automated credit score checking
- ⚖️ **Intelligent Underwriting** - Rule-based loan approval decisions
- 📄 **Sanction Letter Generation** - Professional PDF document creation
- 📱 **Responsive Design** - Mobile-first, beautiful UI with Tailwind CSS

---

## ✨ Features

### Core Functionality
- **Conversational Interface**: Chat-based loan application that guides users step-by-step
- **Real-time Validation**: Input validation with instant feedback
- **Mock KYC System**: Phone number and PAN-based identity verification
- **Credit Score Simulation**: Dynamic credit scoring based on PAN patterns
- **Smart Underwriting**: Multi-rule decision engine for loan approval
- **EMI Calculator**: Automatic monthly installment computation
- **PDF Generation**: Professional sanction letters with jsPDF
- **Journey Tracking**: Visual progress indicators for each step

### Technical Highlights
- **TypeScript**: Fully typed for better developer experience
- **Component Library**: shadcn/ui components with Radix UI primitives
- **State Management**: React hooks with custom state logic
- **Animations**: Smooth transitions with Framer Motion
- **Form Handling**: React Hook Form with Zod validation
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Fast Development**: Vite for lightning-fast HMR and builds

---

## 🎬 Demo

### How to Test the Application

1. **Start the conversation**: Say "I want a personal loan"

2. **Use demo credentials**:
   - **High Credit Score** (750+): PAN ending with 'A' (e.g., `ABCDE1234A`)
   - **Medium Credit Score** (680+): PAN ending with 'B' (e.g., `ABCDE1234B`)
   - **Low Credit Score** (<700): Any other PAN ending (e.g., `ABCDE1234C`)

3. **Pre-registered phone numbers**: `9876543210` to `9876543214` for instant KYC

4. **Journey Steps**:
   - 📝 Application Start
   - 🔐 KYC Verification
   - 📊 Credit Check
   - ⚖️ Underwriting
   - 📄 Sanction Letter

---

## 🚀 Installation

### Prerequisites

- **Node.js** (v18 or higher) - [Install via nvm](https://github.com/nvm-sh/nvm)
- **npm** or **bun** package manager

### Setup Steps

```bash
# 1. Clone the repository
git clone <YOUR_GIT_URL>
cd loan-assistant-system

# 2. Install dependencies
npm install
# or if using bun
bun install

# 3. Start development server
npm run dev
# or
bun dev

# 4. Open in browser
# Navigate to http://localhost:5173
```

### Build for Production

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

---

## 🏗️ Architecture

### Application Flow

```
User Input → Chat Interface → State Management → Service Layer → Response
                                    ↓
                              Loan Application
                                    ↓
                    ┌──────────────┼──────────────┐
                    ↓              ↓              ↓
              KYC Service   Credit Service   Underwriting
                    ↓              ↓              ↓
                    └──────────────┼──────────────┘
                                   ↓
                          Sanction Letter → PDF
```

### State Management Pattern

The application uses a custom React hook (`useLoanChat`) that manages:
- **Conversation State**: Multi-step dialogue flow
- **Application State**: User data collection
- **Service Integration**: Asynchronous API simulation
- **UI State**: Loading indicators and message history

---

## 🛠️ Tech Stack

### Frontend Framework
- **React** 18.3.1 - UI library
- **TypeScript** 5.6.2 - Type safety
- **Vite** 5.4.11 - Build tool & dev server

### UI & Styling
- **Tailwind CSS** 3.4.17 - Utility-first styling
- **shadcn/ui** - Component library
- **Radix UI** - Accessible primitives
- **Framer Motion** 12.23.26 - Animations
- **Lucide React** - Icon library

### Form & Validation
- **React Hook Form** 7.54.2
- **Zod** 3.24.1 - Schema validation
- **@hookform/resolvers** 3.10.0

### State & Data
- **TanStack Query** 5.83.0 - Server state management
- **date-fns** 3.6.0 - Date utilities

### Document Generation
- **jsPDF** 3.0.4 - PDF creation

### Routing
- **React Router DOM** 7.1.1

---

## 📁 Project Structure

```
loan-assistant-system/
├── src/
│   ├── components/           # React components
│   │   ├── ui/              # shadcn/ui components
│   │   ├── ChatBubble.tsx   # Message component
│   │   ├── ChatInput.tsx    # User input field
│   │   ├── ChatWindow.tsx   # Main chat container
│   │   ├── LoanJourneySteps.tsx  # Progress tracker
│   │   └── TypingIndicator.tsx   # Loading animation
│   │
│   ├── pages/               # Route pages
│   │   ├── Index.tsx        # Home/Main page
│   │   └── NotFound.tsx     # 404 page
│   │
│   ├── hooks/               # Custom React hooks
│   │   ├── useLoanChat.ts   # Main chat logic
│   │   ├── use-mobile.tsx   # Mobile detection
│   │   └── use-toast.ts     # Toast notifications
│   │
│   ├── services/            # Business logic
│   │   └── loanService.ts   # KYC, Credit, Underwriting
│   │
│   ├── types/               # TypeScript definitions
│   │   └── loan.ts          # Interface definitions
│   │
│   ├── data/                # Mock data
│   │   └── mockCrm.ts       # Customer database
│   │
│   ├── lib/                 # Utilities
│   │   └── utils.ts         # Helper functions
│   │
│   ├── App.tsx              # Root component
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
│
├── public/                  # Static assets
├── vite.config.ts          # Vite configuration
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript config
└── package.json            # Dependencies
```

---

## 🧩 Key Components

### ChatWindow
Main container managing the conversation interface with:
- Message history display
- Real-time typing indicators
- Auto-scroll functionality
- Input handling

### LoanJourneySteps
Visual progress tracker showing:
- Current step highlighting
- Completed step indicators
- Step descriptions
- Responsive layout

### useLoanChat Hook
Custom hook managing:
- Conversation flow state machine
- User input processing
- Service orchestration
- Response generation

---

## 🔧 Services

### verifyKYC(phone, pan)
Simulates identity verification:
- Cross-references phone and PAN
- Returns customer name if found
- Validates against mock CRM database

### performCreditCheck(pan)
Generates credit scores:
- PAN ending 'A': 750-800 (LOW risk)
- PAN ending 'B': 680-720 (MEDIUM risk)
- Others: 610-670 (HIGH risk)

### runUnderwriting(amount, salary, creditScore)
Rule-based approval engine:
- Evaluates credit worthiness
- Determines approval amount
- Calculates interest rates
- Provides rejection reasons

### generateSanctionLetter(application, underwriting)
Creates formal sanction:
- Generates reference number
- Calculates EMI
- Formats approval details
- Returns structured data

### generatePDF(sanctionLetter)
PDF document generation:
- Professional layout
- Bank branding
- Loan details table
- Terms and conditions

---

## 🧪 Testing

```bash
# Run linting
npm run lint

# Type checking
npx tsc --noEmit
```

### Manual Testing Scenarios

1. **Happy Path**: PAN ending in 'A', phone 9876543210, ₹100,000 loan
2. **Partial Approval**: PAN ending in 'B', ₹200,000 loan
3. **Rejection**: PAN ending in 'C', low salary
4. **New Customer**: Unregistered phone/PAN combination

---

## 🌐 Deployment

### Build & Deploy

```bash
# Production build
npm run build

# Output in dist/ folder
```

### Deployment Platforms

- **Vercel**: `npm i -g vercel && vercel`
- **Netlify**: Drag & drop `dist/` folder
- **GitHub Pages**: Configure in repository settings
- **Railway**: Connect GitHub repository

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 🙏 Acknowledgments

- **shadcn/ui** for the beautiful component library
- **Radix UI** for accessible primitives
- **Tailwind CSS** for utility-first styling
- **Lovable** for the initial project scaffold

---

<div align="center">

**Built with ❤️ for the Hackathon**

[⬆ Back to Top](#-ai-powered-digital-personal-loan-assistant)

</div>
