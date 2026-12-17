# XenLoop

**A Smarter Way to Manage Subscriptions and Recurring Expenses**

XenLoop is a SaaS spend and subscription management platform designed to help users organize software subscriptions, monitor recurring expenses, and stay informed about upcoming renewals.

This repository contains the initial frontend implementation developed as part of the MERN Stack Web Development internship at BrainyBeam InfoTech Pvt. Ltd.

## Project Overview

The objective of XenLoop is to provide a centralized platform for subscription visibility, recurring expense monitoring, and renewal management.

The current development milestone focuses on building the web frontend, including the marketing homepage, authentication interfaces, reusable layouts, and responsive design system.

## Implemented Features – Task 1

### Marketing Homepage
- Responsive navigation bar.
- Product introduction and landing page sections.
- Subscription management feature highlights.
- How-it-works section.
- Illustrative dashboard preview.
- Call-to-action sections.

### Authentication Interfaces
- Login page with email and password fields.
- Signup page with user information fields.
- Password visibility controls.
- Basic client-side form validation.
- Navigation between login and signup pages.

### UI and Design
- Responsive layouts.
- Consistent color palette and typography.
- Reusable Navbar and Footer components.
- Tailwind CSS styling.
- Interactive UI elements.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | React framework and routing |
| React | User interface development |
| JavaScript ES6+ | Application logic |
| Tailwind CSS | Styling and responsive design |
| ESLint | Code quality |
| Geist | Typography |

## Project Structure

```text
xenloop/
├── public/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   ├── signup/
│   │   │   └── layout.js
│   │   ├── (marketing)/
│   │   │   ├── page.js
│   │   │   └── layout.js
│   │   ├── globals.css
│   │   └── layout.js
│   ├── components/
│   │   └── layout/
│   │       ├── Navbar.js
│   │       └── Footer.js
│   └── lib/
├── package.json
└── README.md
```

## Getting Started

### Prerequisites
- Node.js
- npm
- Git

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/Vrajsaraiya/xenloop.git
```

**2. Navigate to the project directory**

```bash
cd xenloop
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run start` | Runs the production application |
| `npm run lint` | Runs ESLint checks |

## Application Routes

| Route | Description |
|---|---|
| `/` | Marketing homepage |
| `/login` | Login interface |
| `/signup` | Signup interface |

## Implementation Scope

This milestone covers the initial frontend implementation.

- Authentication interfaces are frontend-only.
- Backend authentication and JWT integration are not implemented.
- MongoDB integration is not implemented.
- Dashboard subscription information is illustrative.
- Push notifications, renewal alerts, and AI-powered features are planned product capabilities and are not implemented in this milestone.

## Project Details

- **Project:** XenLoop
- **Task:** Task 1 – Frontend Development
- **Organization:** BrainyBeam InfoTech Pvt. Ltd.
- **Domain:** MERN Stack Web Development
- **GitHub:** https://github.com/Vrajsaraiya/xenloop

---

**Status:** Task 1 – Initial frontend implementation.