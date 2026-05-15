/**
 * PageHero – Reusable hero banner used on all content pages.
 * Matches the Bestattungsarten/Leistungen hero layout exactly:
 * - minHeight: clamp(30vh, 40vh, 47vh)
 * - Full-width background image with dark gradient overlay
 * - Centered content: overline label, h1 title, italic gold subtitle
 */

import { C } from "./Layout";

interface PageHeroProps {
  /** Background image URL */
  image: string;
  /** Small overline label (e.g. "Unsere Leistungen") */
  label?: string;
  /** Main heading */
  title: string;
  /** Italic gold subtitle */
  subtitle?: string;
  /** Background position, defaults to "center" */
  backgroundPosition?: string;
}

export default function PageHero({ image, label, title, subtitle, backgroundPosition = "center" }: PageHeroProps) {
  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        minHeight: "clamp(30vh, 40vh, 47vh)",
        backgroundImage: `url(${image})`,
        backgroundSize: "cover",
        backgroundPosition,
      }}
    >
      {/* Dark gradient overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(135deg, rgba(13,27,42,0.88) 0%, rgba(13,27,42,0.60) 100%)",
        }}
      />
      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "56rem",
          margin: "0 auto",
          padding: "clamp(3rem, 6rem, 6rem) 1.5rem clamp(2rem, 5rem, 5rem)",
          textAlign: "center",
        }}
      >
        {label && (
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 500,
              fontSize: "clamp(0.6rem, 0.6875rem, 0.75rem)",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "rgba(221,170,42,0.8)",
              marginBottom: "1rem",
            }}
          >
            {label}
          </p>
        )}
        <h1
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 400,
            fontSize: "clamp(2.5rem, 5vw, 3.5rem)",
            color: C.white,
            lineHeight: 1.1,
            marginBottom: subtitle ? "1.25rem" : 0,
          }}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 300,
              fontSize: "clamp(1rem, 2.5vw, 1.5rem)",
              color: C.gold,
              fontStyle: "italic",
              lineHeight: 1.4,
            }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
