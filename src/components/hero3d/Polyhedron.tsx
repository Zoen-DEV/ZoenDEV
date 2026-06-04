/*
 * Poliedro facetado metálico — el núcleo del "wow".
 * Icosaedro con flatShading (caras planas tipo joya) + material metálico pulido
 * que refleja el entorno. Rotación lenta + drift sutil para que respire.
 *
 * Sin estado de React en el bucle de animación: todo vive en useFrame para no
 * forzar re-renders (clave de rendimiento en R3F).
 */
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Mesh } from 'three';

interface PolyhedronProps {
  reducedMotion: boolean;
  /** desplazamiento horizontal en unidades de mundo (desktop => derecha) */
  offsetX?: number;
  /** desplazamiento vertical base (el drift flotante se suma a este) */
  offsetY?: number;
}

export default function Polyhedron({
  reducedMotion,
  offsetX = 0,
  offsetY = 0,
}: PolyhedronProps) {
  const mesh = useRef<Mesh>(null);

  useFrame((state, delta) => {
    if (!mesh.current) return;
    if (reducedMotion) return; // respeta prefers-reduced-motion: queda estático

    // Rotación lenta y constante (independiente del framerate vía delta).
    mesh.current.rotation.y += delta * 0.18;
    mesh.current.rotation.x += delta * 0.05;

    // Drift vertical muy sutil sobre la posición base: "flota".
    const t = state.clock.elapsedTime;
    mesh.current.position.y = offsetY + Math.sin(t * 0.5) * 0.12;
  });

  return (
    <mesh ref={mesh} scale={1.05} position={[offsetX, offsetY, 0]}>
      {/* detail=0 => facetas grandes y limpias (efecto joya, no esfera) */}
      <icosahedronGeometry args={[1, 0]} />
      <meshStandardMaterial
        color="#b9b4d4"
        metalness={0.95}
        roughness={0.24}
        flatShading
        envMapIntensity={1.4}
        emissive="#1a1538"
        emissiveIntensity={0.3}
      />
    </mesh>
  );
}
