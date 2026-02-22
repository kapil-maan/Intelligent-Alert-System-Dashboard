# Intelligent-Alert-System-Dashboard

A real-time alert management and visualization interface for fleet monitoring operations. Built as a comprehensive frontend solution for monitoring, investigating, and acting on alerts from multiple modules — overspeeding, document expiry, and negative driver feedback.

![Dashboard Preview](./docs/dashboard-preview.png)

## 🏗️ Architecture

### Design Philosophy
- **Atomic Design Pattern**: Components organized as Atoms → Molecules → Organisms → Templates → Pages
- **Container/Presentational Split**: Logic components separated from pure UI components
- **Type-First Development**: All data shapes defined as TypeScript interfaces before implementation

### Tech Stack

|
 Category 
|
 Technology 
|
 Rationale 
|
|
----------
|
-----------
|
-----------
|
|
 Framework 
|
 React 18 + TypeScript 
|
 Industry standard, type safety 
|
|
 Build Tool 
|
 Vite 
|
 10x faster than CRA, instant HMR 
|
|
 Styling 
|
 Tailwind CSS 
|
 Utility-first, consistent design system 
|
|
 State Management 
|
 Zustand 
|
 Lightweight (1kb), no boilerplate 
|
|
 Data Fetching 
|
 TanStack Query 
|
 Caching, refetching, loading states 
|
|
 Charts 
|
 Recharts 
|
 Simple, composable React charts 
|
|
 Forms 
|
 React Hook Form + Zod 
|
 Performant forms with schema validation 
|
|
 API Mocking 
|
 MSW (Mock Service Worker) 
|
 Network-level request interception 
|
|
 Routing 
|
 React Router v6 
|
 Declarative routing 
|
|
 Testing 
|
 Vitest + Testing Library 
|
 Fast unit testing 
|
|
 Icons 
|
 Lucide React 
|
 Tree-shakeable, consistent icons 
|

### Real-Time Data Strategy

**Approach: Polling (10-second intervals)**

|
 Criteria 
|
 Polling 
|
 WebSocket 
|
|
----------
|
---------
|
-----------
|
|
 Implementation 
|
 Simple 
|
 Complex (server needed) 
|
|
 Reliability 
|
 High (HTTP) 
|
 Needs reconnection logic 
|
|
 Scalability 
|
 Moderate 
|
 Better for high-frequency 
|
|
 This project 
|
 ✅ Chosen 
|
 Overkill for 10s updates 
|

**Fallback**: TanStack Query handles connection drops with automatic retries (2 attempts with exponential backoff).

### Large Dataset Performance

- **Server-side pagination**: Only 10-50 rows fetched per request
- **React.memo**: Memoized table rows prevent unnecessary re-renders
- **TanStack Query caching**: Previous data shown while new data loads (placeholderData)
- **Debounced search**: 300ms delay prevents API spam during typing

## 🚀 Quick Start

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/alert-management-dashboard.git
cd alert-management-dashboard

# Install dependencies
npm install

# Start development server
npm run dev
Visit http://localhost:3000

Available Scripts
bash
npm run dev        # Start dev server
npm run build      # Production build
npm run preview    # Preview production build
npm test           # Run tests in watch mode
npm run test:run   # Run tests once
📁 Project Structure
text
src/
├── components/
│   ├── atoms/          # StatusBadge, SeverityBadge, Button, Modal, Toggle, Skeleton
│   ├── molecules/      # StatCard, SeverityBar, SearchBar, FilterBar, Pagination
│   ├── organisms/      # AlertTable, AlertDetail, StateTimeline, Charts, RuleList
│   ├── templates/      # Layout
│   └── pages/          # DashboardPage, AdminPage
├── hooks/              # useAlerts, useRules (TanStack Query wrappers)
├── store/              # Zustand stores (alert filters, UI state)
├── services/           # API service functions
├── mocks/              # MSW handlers and mock data generators
├── types/              # TypeScript type definitions
├── constants/          # App-wide constants and config
└── test/               # Test setup
✨ Features
I. Alert Dashboard
✅ Summary cards with live-updating counts (10s polling)
✅ Severity breakdown bar (Critical/Warning/Info)
✅ Top 5 offenders leaderboard
✅ Full alert table with multi-column sort, filter, search
✅ Server-side pagination
II. Alert Detail & Lifecycle
✅ Drill-down modal with full metadata
✅ Type-specific metadata rendering (speed, documents, feedback)
✅ Vertical timeline with state transitions
✅ Auto vs Manual transition distinction
✅ Manual resolve with confirmation dialog
III. Analytics & Trends
✅ Line chart: daily/weekly alert trends
✅ Donut chart: severity distribution
✅ Bar chart: alerts by source module
✅ Charts update with dashboard filters
IV. Rule Configuration (Admin)
✅ Rule list with active/inactive toggle
✅ Inline edit form with Zod validation
✅ Change preview/diff before saving
✅ Toast notifications on success/failure
✅ Changes reflect immediately (no page reload)
V. Auto-Closed Transparency
✅ Dedicated panel with period filter (24h/7d)
✅ CSV export for compliance reporting
♿ Accessibility (WCAG 2.1)
ARIA labels on all interactive elements
Keyboard navigation support (Tab, Enter, Escape)
Color contrast meeting AA standards
Screen reader-friendly status announcements
Focus management in modals
🧪 Testing
Unit tests for atom components (StatusBadge, Button, SeverityBadge)
Unit tests for molecule components (Pagination)
Run with npm test
📝 Design Decisions
Zustand over Redux: For a medium-sized app, Zustand's simplicity wins. No action creators, no reducers, no provider wrapping.

MSW over JSON files: MSW intercepts at the network level, meaning our fetch calls are REAL. When connecting a real backend, zero code changes are needed in components.

Tailwind over CSS Modules: Utility-first approach ensures consistent spacing, colors, and typography. Custom design tokens defined in tailwind.config.js.

Server-side pagination over virtual scrolling: More realistic for production. Virtual scrolling is complex and handles less well on mobile.

📄 License
MIT
