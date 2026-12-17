"use client";

import {useEffect} from "react";
import {eventFromClick, eventFromToggle, track} from "@/lib/plausible";

// B-2968: solo se monta con el interruptor encendido (layout). Delegacion de eventos:
// `data-track` en botones y enlaces; `toggle` (no burbujea, de ahi la captura) en <details id="pregunta-N">.
export function PlausibleEvents() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const name = eventFromClick(e.target as Element | null);
      if (name) track(name);
    };
    const onToggle = (e: Event) => {
      const name = eventFromToggle(e.target as HTMLDetailsElement | null);
      if (name) track(name);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("toggle", onToggle, true);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("toggle", onToggle, true);
    };
  }, []);
  return null;
}
