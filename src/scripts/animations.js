import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

export function initAnimations() {
  gsap.set('.reveal', { clearProps: 'all' });

  if (reducedMotion.matches) {
    gsap.set('.reveal', { opacity: 1, y: 0 });
    return;
  }

  const motion = gsap.matchMedia();

  motion.add('(min-width: 768px)', () => {
    gsap.from('.site-header', {
      y: -24,
      opacity: 0,
      duration: 0.55,
      ease: 'power2.out',
    });

    gsap.utils.toArray('.reveal').forEach((element) => {
      gsap.from(element, {
        y: 36,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 88%',
          once: true,
        },
      });
    });

    if (window.location.pathname === '/' || window.location.pathname === '') {
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      intro
        .from('[data-home-intro] [data-intro-eyebrow]', { y: 18, opacity: 0, duration: 0.55 })
        .from('[data-home-intro] [data-intro-title]', { y: 28, opacity: 0, duration: 0.75 }, '-=0.25')
        .from('[data-home-intro] [data-intro-copy]', { y: 20, opacity: 0, duration: 0.65 }, '-=0.45')
        .from('[data-home-intro] [data-intro-action]', { y: 14, opacity: 0, duration: 0.55, stagger: 0.08 }, '-=0.35');
    } else {
      gsap.from('[data-page-header] [data-header-reveal]', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }

    gsap.to('.scroll-progress__bar', {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.25,
      },
    });
  });

  motion.add('(max-width: 767px)', () => {
    gsap.to('.scroll-progress__bar', {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.25,
      },
    });
  });

  reducedMotion.addEventListener('change', () => window.location.reload());
}
