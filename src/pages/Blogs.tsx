import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import { formatDate, getPosts } from "../lib/content";

export default function Blogs() {
  const posts = getPosts();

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
          <h1 className="text-3xl">Blogs</h1>
          <p className="mt-2 text-sm opacity-70">
            Thoughts, ideas, and musings on development.
          </p>
        </header>

        {posts.length === 0 ? (
          <p className="opacity-70">No posts yet. Check back soon.</p>
        ) : (
          <ul className="flex flex-col gap-8">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link to={`/blog/${post.slug}/`} className="group block">
                  <h2 className="text-xl font-medium group-hover:underline">
                    {post.title}
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed opacity-80">
                    {post.description}
                  </p>
                  <p className="mt-2 font-mono text-xs opacity-60">
                    {[
                      post.date ? formatDate(post.date) : null,
                      `${post.readingTime} min read`,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
      <Footer />
    </section>
  );
}
