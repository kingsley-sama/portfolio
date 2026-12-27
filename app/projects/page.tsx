import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import { groups } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects · Kingsley Okpo",
  description:
    "Projects Kingsley Okpo has built at Shae AI, ExposeProfi, Delphi Education Hub, KiZush Constructions, Odomiterentals and ALX Africa.",
};

export default function ProjectsPage() {
  return (
    <main id="top" className="measure">
      <h1 className="page-title">Projects</h1>
      <p className="page-lede">
        Everything I&apos;ve built, grouped by where I built it, newest first.
      </p>

      {groups.map((group) => (
        <div className="group" id={group.id} key={group.org}>
          <div className="group-head">
            <h2>{group.org}</h2>
            <span>{group.meta}</span>
          </div>
          <ul className="plist">
            {group.projects.map((project) => (
              <li id={project.id} key={project.name}>
                <h3>
                  {project.href ? (
                    <a href={project.href}>{project.name}</a>
                  ) : (
                    project.name
                  )}
                  {project.note && (
                    <>
                      {" "}
                      <span className="note">{project.note}</span>
                    </>
                  )}
                </h3>
                {project.body.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </li>
            ))}
          </ul>
        </div>
      ))}

      <SiteFooter />
    </main>
  );
}
