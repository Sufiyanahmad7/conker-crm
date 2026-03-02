<<<<<<< HEAD
# Conker CRM

Modern CRM landing page built with **React + Vite + TypeScript**.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
conker-crm/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── AuthBrand.tsx    # Logo for auth pages
│   │   ├── AuthCard.tsx     # Auth page wrapper card
│   │   ├── BlobBackground.tsx  # Animated hero background
│   │   ├── BrandName.tsx    # Main navbar logo
│   │   ├── FeaturesDropdown.tsx  # Navbar features mega-menu
│   │   ├── FormField.tsx    # Reusable input field
│   │   ├── MobileDrawer.tsx # Mobile nav drawer
│   │   ├── Navbar.tsx       # Top navigation
│   │   └── PrimaryButton.tsx  # Gradient CTA button
│   ├── data/                # Static data / content
│   │   ├── features.ts      # Feature list & dropdown items
│   │   └── pricing.ts       # Pricing plans
│   ├── hooks/               # Custom React hooks
│   │   ├── useActiveSection.ts  # Tracks scroll position vs sections
│   │   ├── useScrolled.ts       # Detects if container is scrolled
│   │   └── useTyping.ts         # Typewriter animation
│   ├── pages/               # Page-level components
│   │   ├── ContactPage.tsx  # Full contact form page
│   │   ├── ContactSection.tsx  # Landing page contact CTA
│   │   ├── FeaturesSection.tsx # Features grid
│   │   ├── HeroSection.tsx  # Hero with animated blobs
│   │   ├── HomePage.tsx     # Landing page composition
│   │   ├── LoginPage.tsx    # Login form
│   │   ├── PricingSection.tsx  # Pricing cards
│   │   └── SignupPage.tsx   # Signup form
│   ├── styles/
│   │   └── colors.ts        # Design token palette
│   ├── types/
│   │   └── index.ts         # Shared TypeScript types
│   ├── App.tsx              # Root app + client-side routing
│   ├── index.css            # Global styles & keyframes
│   └── main.tsx             # Entry point
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## 🎨 Design System

Colors are defined in `src/styles/colors.ts`:

| Token          | Value       | Usage                  |
|----------------|-------------|------------------------|
| `primary`      | `#6c3ef6`   | Main violet-indigo     |
| `pink`         | `#f0429a`   | Accents & gradients    |
| `teal`         | `#0ea5a0`   | Analytics category     |
| `amber`        | `#f59e0b`   | Communication category |
| `textPrimary`  | `#1a1040`   | Headings               |
| `textSub`      | `#6b6589`   | Body text              |

## 📄 Pages

| Route (internal) | Component       | Description            |
|------------------|-----------------|------------------------|
| `home`           | `HomePage`      | Full landing page      |
| `login`          | `LoginPage`     | Sign-in form           |
| `signup`         | `SignupPage`    | Registration form      |
| `contact-page`   | `ContactPage`   | Full contact form      |

Navigation is handled client-side via a `navigate(page, sectionId?)` function passed as props — no router dependency needed.
=======
# conker-crm
Conker CRM is a web-based Customer Relationship Management (CRM) system designed to capture, manage, and analyze leads generated from social media platforms.
>>>>>>> d785874ebbe1fa5f4659d5c71cef9c0ee61c2ab2
