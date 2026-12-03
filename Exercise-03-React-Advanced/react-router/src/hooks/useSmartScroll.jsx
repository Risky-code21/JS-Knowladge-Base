import { useEffect } from "react";
import { useLocation } from "react-router";

export function useSmartScroll(behavior = "smooth") {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: behavior });
      }
    } else {
      window.scrollTo({
        top: 0,
        behavior: behavior,
      });
    }
  }, [pathname, hash, behavior]);
}
