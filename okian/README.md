# Next.js User Admin Dashboard

A responsive **User Admin Dashboard** built with **Next.js** and **React**, designed to manage and display user data efficiently.

---

## Technologies & Libraries

This project is built using the following technologies:

- **Next.js 16.1.0**: For SSR, SSG, and routing.
- **React 19.2.3**: For building interactive UI components and state management.
- **Next-Intl**: For multi-language support and runtime language switching.
- **ShadCN UI**: For clean and modern UI components.
- **@developer-hub/liquid-glass**: For stylish glass-like cards (`GlassCard`).
- **Recharts**: For displaying charts like line charts and pie charts.
- **React Hook Form**: For building advanced forms with validation.
- **Radix UI**: Includes `Avatar`, `Dialog`, `Select`, and `Slot` for accessible components.
- **clsx & tailwind-merge**: For dynamic Tailwind class management.
- **Lucide & Lucide React**: For professional icons.
- **Motion**: For smooth animations and transitions.
- **Vaul**: For simple state management and data handling.
- **Dynamic Imports**: To improve performance by loading components only when needed.

---

## Features

- **Multi-language support**: Users can switch languages dynamically using `Next-Intl`.
- **Responsive Design**: Works well on both desktop and mobile devices.
- **User Management**:
  - List users fetched from API
  - User details page
  - Optional form to create or edit users with validation
- **Dashboard Overview**: Displays basic statistics with charts (total users, companies, etc.).
- **SEO & Performance**:
  - Custom `sitemap.xml`, `robots.txt`, and meta tags implemented.
  - Dynamic imports used to reduce initial load time and improve performance.

---

## Installation

Install dependencies using `pnpm`:

```bash
pnpm add @developer-hub/liquid-glass @radix-ui/react-avatar @radix-ui/react-dialog @radix-ui/react-select @radix-ui/react-slot class-variance-authority clsx lucide lucide-react motion next@16.1.0 next-intl react@19.2.3 react-dom@19.2.3 react-hook-form recharts tailwind-merge vaul
