/**
 * Vorsorge.tsx — Redirect to /bestattungsvorsorge
 * Avoids duplicate content; canonical is on /bestattungsvorsorge
 */
import { useEffect } from "react";
import { useLocation } from "wouter";

export default function Vorsorge() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    setLocation("/bestattungsvorsorge", { replace: true });
  }, [setLocation]);

  return null;
}
