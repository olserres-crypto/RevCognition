"use client";

import {useRef, useState, useSyncExternalStore} from "react";
import {browserStorage, isOptedOut, setOptOut} from "@/lib/plausible";

export type OptOutText = {
  /** Parrafo LITERAL de LEGAL (documento 07 §7.2); `[toggle]` ocupa el sitio de su «[enlace]». */
  text: string;
  turnOff: string;
  turnOn: string;
  stateCounted: string;
  stateIgnored: string;
  failed: string;
};

// `storage` solo avisa a las OTRAS pestanas; a esta la avisa el propio boton.
const listeners = new Set<() => void>();
function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

const buttonClass =
  "cursor-pointer font-semibold text-[var(--color-warm-hover)] underline underline-offset-4 hover:text-[var(--color-ink)] transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-warm)] focus-visible:ring-offset-2";

/** B-3009: activa y desactiva la exclusion de Plausible en este navegador y dice en que estado esta. */
export function PlausibleOptOut({text}: {text: OptOutText}) {
  // null en el servidor: el estado solo se conoce en el navegador, y no se afirma uno sin saberlo.
  const out = useSyncExternalStore<boolean | null>(subscribe, () => isOptedOut(browserStorage()), () => null);
  const [failed, setFailed] = useState(false);
  const turnOffRef = useRef<HTMLButtonElement>(null);
  const [before, after] = text.text.split("[toggle]");

  const set = (value: boolean) => {
    setFailed(!setOptOut(browserStorage(), value));
    listeners.forEach((cb) => cb());
  };

  return (
    <>
      <p className="mt-3">
        {before}
        <button ref={turnOffRef} type="button" onClick={() => set(true)} className={buttonClass}>
          {text.turnOff}
        </button>
        {after}
      </p>
      <p className="mt-2 min-h-6 text-sm">
        <span role="status" className="font-semibold text-[var(--color-ink)]">
          {failed && !out ? text.failed : out === null ? "" : out ? text.stateIgnored : text.stateCounted}
        </span>{" "}
        {out && (
          <button
            type="button"
            onClick={() => {
              set(false);
              turnOffRef.current?.focus(); // este boton desaparece: el foco no puede caer a <body>
            }}
            className={buttonClass}
          >
            {text.turnOn}
          </button>
        )}
      </p>
    </>
  );
}
