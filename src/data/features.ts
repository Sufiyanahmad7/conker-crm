import C from '../styles/colors'
import type { Feature, FeatureDropdownItem } from '../types'

// ─── Navbar dropdown (6 items, 2-col grid) ────────────────────────────────────
export const FEATURE_DROPDOWN_ITEMS: FeatureDropdownItem[] = [
  {
    // person with a plus — add/manage leads
    icon: 'M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z',
    label: 'Lead Management',
    desc: 'Add, edit, delete & assign leads',
    col: C.primary,
    bg: C.primaryLight,
  },
  {
    // arrow-right through stages — lifecycle tracking
    icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01',
    label: 'Lead Lifecycle Tracking',
    desc: 'New → Contacted → Converted',
    col: C.pink,
    bg: C.pinkLight,
  },
  {
    // chart bar — dashboard analytics
    icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
    label: 'Dashboard Analytics',
    desc: 'Leads, conversions & stats at a glance',
    col: C.teal,
    bg: C.tealLight,
  },
  {
    // globe / signal — source tracking
    icon: 'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    label: 'Source Tracking',
    desc: 'Facebook, Instagram & Website leads',
    col: C.amber,
    bg: C.amberLight,
  },
  {
    // document chart — reporting & insights
    icon: 'M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
    label: 'Reporting & Insights',
    desc: 'Conversion & source performance reports',
    col: C.sky,
    bg: C.skyLight,
  },
  {
    // users with shield — role-based UI
    icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z',
    label: 'Role-Based UI',
    desc: 'Separate Admin & Sales agent views',
    col: C.primary,
    bg: C.primaryLight,
  },
]

// ─── Full features grid (Features section on homepage) ────────────────────────
export const ALL_FEATURES: Feature[] = [
  // ── Lead Management ──────────────────────────────────────────────────────────
  {
    icon: 'M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z',
    title: 'Lead Management',
    desc: 'Add, edit, and delete leads in seconds. Assign them to sales agents and keep every record clean and up to date.',
    cat: 'Core',
    col: C.primary,
    bg: C.primaryLight,
  },
  {
    // pencil / edit — agent assignment
    icon: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z',
    title: 'Agent Assignment',
    desc: 'Distribute leads across your sales team with a single click. Simulate real-world agent workflows without extra tooling.',
    cat: 'Core',
    col: C.primary,
    bg: C.primaryLight,
  },

  // ── Lead Lifecycle ───────────────────────────────────────────────────────────
  {
    icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01',
    title: 'Lead Lifecycle Tracking',
    desc: 'Move leads through New → Contacted → Interested → Follow-up Scheduled → Converted or Lost with clear status labels.',
    cat: 'Lifecycle',
    col: C.pink,
    bg: C.pinkLight,
  },
  {
    // refresh / arrows — follow-up scheduling
    icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15',
    title: 'Follow-Up Scheduling',
    desc: 'Flag leads for follow-up and surface them at the right time so no opportunity slips through the cracks.',
    cat: 'Lifecycle',
    col: C.pink,
    bg: C.pinkLight,
  },

  // ── Analytics ────────────────────────────────────────────────────────────────
  {
    icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
    title: 'Dashboard Analytics',
    desc: 'See total leads, conversion rate, and a full stats overview the moment you log in — no setup required.',
    cat: 'Analytics',
    col: C.teal,
    bg: C.tealLight,
  },
  {
    // lightning bolt — real-time stats
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
    title: 'Live Lead Statistics',
    desc: 'Track active, converted, and lost leads in real time. Spot trends early and course-correct before it matters.',
    cat: 'Analytics',
    col: C.teal,
    bg: C.tealLight,
  },

  // ── Source Tracking ──────────────────────────────────────────────────────────
  {
    icon: 'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    title: 'Source Tracking',
    desc: 'Know exactly where every lead came from — Facebook, Instagram, or your Website — and filter your pipeline by source.',
    cat: 'Sources',
    col: C.amber,
    bg: C.amberLight,
  },
  {
    // filter — source-based filtering
    icon: 'M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z',
    title: 'Source-Based Filtering',
    desc: 'Instantly filter your lead list by acquisition channel to compare performance across Facebook, Instagram, and Website.',
    cat: 'Sources',
    col: C.amber,
    bg: C.amberLight,
  },

  // ── Reporting ────────────────────────────────────────────────────────────────
  {
    icon: 'M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
    title: 'Conversion Reports',
    desc: 'Understand your win rate at every lifecycle stage and identify where leads are dropping off.',
    cat: 'Reporting',
    col: C.sky,
    bg: C.skyLight,
  },
  {
    // presentation chart — source performance
    icon: 'M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z',
    title: 'Source Performance Analysis',
    desc: 'Compare lead volume and conversion quality across all acquisition channels to double down on what works.',
    cat: 'Reporting',
    col: C.sky,
    bg: C.skyLight,
  },

  // ── Role-Based UI ────────────────────────────────────────────────────────────
  {
    icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z',
    title: 'Admin View',
    desc: 'Admins get full access — manage all leads, reassign agents, view team-wide analytics, and export reports.',
    cat: 'Roles',
    col: C.primary,
    bg: C.primaryLight,
  },
  {
    // single person — sales agent view
    icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z',
    title: 'Sales Agent View',
    desc: 'Sales agents see only their assigned leads — a focused, distraction-free workspace that drives action.',
    cat: 'Roles',
    col: C.primary,
    bg: C.primaryLight,
  },
]
