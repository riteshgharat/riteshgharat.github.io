import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import TagList from "../components/TagList";
import { getProjects } from "../lib/content";
import type { Project } from "../lib/content";

function ProjectCard({ project }: { project: Project }) {
  return (
    <li className="flex flex-col">
      <div className="group">
          <div className="flex items-baseline justify-between gap-4">
            <Link
              to={`/projects/${project.slug}/`}
              className="text-lg font-medium group-hover:underline"
            >
              {project.title}
            </Link>
            <span className="shrink-0 font-mono text-xs opacity-50">
              {project.year}
            </span>
          </div>
          <p className="mt-1 text-sm leading-relaxed opacity-80">
            {project.description}
          </p>
          <TagList tags={project.tags} className="mt-3" />
          {(project.demo || project.repo) && (
            <div className="mt-3 flex gap-4 font-mono text-xs">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current"
                >
                  live ↗
                </a>
              )}
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current"
                >
                  source ↗
                </a>
              )}
            </div>
          )}
      </div>
    </li>
  );
}

export default function Projects() {
  const projects = getProjects();

  return (
    <section className="flex min-h-lvh w-full flex-col items-center p-6 sm:p-10">
      <div className="w-full max-w-3xl grow pb-28">
        <Link
          to="/"
          className="mb-8 inline-block text-sm italic opacity-70 hover:underline"
        >
          &larr; Back to Portfolio
        </Link>

        <header className="mb-10">
          <h1 className="text-3xl">Projects</h1>
          <p className="mt-2 text-sm opacity-70">
            Things I have designed, shipped and learned from.
          </p>
        </header>

        {projects.length === 0 ? (
          <p className="opacity-70">Nothing here yet. Check back soon.</p>
        ) : (
          <ul className="flex flex-col gap-10">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </ul>
        )}
      </div>
      <Footer />
    </section>
  );
}
