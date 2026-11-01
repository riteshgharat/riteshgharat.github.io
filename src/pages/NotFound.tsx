import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="flex min-h-lvh w-full flex-col items-center justify-center p-10 text-center">
      <p className="font-mono text-xs uppercase tracking-widest opacity-50">
        404
      </p>
      <h1 className="mt-3 text-3xl">Page not found</h1>
      <p className="mt-3 max-w-md text-sm opacity-70">
        That page does not exist — or it moved. Everything worth reading starts
        from the portfolio.
      </p>
      <div className="mt-8 flex gap-6 text-sm">
        <Link to="/" className="underline underline-offset-4 hover:opacity-70">
          Portfolio
        </Link>
        <Link to="/projects/" className="underline underline-offset-4 hover:opacity-70">
          Projects
        </Link>
        <Link to="/blogs/" className="underline underline-offset-4 hover:opacity-70">
          Blogs
        </Link>
      </div>
    </section>
  );
}
