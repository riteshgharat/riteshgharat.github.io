import { Link, useParams } from "react-router-dom";
import Footer from "../components/Footer";
import Markdown from "../components/Markdown";
import TagList from "../components/TagList";
import { getProject } from "../lib/content";
import NotFound from "./NotFound";

export default function Project() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProject(slug) : undefined;

  if (!project) return <NotFound />;

  return (
    <section className="flex min-h-lvh w-full flex-col items-center p-6 sm:p-10">
      <div className="w-full max-w-3xl grow pb-28">
        <Link
          to="/projects/"
          className="mb-8 inline-block text-sm italic opacity-70 hover:underline"
        >
          &larr; All projects
        </Link>

        <article>
          <header className="mb-8">
            <h1 className="text-3xl leading-tight">{project.title}</h1>
            <p className="mt-3 text-sm leading-relaxed opacity-80">
              {project.description}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs opacity-60">
              {project.year && <span>{project.year}</span>}
              {project.status && <span>{project.status}</span>}
            </div>

            <TagList tags={project.tags} className="mt-4" />

            {(project.demo || project.repo) && (
              <div className="mt-5 flex gap-5 text-sm">
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:opacity-70"
                  >
                    Live demo ↗
                  </a>
                )}
                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:opacity-70"
                  >
                    Source ↗
                  </a>
                )}
              </div>
            )}
          </header>

          <div className="prose prose-neutral dark:prose-invert max-w-none prose-headings:font-normal prose-headings:tracking-tight prose-a:text-inherit prose-a:underline hover:prose-a:opacity-70 prose-pre:rounded-lg prose-img:rounded-lg">
            <Markdown content={project.content} />
          </div>
        </article>
      </div>
      <Footer />
    </section>
  );
}
