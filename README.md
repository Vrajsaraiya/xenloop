# XenLoop

**A Modern and Responsive Web Application Interface**

XenLoop is a frontend web application developed using Next.js and Tailwind CSS. This project establishes the initial application structure, reusable layouts, responsive user interfaces, and a consistent design system.

## Project Overview

The current implementation focuses on the frontend foundation and the following development requirements:

- Next.js project initialization and configuration.
- Tailwind CSS design system implementation.
- Marketing homepage development.
- Login interface development.
- Signup interface development.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | React framework and application routing |
| React | Component-based user interface development |
| JavaScript | Application logic |
| Tailwind CSS | Styling and responsive layouts |
| ESLint | Code quality and consistency |
| Geist | Application typography |

## Key Features

### 1. Marketing Homepage
- Structured landing page layout.
- Responsive navigation bar.
- Dedicated content sections.
- Clear navigation and call-to-action elements.

### 2. Authentication Interfaces
- Login interface with email and password fields.
- Signup interface with user information fields.
- Password visibility controls.
- Basic client-side password validation.
- Navigation between login and signup screens.

### 3. Design System
- Consistent color palette and typography.
- Reusable styling patterns.
- Responsive layouts.
- Interactive states and accessibility considerations.

## Project Structure

```text
xenloop/
├── public/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   │   └── page.js
│   │   │   ├── signup/
│   │   │   │   └── page.js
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
├── eslint.config.mjs
├── next.config.mjs
├── jsconfig.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm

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

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Generates an optimized production build |
| `npm run start` | Runs the production application |
| `npm run lint` | Executes ESLint checks |

## Application Routes

| Route | Description |
|---|---|
| `/` | Marketing homepage |
| `/login` | Login interface |
| `/signup` | Signup interface |

## Project Validation

The following validation checks have been completed successfully:

- ESLint checks.
- Next.js production compilation.
- Static page generation.
- Production build verification.

## Implementation Scope

The current project covers the initial frontend development requirements. The login and signup interfaces include client-side interactions and basic validation.

Backend integration, user authentication, and account registration functionality are outside the current implementation scope.

## Project Details

- **Project Name:** XenLoop
- **Assignment:** Task 1
- **Organization:** BrainyBeam InfoTech Pvt. Ltd.
- **Development Area:** Frontend Web Development

---

**Status:** Initial frontend implementation completed.