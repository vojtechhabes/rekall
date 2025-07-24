import { useEffect, useRef } from "react";
import gsap from "gsap";

interface StaggerOptions {
  startDelay?: number;
}

type AnimationType = "normal" | "columns";

export const calculateSequentialDelay = (
  previousListLength: number = 0
): number => {
  if (previousListLength === 0) return 0.1;
  return 0.1 + previousListLength * 0.075;
};

const getAnimationItems = (
  container: HTMLElement,
  type: AnimationType
): Element[] => {
  if (type === "columns") {
    const columns = container.querySelectorAll(".normal-layout__column");
    const items: Element[] = [];

    columns.forEach((column) => {
      Array.from(column.children).forEach((child) => {
        items.push(child);
      });
    });

    return items;
  }

  return Array.from(container.children);
};

const useStaggerAnimation = (
  dependencies: any[] = [],
  { startDelay = 0.1 }: StaggerOptions = {}
) => {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      let animationType: AnimationType = "normal";
      if (containerRef.current.className.includes("normal-layout__columns")) {
        animationType = "columns";
      }
      const items = getAnimationItems(containerRef.current, animationType);

      if (items.length === 0) return;

      gsap.set(items, {
        opacity: 0,
        y: 20,
      });

      if (animationType === "columns") {
        const columns = containerRef.current.querySelectorAll(
          '[class*="__column"]'
        );
        let delay = startDelay;

        columns.forEach((column) => {
          const columnItems = Array.from(column.children);

          gsap.to(columnItems, {
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: "power2.out",
            stagger: 0.075,
            delay: delay,
          });

          delay += columnItems.length * 0.075 + 0.1;
        });
      } else {
        gsap.to(items, {
          opacity: 1,
          y: 0,
          duration: 0.4,
          ease: "power2.out ",
          stagger: 0.075,
          delay: startDelay,
        });
      }
    }
  }, [...dependencies]);

  return {
    containerRef: containerRef as React.RefObject<any>,
  };
};

export default useStaggerAnimation;
