/**
 * LazyImg -- drop-in replacement for img with blur-to-sharp fade-in animation.
 *
 * Usage:
 *   LazyImg src alt className
 *   LazyImg src alt eager -- no blur, eager load for trust images
 *
 * Automatically applies the img-load CSS class and adds img-loaded
 * once the image has finished loading. The visual transition is handled
 * entirely in CSS (index.css) -- no JS animation frames.
 */
import { useImgLoad } from "../hooks/useImgLoad";

interface LazyImgProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  /** Set to true to load eagerly (no lazy loading, no blur animation) -- use for above-the-fold trust images */
  eager?: boolean;
}

export function LazyImg({ className = "", eager = false, ...props }: LazyImgProps) {
  const ref = useImgLoad();
  if (eager) {
    return (
      <img
        className={className}
        loading="eager"
        fetchPriority="high"
        {...props}
      />
    );
  }
  return (
    <img
      ref={ref}
      className={`img-load ${className}`}
      loading="lazy"
      {...props}
    />
  );
}
