"use client";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";

/**
 * B-2966: `LazyMotion` con `domAnimation` y `m.*` deja fuera de la pagina lo que la web no usa (layout, drag
 * nativo). Va con la pagina y NO por `import()`: si el trozo diferido no llega, el menu movil bloquea el scroll
 * sin llegar a verse. `strict` avisa si alguien vuelve a usar `motion.*`, que traeria la libreria entera.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
