import { Link, useParams } from "react-router-dom";
import Footer from "../components/Footer";
import Markdown from "../components/Markdown";
import TagList from "../components/TagList";
import { formatDate, getPost, getPosts } from "../lib/content";
import NotFound from "./NotFound";

export default function Blog() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPost(slug) : undefined;

  if (!post) return <NotFound />;

  const more = getPosts()
    .filter((item) => item.slug !== post.slug)
    .slice(0, 2);

  return (
    <section className="flex min-h-lvh w-full flex-col items-center p-6 sm:p-10">
      <div className="w-full max-w-3xl grow pb-28">
        <Link
          to="/blogs/"
          className="mb-8 inline-block text-sm italic opacity-70 hover:underline"
        >
          &larr; All blogs
        </Link>

        <article>
          <header className="mb-8">
            <h1 className="text-3xl leading-tight">{post.title}</h1>
            <p className="mt-3 font-mono text-xs opacity-60">
              {[
                post.date ? formatDate(post.date) : null,
                `${post.readingTime} min read`,
              ]
                .filter(Boolean)
                .join(" · ")}
            </p>
            <TagList tags={post.tags} className="mt-4" />
          </header>

          <div className="prose prose-neutral dark:prose-invert max-w-none prose-headings:font-normal prose-headings:tracking-tight prose-a:text-inherit prose-a:underline hover:prose-a:opacity-70 prose-pre:rounded-lg prose-img:rounded-lg">
            <Markdown content={post.content} />
          </div>
        </article>

        {more.length > 0 && (
          <aside className="mt-16 border-t border-hairline pt-8">
            <h2 className="mb-4 font-mono text-xs uppercase tracking-wider opacity-60">
              Read next
            </h2>
            <ul className="flex flex-col gap-3">
              {more.map((item) => (
                <li key={item.slug}>
                  <Link
                    to={`/blog/${item.slug}/`}
                    className="group inline-flex items-baseline gap-2"
                  >
                    <span className="group-hover:underline">{item.title}</span>
                    <span className="font-mono text-xs opacity-50">
                      {item.date ? formatDate(item.date) : ""}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>
      <Footer />
    </section>
  );
}
