import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Building2, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface CommercialSectionProps {
  className?: string;
}

export default function CommercialSection({ className = '' }: CommercialSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const darkPanelRef = useRef<HTMLDivElement>(null);
  const imagePanelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const goldRuleRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const darkPanel = darkPanelRef.current;
    const imagePanel = imagePanelRef.current;
    const content = contentRef.current;
    const goldRule = goldRuleRef.current;

    if (!section || !darkPanel || !imagePanel || !content || !goldRule) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0-30%)
      scrollTl
        .fromTo(imagePanel, 
          { x: '60vw', opacity: 0 }, 
          { x: 0, opacity: 1, ease: 'none' }, 
          0
        )
        .fromTo(darkPanel, 
          { x: '-60vw', opacity: 0 }, 
          { x: 0, opacity: 1, ease: 'none' }, 
          0
        )
        .fromTo(content.querySelectorAll('.animate-item'), 
          { y: 60, opacity: 0 }, 
          { y: 0, opacity: 1, stagger: 0.03, ease: 'none' }, 
          0.08
        )
        .fromTo(goldRule, 
          { scaleX: 0 }, 
          { scaleX: 1, ease: 'none' }, 
          0.12
        );

      // SETTLE (30-70%): Hold

      // EXIT (70-100%)
      scrollTl
        .fromTo(imagePanel, 
          { x: 0, opacity: 1 }, 
          { x: '-28vw', opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo(darkPanel, 
          { x: 0, opacity: 1 }, 
          { x: '28vw', opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo(content, 
          { y: 0, opacity: 1 }, 
          { y: '-14vh', opacity: 0, ease: 'power2.in' }, 
          0.7
        );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      className={`section-pinned ${className}`}
    >
      {/* Background */}
      <div className="absolute inset-0 bg-dark-bg" />

      {/* Dark Diagonal Panel (Left) */}
      <div
        ref={darkPanelRef}
        className="absolute inset-0 bg-dark-panel diagonal-panel-left"
      />

      {/* Image Panel (Right) */}
      <div
        ref={imagePanelRef}
        className="absolute inset-0 diagonal-panel-right overflow-hidden"
      >
        <img
          src="/commercial_electrical_room.jpg"
          alt="Commercial electrical room"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-dark-bg/30" />
      </div>

      {/* Corner Brackets */}
      <div className="absolute top-[12vh] right-[8vw] w-20 h-20 corner-bracket opacity-50" />

      {/* Content */}
      <div
        ref={contentRef}
        className="absolute inset-0 flex flex-col justify-center px-[10vw]"
      >
        <div className="max-w-xl">
          {/* Label */}
          <div className="animate-item">
            <span className="label-text block mb-4">Commercial & New Builds</span>
            <div ref={goldRuleRef} className="w-20 h-0.5 bg-gold mb-8 origin-left" />
          </div>

          {/* Headline */}
          <h2 className="headline-display text-[clamp(32px,4.5vw,56px)] mb-6 animate-item">
            BUILT TO SPEC
            <span className="text-gold mx-3">/</span>
            ON TIME
            <span className="text-gold mx-3">/</span>
            ON BUDGET
          </h2>

          {/* Subheadline */}
          <p className="animate-item font-body text-lg text-text-secondary mb-10 leading-relaxed">
            From rough-in to final trim, we deliver work that passes inspection—period.
          </p>

          {/* CTA */}
          <a
            href="#contact"
            className="animate-item btn-outline inline-flex items-center gap-2 group"
          >
            <Building2 className="w-4 h-4" />
            Discuss your project
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
