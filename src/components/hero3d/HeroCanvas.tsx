/*
 * Isla React que monta la pieza 3D. Es el ÚNICO punto donde el sitio paga el
 * coste de React + Three. Astro la hidrata con client:idle (apenas el navegador
 * queda libre tras la carga; el hero ya está en viewport de entrada), así que el
 * JS no bloquea la carga inicial.
 *
 * Estrategia de degradación (de la skill 3D):
 *  - Sin WebGL  => no monta nada; el fondo CSS del Hero es el fallback.
 *  - reduced-motion => escena estática (sin bucle de animación).
 *  - móvil => DPR 1.
 *  - Scene se carga con lazy() => code-split del peso de Three respecto al wrapper.
 */
import { Suspense, lazy, useEffect, useState } from 'react';

// Code-splitting: el chunk de Three/R3F solo se descarga si decidimos renderizar.
const Scene = lazy(() => import('./Scene'));

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

function isMobileDevice(): boolean {
  return (
    /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    window.matchMedia('(max-width: 48rem)').matches
  );
}

export default function HeroCanvas() {
  // Empezamos en "no renderizar" y decidimos en el cliente tras montar.
  const [render, setRender] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (!hasWebGL()) return; // sin WebGL: fallback CSS, no montamos Scene

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    setIsMobile(isMobileDevice());
    setRender(true);

    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  if (!render) return null;

  return (
    <div className="hero-canvas__root" aria-hidden="true">
      <Suspense fallback={null}>
        <Scene reducedMotion={reducedMotion} isMobile={isMobile} />
      </Suspense>
      <style>{`
        .hero-canvas__root {
          position: absolute;
          inset: 0;
          /* Opacidad reducida + difuminado en los bordes => el poliedro se
             integra como elemento de fondo y no compite con el contenido. */
          opacity: 0.5;
          /* El centro del difuminado vive a la derecha => el lado del texto se
             desvanece antes y el poliedro queda confinado al fondo derecho. */
          -webkit-mask-image: radial-gradient(
            90% 90% at 88% 48%,
            #000 22%,
            transparent 72%
          );
          mask-image: radial-gradient(
            90% 90% at 88% 48%,
            #000 22%,
            transparent 72%
          );
          /* fade-in suave al hidratar para que no "aparezca de golpe" */
          animation: hero-canvas-in 1.2s ease-out both;
        }
        @keyframes hero-canvas-in {
          from { opacity: 0; }
          to { opacity: 0.5; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-canvas__root { animation: none; opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}
