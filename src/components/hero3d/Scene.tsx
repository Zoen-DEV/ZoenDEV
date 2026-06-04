/*
 * Escena R3F del hero. Aísla todo lo "pesado" de Three para que el wrapper pueda
 * decidir si montarla (WebGL + no reduced-data, etc.).
 *
 * Defensas de rendimiento:
 *  - dpr cap [1, 2] (1 en móvil vía el wrapper).
 *  - frameloop="demand" cuando reducedMotion => no repinta salvo que algo cambie.
 *  - Environment generado en cliente con <Lightformers> => CERO fetch externo
 *    (los presets de drei descargan un HDRI de ~1-2MB desde un CDN: descartado).
 *  - una sola luz direccional fuerte + ambiente; acento violeta sutil.
 */
import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer, AdaptiveDpr } from '@react-three/drei';
import Polyhedron from './Polyhedron';

interface SceneProps {
  reducedMotion: boolean;
  isMobile: boolean;
}

export default function Scene({ reducedMotion, isMobile }: SceneProps) {
  return (
    <Canvas
      // Cámara lejos => el poliedro es pequeño y vive como elemento de fondo.
      camera={{ position: [0, 0, 6.4], fov: 42 }}
      // DPR: nunca más de 2; en móvil lo limita el wrapper a 1.
      dpr={isMobile ? 1 : [1, 2]}
      // Si el usuario pidió menos movimiento, no corremos el bucle continuo.
      frameloop={reducedMotion ? 'demand' : 'always'}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      // El canvas es decorativo; lo ocultamos a lectores de pantalla.
      aria-hidden="true"
      style={{ pointerEvents: 'none' }}
    >
      {/* Iluminación atenuada: el poliedro debe FUNDIRSE con el fondo, no saltar
          al frente. Tonos apagados y violetas en vez de blancos brillantes. */}
      <ambientLight intensity={0.4} />

      {/* Luz clave tenue desde arriba-izquierda. */}
      <directionalLight position={[-3, 4, 3]} intensity={1.4} color="#cfd6ff" />

      {/* Acento violeta de relleno (la "voz propia"). */}
      <pointLight position={[3, -2, 2]} intensity={18} color="#6e56cf" distance={14} />

      {/* Realce frío sutil que apenas perfila los bordes. */}
      <pointLight position={[4, 2, 1]} intensity={8} color="#9fb2ff" distance={12} />

      {/* En desktop el poliedro se empuja a la derecha y abajo => parcialmente
          fuera del encuadre, como masa de fondo. En móvil queda centrado/sutil. */}
      <Polyhedron
        reducedMotion={reducedMotion}
        offsetX={isMobile ? 0 : 3.4}
        offsetY={isMobile ? 0 : -0.6}
      />

      {/*
       * Entorno de reflejos generado en cliente (sin descargar HDRI).
       * Los Lightformer son "luces virtuales" que el material metálico refleja:
       * dan a las facetas highlights nítidos y un tinte violeta sutil.
       */}
      <Environment resolution={256} environmentIntensity={0.6} frames={1}>
        <color attach="background" args={['#0b0a14']} />
        {/* highlight principal suave (arriba), atenuado para no saltar al frente */}
        <Lightformer
          form="rect"
          intensity={1.6}
          position={[0, 3, 1]}
          scale={[6, 4, 1]}
          color="#dfe4ff"
        />
        {/* franja lateral fría que perfila los bordes */}
        <Lightformer
          form="rect"
          intensity={1.2}
          position={[-4, 1, -2]}
          scale={[3, 6, 1]}
          color="#aab8ff"
        />
        {/* relleno violeta inferior (la "voz propia" en los reflejos) */}
        <Lightformer
          form="circle"
          intensity={2}
          position={[3, -2, 1]}
          scale={[5, 5, 1]}
          color="#6e56cf"
        />
        {/* destello especular muy contenido (un único punto de vida) */}
        <Lightformer
          form="circle"
          intensity={2.5}
          position={[2, 2, 3]}
          scale={[1.2, 1.2, 1]}
          color="#ffffff"
        />
      </Environment>

      {/* Baja el DPR automáticamente si cae el framerate. */}
      <AdaptiveDpr pixelated={false} />
    </Canvas>
  );
}
