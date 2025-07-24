import { useEffect, useRef } from "react";
import gsap from "gsap";

interface StaggerOptions {
  startDelay?: number;
}

export const calculateSequentialDelay = (
  previousListLength: number = 0
): number => {
  if (previousListLength === 0) return 0.075;
  return 0.075 + previousListLength * 0.075;
};

const useStaggerAnimation = (
  dependencies: any[] = [],
  { startDelay = 0.075 }: StaggerOptions = {}
) => {
  const containerRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      const items = containerRef.current.children;

      gsap.set(items, {
        opacity: 0,
        y: 20,
      });

      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 0.4,
        ease: "power2.out",
        stagger: 0.075,
        delay: startDelay,
      });
    }
  }, dependencies);

  return { containerRef };
};

export default useStaggerAnimation;
