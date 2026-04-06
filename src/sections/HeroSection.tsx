import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  className?: string;
}

export default function HeroSection({ className = '' }: HeroSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const darkPanelRef = useRef<HTMLDivElement>(null);
  const goldPanelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const microcopyRef = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const darkPanel = darkPanelRef.current;
    const goldPanel = goldPanelRef.current;
    const content = contentRef.current;
    const label = labelRef.current;
    const headline = headlineRef.current;
    const subheadline = subheadlineRef.current;
    const cta = ctaRef.current;
    const microcopy = microcopyRef.current;

    if (!section || !darkPanel || !goldPanel || !content || !label || !headline || !subheadline || !cta || !microcopy) return;

    const ctx = gsap.context(() => {
      // Initial states
      gsap.set(darkPanel, { opacity: 0, x: '-6vw' });
      gsap.set(goldPanel, { opacity: 0, x: '6vw', scale: 1.03 });
      gsap.set(label, { opacity: 0, y: 30 });
      gsap.set(headline.querySelectorAll('.word'), { opacity: 0, y: 40 });
      gsap.set(subheadline, { opacity: 0, y: 24 });
      gsap.set(cta.children, { opacity: 0, y: 20 });
      gsap.set(microcopy, { opacity: 0, y: 16 });

      // Auto-play entrance animation
      const entranceTl = gsap.timeline({ delay: 0.3 });

      entranceTl
        .to(darkPanel, { opacity: 1, x: 0, duration: 0.7, ease: 'power2.out' }, 0)
        .to(goldPanel, { opacity: 1, x: 0, scale: 1, duration: 0.7, ease: 'power2.out' }, 0.1)
        .to(label, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 0.4)
        .to(headline.querySelectorAll('.word'), { 
          opacity: 1, 
          y: 0, 
          duration: 0.6, 
          stagger: 0.06, 
          ease: 'power2.out' 
        }, 0.45)
        .to(subheadline, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 0.7)
        .to(cta.children, { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: 'power2.out' }, 0.8)
        .to(microcopy, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 0.95);

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset to visible state when scrolling back
            gsap.to(darkPanel, { opacity: 1, x: 0, duration: 0.3 });
            gsap.to(goldPanel, { opacity: 1, x: 0, duration: 0.3 });
            gsap.to(content, { opacity: 1, y: 0, duration: 0.3 });
          },
        },
      });

      // ENTRANCE (0-30%): Hold at fully visible
      // SETTLE (30-70%): Static
      // EXIT (70-100%): Elements exit
      scrollTl
        .fromTo(darkPanel, 
          { x: 0, opacity: 1 }, 
          { x: '-55vw', opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo(goldPanel, 
          { x: 0, opacity: 1 }, 
          { x: '55vw', opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo(content, 
          { y: 0, opacity: 1 }, 
          { y: '-18vh', opacity: 0, ease: 'power2.in' }, 
          0.7
        );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`section-pinned ${className}`}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/hero_panel_hands.jpg"
          alt="Electrician working on panel"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 vignette-overlay" />
      </div>

      {/* Dark Diagonal Panel */}
      <div
        ref={darkPanelRef}
        className="absolute inset-0 bg-dark-bg/85 diagonal-panel-left"
      />

      {/* Gold Diagonal Panel */}
      <div
        ref={goldPanelRef}
        className="absolute inset-0 bg-gold/10 diagonal-panel-right"
      />

      {/* Corner Brackets */}
      <div className="absolute top-[15vh] right-[8vw] w-16 h-16 corner-bracket opacity-60" />
      <div className="absolute bottom-[15vh] left-[38vw] w-16 h-16 corner-bracket opacity-40" />

      {/* Content */}
      <div
        ref={contentRef}
        className="absolute inset-0 flex flex-col justify-center px-[10vw]"
      >
        <div className="max-w-2xl">
          {/* Label */}
          <span ref={labelRef} className="label-text block mb-6">
            Premium Electrical Services
          </span>

          {/* Headline */}
          <h1 ref={headlineRef} className="headline-display mb-8">
            <span className="word inline-block">POWER</span>
            <span className="word inline-block mx-4 text-gold">/</span>
            <span className="word inline-block">PERFECTED</span>
            <span className="word inline-block mx-4 text-gold">/</span>
            <span className="word inline-block">DAILY</span>
          </h1>

          {/* Subheadline */}
          <p ref={subheadlineRef} className="font-body text-lg text-text-secondary mb-10 max-w-lg leading-relaxed">
            Residential and commercial electrical work that's clean, code-perfect, and built to last.
          </p>

          {/* CTAs */}
          <div ref={ctaRef} className="flex flex-wrap gap-4 mb-16">
            <a href="#contact" className="btn-primary flex items-center gap-2 group">
              Book a consultation
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#work" className="btn-outline flex items-center gap-2 group">
              See our work
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>

      {/* Microcopy */}
      <p
        ref={microcopyRef}
        className="absolute bottom-[8vh] left-[6vw] font-accent text-xs uppercase tracking-[0.12em] text-text-secondary"
      >
        Licensed & insured • 24/7 emergency response
      </p>
    </section>
  );
}
