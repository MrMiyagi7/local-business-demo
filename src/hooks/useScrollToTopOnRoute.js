import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function useScrollToTopOnRoute() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // If there's a hash (e.g. #contact), let the hash scroll handler do its thing
    if (hash) return;

    // Otherwise, whenever the route changes, go to top
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, [pathname, hash]);
}
