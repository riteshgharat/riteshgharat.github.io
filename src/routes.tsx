import { Route, Routes } from "react-router-dom";
import App from "./App";
import Blog from "./pages/Blog";
import Blogs from "./pages/Blogs";
import NotFound from "./pages/NotFound";
import Project from "./pages/Project";
import Projects from "./pages/Projects";

/** Routes shared by the browser app and the prerender (SSR) build. */
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/blogs" element={<Blogs />} />
      <Route path="/blog/:slug" element={<Blog />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/projects/:slug" element={<Project />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
