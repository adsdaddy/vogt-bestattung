/**
 * TestimonialSlider — Bestattungsvorsorge trust section
 * Auto-advances every 6 s; manual prev/next; keyboard accessible.
 * Design: Navy background, gold accents, Cormorant Garamond quotes.
 */
import { useState, useEffect, useCallback, useRef } from "react";

const C = {
  navy:      "#0D1B2A",
  navyLight: "#162435",
  gold:      "#DDAA2A",
  cream:     "#F0EBE3",
  stone:     "#8A8580",
  white:     "#FFFFFF",
};

interface Testimonial {
  quote: string;
  name: string;
  relation: string;
  stars: number;
}

const testimonials: Testimonial[] = [
  {
    quote:
      "Wir haben die Vorsorge für meinen Mann gemeinsam mit Frau Vogt geplant. Es war ein ruhiges, würdevolles Gespräch — keine Verkaufsgespräche, nur echte Fürsorge. Jetzt weiß ich, dass alles geregelt ist.",
    name: "Hildegard M.",
    relation: "Kundin aus Kirchheim unter Teck",
    stars: 5,
  },
  {
    quote:
      "Ich hatte lange Hemmungen, mich mit dem Thema zu befassen. Leonie Vogt hat mir die Angst genommen. Sie hat alles verständlich erklärt und mir das Gefühl gegeben, dass ich meiner Familie wirklich etwas Gutes tue.",
    name: "Werner S.",
    relation: "Kunde aus Dettingen unter Teck",
    stars: 5,
  },
  {
    quote:
      "Meine Mutter hatte alles vorgesorgt. Als sie starb, mussten wir keine einzige schwere Entscheidung unter Zeitdruck treffen. Das war ein unglaubliches Geschenk in dieser schweren Zeit.",
    name: "Sabine K.",
    relation: "Tochter einer Vorsorge-Kundin",
    stars: 5,
  },
  {
    quote:
      "Das Gespräch mit Frau Vogt war herzlich und professionell zugleich. Sie hat uns nicht gedrängt, sondern uns in Ruhe alles erklärt. Das Vertrauen war sofort da.",
    name: "Gerhard & Inge F.",
    relation: "Ehepaar aus Weilheim an der Teck",
    stars: 5,
  },
  {
    quote:
      "Ich bin froh, dass ich den Schritt gemacht habe. Jetzt liegt alles schriftlich fest — meine Wünsche, meine Vorstellungen. Meine Kinder werden es mir danken.",
    name: "Renate B.",
    relation: "Kundin aus Lenningen",
    stars: 5,
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div style={{ display: "flex", gap: "0.25rem", marginBottom: "1.25rem" }}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill={C.gold} aria-hidden="true">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialSlider() {
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Respect prefers-reduced-motion
  const prefersReduced =
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false;

  const go = useCallback(
    (next: number, dir: "left" | "right") => {
      if (animating) return;
      setDirection(dir);
      setAnimating(true);
      setTimeout(() => {
        setActive(next);
        setAnimating(false);
      }, prefersReduced ? 0 : 340);
    },
    [animating, prefersReduced]
  );

  const prev = useCallback(() => {
    go((active - 1 + testimonials.length) % testimonials.length, "left");
  }, [active, go]);

  const next = useCallback(() => {
    go((active + 1) % testimonials.length, "right");
  }, [active, go]);

  // Auto-advance every 6 s — paused on hover/focus or reduced-motion
  useEffect(() => {
    if (paused || prefersReduced) return;
    timerRef.current = setTimeout(next, 6000);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [active, next, paused, prefersReduced]);

  const t = testimonials[active];

  const slideStyle: React.CSSProperties = {
    opacity: animating ? 0 : 1,
    transform: animating
      ? `translateX(${direction === "right" ? "-32px" : "32px"})`
      : "translateX(0)",
    transition: "opacity 0.34s ease, transform 0.34s ease",
  };

  return (
    <section
      aria-label="Kundenstimmen zur Bestattungsvorsorge"
      style={{ padding: "6rem 1.5rem", background: C.navy }}
    >
      <div style={{ maxWidth: "52rem", margin: "0 auto" }}>

        {/* Section label */}
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 500,
            fontSize: "0.6875rem",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "rgba(221,170,42,0.8)",
            marginBottom: "0.75rem",
          }}>
            Kundenstimmen
          </p>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 400,
            fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
            color: C.white,
            lineHeight: 1.15,
          }}>
            Was unsere Kunden sagen
          </h2>
        </div>

        {/* Quote card */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          style={{
            background: C.navyLight,
            borderRadius: "1.5rem",
            padding: "clamp(2rem, 5vw, 3rem)",
            border: "1px solid rgba(221,170,42,0.15)",
            boxShadow: "0 24px 64px rgba(0,0,0,0.3)",
            position: "relative",
            minHeight: "14rem",
          }}
        >
          {/* Large decorative quote mark */}
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              top: "1.25rem",
              left: "1.75rem",
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "6rem",
              lineHeight: 1,
              color: "rgba(221,170,42,0.12)",
              userSelect: "none",
              pointerEvents: "none",
            }}
          >
            "
          </span>

          <div style={slideStyle}>
            <StarRating count={t.stars} />

            <blockquote
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 400,
                fontStyle: "italic",
                fontSize: "clamp(1.125rem, 2.5vw, 1.375rem)",
                color: "rgba(245,245,247,0.92)",
                lineHeight: 1.65,
                marginBottom: "1.75rem",
                position: "relative",
                zIndex: 1,
              }}
            >
              „{t.quote}"
            </blockquote>

            <div style={{ display: "flex", alignItems: "center", gap: "0.875rem" }}>
              {/* Avatar initial */}
              <div
                aria-hidden="true"
                style={{
                  width: "2.75rem",
                  height: "2.75rem",
                  borderRadius: "9999px",
                  background: "rgba(221,170,42,0.15)",
                  border: "1px solid rgba(221,170,42,0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: 600,
                  fontSize: "1.125rem",
                  color: C.gold,
                  flexShrink: 0,
                }}
              >
                {t.name[0]}
              </div>
              <div>
                <p style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.9375rem",
                  color: C.white,
                  marginBottom: "0.125rem",
                }}>
                  {t.name}
                </p>
                <p style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 300,
                  fontSize: "0.8125rem",
                  color: "rgba(245,245,247,0.45)",
                }}>
                  {t.relation}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginTop: "1.75rem",
          gap: "1rem",
        }}>
          {/* Prev button */}
          <button
            onClick={prev}
            aria-label="Vorheriges Testimonial"
            className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
            style={{
              width: "2.75rem",
              height: "2.75rem",
              borderRadius: "9999px",
              background: "rgba(221,170,42,0.1)",
              border: "1px solid rgba(221,170,42,0.25)",
              color: C.gold,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "background 0.2s",
              flexShrink: 0,
            }}
            onMouseEnter={e => (e.currentTarget.style.background = "rgba(221,170,42,0.2)")}
            onMouseLeave={e => (e.currentTarget.style.background = "rgba(221,170,42,0.1)")}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          {/* Dot indicators */}
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => go(i, i > active ? "right" : "left")}
                aria-label={`Testimonial ${i + 1}`}
                aria-current={i === active ? "true" : undefined}
                className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
                style={{
                  width: i === active ? "1.75rem" : "0.5rem",
                  height: "0.5rem",
                  borderRadius: "9999px",
                  background: i === active ? C.gold : "rgba(221,170,42,0.25)",
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                  transition: "width 0.3s ease, background 0.3s ease",
                }}
              />
            ))}
          </div>

          {/* Next button */}
          <button
            onClick={next}
            aria-label="Nächstes Testimonial"
            className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
            style={{
              width: "2.75rem",
              height: "2.75rem",
              borderRadius: "9999px",
              background: "rgba(221,170,42,0.1)",
              border: "1px solid rgba(221,170,42,0.25)",
              color: C.gold,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "background 0.2s",
              flexShrink: 0,
            }}
            onMouseEnter={e => (e.currentTarget.style.background = "rgba(221,170,42,0.2)")}
            onMouseLeave={e => (e.currentTarget.style.background = "rgba(221,170,42,0.1)")}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

        {/* Trust note */}
        <p style={{
          textAlign: "center",
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 300,
          fontSize: "0.75rem",
          color: "rgba(245,245,247,0.3)",
          marginTop: "1.5rem",
          letterSpacing: "0.02em",
        }}>
          Erfahrungsberichte unserer Kunden · Namen auf Wunsch anonymisiert
        </p>

      </div>
    </section>
  );
}
