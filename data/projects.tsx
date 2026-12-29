import type { ReactNode } from "react";

export type Project = {
  /** Anchor target, so links such as /projects#leadradar keep working. */
  id?: string;
  name: string;
  href?: string;
  note?: string;
  body: ReactNode[];
};

export type ProjectGroup = {
  id?: string;
  org: string;
  meta: string;
  projects: Project[];
};

export const groups: ProjectGroup[] = [
  {
    id: "shae",
    org: "Shae AI / ph360",
    meta: "AI & Process Automation Engineer · 2026 → now",
    projects: [
      {
        name: "Live Platform Support & Revenue Operations",
        note: "owner",
        body: [
          <>
            The automation layer across Shae&apos;s family of health brands — 17 live
            customer-facing websites and sales funnels including shae.ai, ph360.me,
            healthtype.org and magic.university — operated from one centralised GoHighLevel
            dashboard. Sales
            attribution, referral attribution, end-to-end refunds, the storefront, embedded
            checkout and inventory sync run in n8n and GoHighLevel with no manual
            intervention.
          </>,
          <>
            I&apos;m the first line of support for it. I monitor all 17 sites, trace each failure
            to its root cause — a GoHighLevel setting, a connected tool or a genuine product
            bug — then fix and rebuild the workflow so the same issue stops coming back.
          </>,
        ],
      },
      {
        id: "ssot",
        name: "SSOT ↔ Database Audit",
        note: "solo",
        body: [
          <>
            A read-only audit pipeline driven by Claude Code that reconciled{" "}
            <b>43,500+ source rows</b> across 6 health modules against a 439-table PostgreSQL
            database. Every finding comes with SHA-256 provenance and CSV, JSON and SQL
            evidence. It showed that only 34% of the content had loaded correctly, even though
            every load had reported success, and engineering used it to prioritise fixes.
          </>,
        ],
      },
      {
        name: "Health Data Module",
        note: "owner",
        body: [
          <>
            Brings each user&apos;s health information into the profile the AI uses for
            context. It covers the health-data upload flow and the medications &amp;
            supplements feature on the Core Shae Brain backend: data model, API endpoints,
            validation and record-accuracy rules.
          </>,
        ],
      },
      {
        name: "Sleep & Bedtime Routine",
        note: "owner",
        body: [
          <>
            The sleep and bedtime routine modules, including the bedtime audio content
            pipeline, so that sleep and recovery guidance fits each user&apos;s rhythm.
          </>,
        ],
      },
      {
        name: "Wearables & Shae AI Chat",
        note: "team",
        body: [
          <>
            Helped build the device-agnostic wearable module that brings device data into
            each user&apos;s profile, and the conversational chat that turns that context into
            guidance.
          </>,
        ],
      },
      {
        name: "Journal Migration & Lifestyle Profile",
        body: [
          <>
            Migrated users&apos; food and fitness journals from the legacy backend without
            losing their history, and built the lifestyle nickname and profile feature. I also
            write two-page API handovers so the external front-end agency can integrate each
            module without back-and-forth.
          </>,
        ],
      },
    ],
  },
  {
    id: "exposeprofi",
    org: "ExposeProfi",
    meta: "AI Automation Engineer · 2024 → 2026",
    projects: [
      {
        name: "Stakeholder Support Loop",
        note: "owner",
        body: [
          <>
            I was the single technical point of contact for every internal tool across
            operations, sales and project management in three countries. Every week I walked
            the project managers through the tools, answered questions and took their
            feedback. Change requests came back to me with a one-day turnaround, and anything
            I could answer straight away got a reply in under 15 minutes.
          </>,
          <>
            I wrote the documentation the team worked from, including Claude artifacts and
            walkthroughs written for non-technical readers. I also onboarded staff and
            external service providers onto every workflow and trained them, so adoption held
            after launch.
          </>,
        ],
      },
      {
        id: "intake",
        name: "AI Project Intake",
        note: "automation team",
        body: [
          <>
            An n8n workflow that pulls client email threads through Microsoft Graph,
            translates German correspondence with OpenAI, writes a structured brief and
            creates a ClickUp task per order. When retries started producing duplicate
            orders, I fixed it with idempotent order claiming, an explicit async callback
            contract and stale-job sweepers, so failures became visible instead of silent. I
            also designed the dry-run branch.
          </>,
        ],
      },
      {
        name: "Operations Dashboard",
        note: "lead dev",
        body: [
          <>
            The central dashboard for orders, projects, PDF invoices, AI briefs, team
            management and activity logs. It&apos;s connected to the intake automation with a
            queue view, dry-run order previews and on-demand AI-brief jobs.
          </>,
        ],
      },
      {
        name: "Shared Supabase Database",
        note: "owner",
        body: [
          <>
            The single PostgreSQL database behind every internal tool and n8n workflow. I
            wrote the migrations, views and triggers that keep the tools in sync, and handle
            production repairs with check-first scripts that are safe to re-run.
          </>,
        ],
      },
      {
        id: "email",
        name: "Email Automation Pipelines",
        body: [
          <>
            5+ n8n pipelines for clients in 4 countries, with dual-inbox management and better
            deliverability. They removed about <b>95% of manual email work</b>, saving 100+
            hours a week.
          </>,
        ],
      },
      {
        id: "leadradar",
        name: "Lead Radar",
        href: "https://github.com/kingsley-sama/lead-rader",
        note: "solo",
        body: [
          <>
            Finds new-build property projects in Germany <b>before they go to market</b> and
            turns them into ranked sales leads. An eight-step pipeline crawls municipal
            planning pages, official journals and council OParl APIs, pulls every project out
            of the documents with OpenAI structured output, researches who is building it,
            checks whether marketing has already started, and enriches company contacts from
            Impressum pages. <b>26 cities, 1,482 projects, 153 clean leads</b> — 120 of them
            with a company email or phone.
          </>,
          <>
            The triage rules live in JSON and run without AI, deliberately kept separate from
            the model steps, and the sales team&apos;s spreadsheet review feeds straight back
            in so their verdicts override the classifier. Every step caches, so a re-run costs
            almost nothing, and every paid step has a dry-run. It respects robots.txt, skips
            sites that block crawlers rather than working around them, and never scrapes the
            property portals. Python 3 standard library only, with Supabase behind it.
          </>,
        ],
      },
      {
        name: "Markup",
        href: "https://revision.exposeprofi.de",
        note: "solo",
        body: [
          <>
            A client revision platform where clients pin comments and draw directly on renders
            through share links scoped to view, comment or draw, with no account needed. It
            has a versioned REST API built for n8n, SharePoint-triggered delivery, Teams
            notifications and a Playwright E2E suite.
          </>,
        ],
      },
      {
        id: "proposal",
        name: "Proposal Generator",
        note: "solo",
        body: [
          <>
            Turns a guided form into a branded German proposal as a Word document, covering 21
            service types with tiered pricing, VAT, discounts and auto-numbered offers.{" "}
            <b>Cut proposal prep time by 85%.</b>
          </>,
        ],
      },
      {
        name: "PM Handover Workflow",
        body: [
          <>
            Reads a departing PM&apos;s mailbox over OAuth and posts an AI summary of
            undocumented client decisions, plus a Markdown export of the thread.
          </>,
        ],
      },
    ],
  },
  {
    org: "Delphi Education Hub",
    meta: "Co-Founder, Technical Lead & Client Experience · 2025 → now",
    projects: [
      {
        name: "Client Experience",
        body: [
          <>
            Alongside the technical work, I join calls with prospective clients to understand
            what they need, answer their questions and help close them, then stay with them
            through onboarding.
          </>,
        ],
      },
      {
        name: "delphieduhub.com",
        href: "https://delphieduhub.com",
        note: "solo",
        body: [
          <>
            The company website, with programme and tutor pages, pricing, online student
            registration and a readiness test that turns visitors into bootcamp applicants.
            Built with Next.js 16, React 19, Tailwind CSS 4, Framer Motion and Supabase.
          </>,
        ],
      },
      {
        name: "Lead Capture, CRM & Admin",
        body: [
          <>
            Prospective-lead automation across n8n, Airtable and the WhatsApp Business API
            feeding the marketing site, plus the internal admin dashboard and a lightweight
            CRM.
          </>,
        ],
      },
      {
        name: "Automation Infrastructure as Code",
        note: "owner",
        body: [
          <>
            Self-hosted n8n on Docker in AWS at <code>n8n.delphieduhub.com</code>, running{" "}
            <b>20+ production automations</b> across lead handling, content operations,
            student communication and internal reporting. Provisioning and teardown are
            automated with Terraform, configuration with Ansible, so environments stand up or
            come down on demand.
          </>,
        ],
      },
      {
        name: "Prepper",
        note: "architect & lead dev",
        body: [
          <>
            Our online test-taking product. The backend is a modular monolith in FastAPI with
            clear domain boundaries between testing, content, identity and analytics, over a
            10,000+ question bank. Identity covers email and password plus Google, Apple and
            Facebook OAuth. AI-generated solutions and explanations run on LangChain tool
            calls, with Langfuse for tracing and evaluation of the output.
          </>,
        ],
      },
      {
        name: "Bootcamp Launch & Operations",
        body: [
          <>
            Launched and run in-person exam-prep bootcamps with my co-founders and tutors,
            covering content structure, tutor coordination and student onboarding.
          </>,
        ],
      },
    ],
  },
  {
    org: "KiZush Constructions",
    meta: "Senior Software Engineer · 2025",
    projects: [
      {
        name: "Company Web Platform",
        note: "lead",
        body: [
          <>
            Led the design, development and deployment of the company&apos;s web platform
            (kizushconstruction.ca), including DevOps on AWS, working directly with the client
            through scoping, build and revisions.
          </>,
        ],
      },
      {
        name: "HR & Marketing Automation",
        note: "led a team of 4",
        body: [
          <>
            25+ workflows across email marketing, CRM and notifications, using n8n as the main
            platform and Zapier for quick connectors. <b>Cut manual marketing work by 80%.</b>
          </>,
        ],
      },
      {
        name: "Newsletter Signup Automation",
        body: [
          <>
            Slack alerts, real-time Google Sheets dashboards, Google Forms lead capture and
            Apps Script sync jobs.
          </>,
        ],
      },
    ],
  },
  {
    org: "Odomiterentals",
    meta: "Full-stack Developer · 2022 → 2025",
    projects: [
      {
        name: "Order Lifecycle Automation",
        body: [
          <>
            Webhook-triggered n8n and Make flows that branch by order stage, from confirmation
            to thank-you email, plus automated Google Sheets reports on completion rates and
            customer satisfaction.
          </>,
        ],
      },
      {
        name: "Stage-based Email Sequences",
        note: "supervised 3",
        body: [
          <>
            15+ email sequences matched to each stage of an order.{" "}
            <b>Cut customer-service workload by 70%.</b>
          </>,
        ],
      },
    ],
  },  {
    org: "ALX Africa",
    meta: "Software Engineer · 2021 → 2024",
    projects: [
      {
        name: "E-learning Platform Backend",
        body: [
          <>
            A Flask backend for an e-learning platform, covering authentication, relational
            data modelling and database management in MySQL, deployed behind Nginx on Linux.
          </>,
        ],
      },
    ],
  },
  {
    id: "freelance",
    org: "Freelance client work",
    meta: "Websites, won and delivered end to end",
    projects: [
      {
        name: "Client Websites",
        note: "solo",
        body: [
          <>
            I win these clients myself through outreach, run the requirements conversation,
            build the site and handle revisions directly with the client. Recent work includes
            the KiZush Constructions web platform (deployed on AWS), the Delphi Education Hub
            site (Next.js, React, Tailwind CSS and Supabase) and paulalmajo.com, delivered end
            to end.
          </>,
        ],
      },
    ],
  },
];
