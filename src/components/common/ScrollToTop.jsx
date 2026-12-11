import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

/** Reset window scroll cleanly on every route transition without a hash target. */
export default function ScrollToTop() {
  const { pathname, hash, search } = useLocation();

  useLayoutEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [pathname, hash, search]);

  return null;
}
