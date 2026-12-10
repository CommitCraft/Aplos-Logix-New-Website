import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Scroll to the top whenever the active route changes without a hash target. */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [pathname, hash]);

  return null;
}
