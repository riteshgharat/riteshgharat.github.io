import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { applySeo, buildSeo } from "../lib/seo";

/**
 * Keeps `<head>` in sync during client-side navigation.
 * On first load the prerendered tags are already present; this replaces them.
 */
export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    applySeo(buildSeo(pathname));
  }, [pathname]);

  return null;
}
