"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

export default function Sidebar() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const onProjects = pathname.startsWith("/projects");
  const onWork = pathname.startsWith("/work-with-me");

  return (
    <aside className="side">
      <div className="brand">
        <Link className="logo" href="/" aria-label="Home">
          KO
        </Link>
        <Link className="handle" href="/">
          kingsley.okpo
        </Link>
      </div>
      <ul className="nav">
        <li>
          <Link
            href="/"
            className={onHome ? "active" : undefined}
            aria-current={onHome ? "page" : undefined}
          >
            Home
          </Link>
        </li>
        <li>
          <Link href={onHome ? "#experience" : "/#experience"}>Experience</Link>
        </li>
        <li>
          <Link
            href="/projects"
            className={onProjects ? "active" : undefined}
            aria-current={onProjects ? "page" : undefined}
          >
            Projects
          </Link>
        </li>
        <li>
          <Link
            href="/work-with-me"
            className={onWork ? "active" : undefined}
            aria-current={onWork ? "page" : undefined}
          >
            Work with me
          </Link>
        </li>
      </ul>
      <ThemeToggle />
    </aside>
  );
}
