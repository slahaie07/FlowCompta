import { useRef, useState, type ReactNode, type PointerEvent } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  /** Inclinaison maximale en degrés (souris seulement, jamais sur tactile). */
  maxTilt?: number;
  /** Reflet doré qui suit le pointeur. */
  glare?: boolean;
  testId?: string;
}

/**
 * Carte qui s'incline en 3D sous la souris (CSS 3D + ressorts Motion).
 * Léger, sans dépendance : aucun WebGL, aucun écouteur global.
 * Sur tactile et avec prefers-reduced-motion, la carte reste fixe.
 */
export function TiltCard({ children, className, maxTilt = 6, glare = false, testId }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [hovering, setHovering] = useState(false);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [maxTilt, -maxTilt]), { stiffness: 180, damping: 18 });
  const rotateY = useSpring(useTransform(px, [0, 1], [-maxTilt, maxTilt]), { stiffness: 180, damping: 18 });
  const glareX = useTransform(px, (v) => `${Math.round(v * 100)}%`);
  const glareY = useTransform(py, (v) => `${Math.round(v * 100)}%`);
  const glareBackground = useTransform(
    [glareX, glareY],
    ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(212,175,55,0.12) 0%, transparent 55%)`
  );

  const enabled = !reduceMotion;

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    if (!enabled || e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  }

  function handlePointerEnter(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType === 'mouse') setHovering(true);
  }

  function handlePointerLeave() {
    setHovering(false);
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <div
      ref={ref}
      data-testid={testId}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className={`tilt-perspective ${className ?? ''}`}
    >
      <motion.div
        style={enabled ? { rotateX, rotateY, transformStyle: 'preserve-3d' } : undefined}
        className="tilt-inner h-full"
      >
        {children}
        {glare && hovering && enabled && (
          <motion.div
            aria-hidden="true"
            className="tilt-glare pointer-events-none absolute inset-0 rounded-[inherit]"
            style={{ background: glareBackground }}
          />
        )}
      </motion.div>
    </div>
  );
}
