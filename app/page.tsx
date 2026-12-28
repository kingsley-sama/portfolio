import Image from "next/image";
import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import VideoCard from "@/components/VideoCard";
import WorkflowDiagram from "@/components/WorkflowDiagram";
import { experience } from "@/data/experience";

const automationTypes = [
  "Web apps",
  "Websites",
  "HR automation",
  "Payroll",
  "Invoicing",
  "CRM & sales pipelines",
  "Client onboarding",
  "AI agents",
];

export default function Home() {
  return (
    <main id="top">
      <div className="measure">
        <div className="hero">
          <div className="hero-text">
            <p className="eyebrow">
              <span>Automation engineer</span> · <span>AI engineer</span> ·{" "}
              <span>Software engineer</span>
            </p>
            <h1>Kingsley Okpo</h1>
          </div>
          <Image
            className="avatar"
            src="/img/kingsley.jpg"
            alt="Portrait of Kingsley Okpo"
            width={160}
            height={160}
            priority
          />
          <ul className="hero-tags" aria-label="What I automate">
            {automationTypes.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>

        <div className="home-video">
          <VideoCard
            poster="/img/kingsley.jpg"
            title="What I do, in 90 seconds"
            caption="Who I work with and how an automation goes from idea to running."
          />
        </div>

        <div className="bio">
          <p>
            I build and run automation for a living. At{" "}
            <Link href="/projects#shae">Shae AI</Link>, a personalised health and longevity
            app used in 140 countries, I run the automation layer across the company&apos;s
            17 sales and service properties — pipelines, refunds, sales attribution and
            referral attribution, all handled end to end in n8n and GoHighLevel from one
            centralised dashboard. I&apos;m also on the AI development team, where I own the
            health-data, sleep and bedtime routine modules, and I helped build the wearable
            integration and the conversational Shae AI chat that turns a user&apos;s own
            context into guidance.
          </p>

          <p>
            At <Link href="/projects#exposeprofi">ExposeProfi</Link>, a
            property-visualisation studio working across the UK, Germany and the US, I ran
            the automation layer until August 2026: a self-hosted n8n platform, the shared
            Supabase database every internal tool read and wrote, and five production
            servers. I built <a href="https://revision.exposeprofi.de">Markup</a>, the
            client revision platform, along with the proposal generator, the AI project
            intake that files a ClickUp task per order, and the operations dashboard the
            team used every day.
          </p>

          <p>
            Before that, I led a team of four automation specialists at KiZush Constructions
            in Canada, and built order and customer-communication systems for Odomiterentals
            in the US. I also co-founded{" "}
            <a href="https://delphieduhub.com">Delphi Education Hub</a> in Lagos, where I own
            the technology: self-hosted n8n infrastructure on AWS running 20+ production
            automations, provisioned with Terraform and Ansible, and <b>Prepper</b>, our
            online test-taking product — a FastAPI modular monolith with a 10,000+ question
            bank, OAuth identity, and LangChain and Langfuse behind its AI-generated
            explanations.
          </p>

          <p>
            I care about software that keeps working when things go wrong. That means
            idempotent processing, dry-run modes, async callbacks and sweepers that clean up
            stuck jobs, plus documentation good enough that other people can build on what
            I&apos;ve made. Here&apos;s what that looks like in practice:
          </p>
        </div>
      </div>

      <WorkflowDiagram />

      <div className="measure bio">
        <p>
          Across these roles my automations have cut proposal prep by 85%, manual email work
          by about 95%, manual marketing work by 80% and customer-service workload by 70%.
        </p>

        <p>
          I studied Pure Mathematics at the University of Lagos and completed ALX&apos;s
          Software Engineering programme. I&apos;m based in Lagos and work remotely with
          teams in Europe, North America and APAC.
        </p>
      </div>

      <section className="featured">
        <p className="kicker">Featured project · ExposeProfi, 2026</p>
        <h2>
          <Link href="/projects#leadradar">
            Finding Property Projects Before They Go to Market
          </Link>
        </h2>
        <p className="dek">
          Lead Radar reads German planning portals, council papers and official journals,
          works out who is building what and how far along it is, checks whether marketing
          has already started, and hands the sales team 153 ranked leads out of 1,482
          projects across 26 cities.
        </p>
        <Link className="more" href="/projects#leadradar">
          Read about the project →
        </Link>
      </section>

      <section id="experience">
        <h2>Experience</h2>
        <ul className="dated">
          {experience.map((role) => (
            <li key={`${role.title} ${role.org}`}>
              <time>{role.time}</time>
              <div className="what">
                {role.title} <span>{role.org}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <div className="section-head">
          <h2>Projects</h2>
          <Link href="/projects">All projects</Link>
        </div>
        <div className="pair">
          <article>
            <h3>
              <a href="https://revision.exposeprofi.de">Markup</a>
            </h3>
            <p>
              A client revision platform where clients pin comments and draw directly on
              renders through share links, with no account needed. Its REST API lets n8n run
              the whole review cycle.
            </p>
          </article>
          <article>
            <h3>
              <Link href="/projects#email">Email Automation Pipelines</Link>
            </h3>
            <p>
              5+ n8n pipelines running for clients in 4 countries, with dual-inbox management
              and deliverability handling. They removed about 95% of the manual email work,
              saving 100+ hours a week.
            </p>
          </article>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
