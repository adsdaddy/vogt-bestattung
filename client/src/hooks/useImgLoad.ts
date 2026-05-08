/**
 * useImgLoad — attaches blur-to-sharp fade-in animation to <img> elements.
 *
 * Usage:
 *   const imgRef = useImgLoad();
 *   <img ref={imgRef} className="img-load" src={...} />
 *
 * The hook adds the CSS class "img-loaded" once the image fires its
 * `load` event (or immediately if the image is already cached).
 * The visual transition is handled entirely in CSS (index.css).
 */
import { useCallback, useRef } from "react";

export function useImgLoad() {
  const ref = useRef<HTMLImageElement | null>(null);

  const setRef = useCallback((node: HTMLImageElement | null) => {
    if (!node) return;
    ref.current = node;

    const markLoaded = () => node.classList.add("img-loaded");

    if (node.complete && node.naturalWidth > 0) {
      // Already cached — apply immediately (next tick to allow CSS to apply first)
      requestAnimationFrame(markLoaded);
    } else {
      node.addEventListener("load", markLoaded, { once: true });
      node.addEventListener("error", markLoaded, { once: true }); // show broken img rather than hiding it
    }
  }, []);

  return setRef;
}
