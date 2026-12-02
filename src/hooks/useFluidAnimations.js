import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useFluidAnimations(containerRef, dependencies = []) {
  useEffect(() => {
    if (!containerRef?.current) return undefined;

    const ctx = gsap.context(() => {
      const revealEls = gsap.utils.toArray('.fluid-reveal');
      revealEls.forEach((el, idx) => {
        gsap.fromTo(
          el,
          { y: 34, opacity: 0, scale: 0.985 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            delay: (idx % 3) * 0.06,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });

      const parallaxEls = gsap.utils.toArray('.fluid-parallax');
      parallaxEls.forEach((el) => {
        const speed = Number(el.dataset.speed || 28);
        gsap.to(el, {
          y: -speed,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);
}
