/**
 * LazyImg — drop-in replacement for <img> with blur-to-sharp fade-in animation.
 *
 * Usage:
 *   <LazyImg src={url} alt="..." className="w-full h-full object-cover" />
 *
 * Automatically applies the `img-load` CSS class and adds `img-loaded`
 * once the image has finished loading. The visual transition is handled
 * entirely in CSS (index.css) — no JS animation frames.
 */
import { useImgLoad } from "../hooks/useImgLoad";

interface LazyImgProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
}

export function LazyImg({ className = "", ...props }: LazyImgProps) {
  const ref = useImgLoad();
  return (
    <img
      ref={ref}
      className={`img-load ${className}`}
      loading="lazy"
      {...props}
    />
  );
}
