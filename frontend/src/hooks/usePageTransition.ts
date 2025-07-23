import { useEffect, useRef } from "react";
import { useBlocker, useLocation } from "react-router";
import gsap from "gsap";

const usePageTransition = () => {
  const contentRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      currentLocation.pathname !== nextLocation.pathname
  );

  useEffect(() => {
    if (blocker.state === "blocked") {
      gsap.to(contentRef.current, {
        opacity: 0,
        y: -10,
        scale: 0.98,
        duration: 0.3,
        ease: "power2.inOut",
        onComplete: () => {
          if (blocker.proceed) {
            blocker.proceed();
          }
        },
      });
    }
  }, [blocker.state]);

  useEffect(() => {
    if (contentRef.current) {
      gsap.set(contentRef.current, {
        opacity: 0,
        y: 10,
        scale: 0.98,
      });
      gsap.to(contentRef.current, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.3,
        ease: "power2.outIn",
        delay: 0.1,
      });
    }
  }, [location.pathname]);

  return { contentRef };
};

export default usePageTransition;
