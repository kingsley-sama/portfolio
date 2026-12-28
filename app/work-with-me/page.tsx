import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import VideoCard from "@/components/VideoCard";

export const metadata: Metadata = {
  title: "Work with me · Kingsley Okpo",
  description:
    "Kingsley Okpo helps businesses automate manual work and connect their tools with AI: invoicing, HR and payroll, client communication and more.",
};

const services = [
  {
    title: "Finance and invoicing",
    body: "Invoices raised, sent, chased and reconciled without anyone copying numbers between systems.",
  },
  {
    title: "HR and payroll",
    body: "Onboarding, timesheets and payroll prep pulled together from the tools your team already uses.",
  },
  {
    title: "Client communication",
    body: "Feedback, updates and requests routed, translated and answered, so nothing waits in an inbox.",
  },
  {
    title: "Connecting your tools",
    body: "CRM, project management, spreadsheets and email talking to each other, with AI where it actually helps.",
  },
];

const steps = [
  {
    title: "Audit",
    body: "A short call to find the work that eats your team's time and what it costs you.",
  },
  {
    title: "Build",
    body: "I design and build the automation, test it on your real data, and hand over clear documentation.",
  },
  {
    title: "Run",
    body: "I monitor it, fix what breaks and extend it as your business changes, so it keeps working.",
  },
];

export default function WorkWithMePage() {
  return (
    <main id="top" className="measure">
      <p className="eyebrow">Automation · AI · Consulting</p>
      <h1 className="page-title">Work with me</h1>
      <p className="page-lede">
        I help businesses automate the manual work that keeps eating their team&apos;s time,
        and connect all their tools using AI.
      </p>

      <VideoCard
        poster="/img/kingsley.jpg"
        title="What I do, in 90 seconds"
        caption="Who I work with and how an automation goes from idea to running."
      />

      <section className="wwm-section">
        <h2>What I automate</h2>
        <ul className="wwm-list">
          {services.map((s) => (
            <li key={s.title}>
              <b>{s.title}</b>
              {s.body}
            </li>
          ))}
        </ul>
      </section>

      <section className="wwm-section bio">
        <h2>In practice</h2>
        <p>
          One team I work with handles up to 500 projects a week between clients in Germany and
          production studios in China. Project managers used to copy every piece of client
          feedback by hand, remove the client&apos;s name, translate it into English and send it
          on. In my first month I built an internal tool that does all of that automatically,
          and took it off their plate completely.
        </p>
      </section>

      <section className="wwm-section">
        <h2>How it works</h2>
        <ol className="wwm-list wwm-steps">
          {steps.map((s) => (
            <li key={s.title}>
              <div>
                <b>{s.title}</b>
                {s.body}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="wwm-cta">
        <h2>Got work that should run itself?</h2>
        <p>Tell me what&apos;s taking up your team&apos;s time and I&apos;ll tell you what can be automated.</p>
        <a className="button" href="mailto:kngsley2018@gmail.com?subject=Automation%20enquiry">
          Get in touch
        </a>
      </section>

      <SiteFooter />
    </main>
  );
}
