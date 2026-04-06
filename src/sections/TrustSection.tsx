import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Shield, CheckCircle, Award, Star, Users, Clock, TrendingUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface TrustSectionProps {
  className?: string;
}

export default function TrustSection({ className = '' }: TrustSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const cards = cardsRef.current;
    const stats = statsRef.current;
    const testimonials = testimonialsRef.current;

    if (!section || !heading || !cards || !stats || !testimonials) return;

    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(heading.children, 
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: heading,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Cards animation
      gsap.fromTo(cards.children, 
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: cards,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Stats animation
      gsap.fromTo(stats.children, 
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: stats,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Testimonials animation
      gsap.fromTo(testimonials.children, 
        { x: -20, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: testimonials,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

    }, section);

    return () => ctx.revert();
  }, []);

  const trustCards = [
    {
      icon: Shield,
      title: 'Licensed & Insured',
      description: 'Full coverage and compliance with all local and national electrical codes.',
    },
    {
      icon: CheckCircle,
      title: 'Code-Compliant',
      description: 'Every installation meets or exceeds NEC standards and local regulations.',
    },
    {
      icon: Award,
      title: 'Workmanship Guarantee',
      description: 'Lifetime warranty on all labor. We stand behind every connection we make.',
    },
  ];

  const stats = [
    { icon: Clock, value: '12+', label: 'Years Experience' },
    { icon: Star, value: '4.9', label: 'Average Rating' },
    { icon: Users, value: '1,200+', label: 'Projects Completed' },
    { icon: TrendingUp, value: '100%', label: 'Code Compliant' },
  ];

  const testimonials = [
    {
      quote: "Voltcraft transformed our home's electrical system. Professional, clean, and on time.",
      author: 'Sarah Mitchell',
      role: 'Homeowner, Beverly Hills',
      rating: 5,
    },
    {
      quote: "The only electricians I trust with my commercial projects. Flawless execution every time.",
      author: 'Michael Chen',
      role: 'Property Developer',
      rating: 5,
    },
    {
      quote: "Their EV charger installation was seamless. From assessment to completion in 48 hours.",
      author: 'David Rodriguez',
      role: 'Tesla Owner',
      rating: 5,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      className={`relative bg-dark-bg py-24 lg:py-32 ${className}`}
    >
      <div className="w-full px-6 lg:px-12 xl:px-24">
        {/* Heading */}
        <div ref={headingRef} className="max-w-3xl mb-16">
          <span className="label-text block mb-4">Why Clients Trust Us</span>
          <h2 className="font-display font-bold text-4xl lg:text-5xl xl:text-6xl text-text-primary leading-tight mb-6">
            Clean work. Clear communication. Real warranties.
          </h2>
          <p className="font-body text-lg text-text-secondary leading-relaxed">
            We show up on time, protect your floors, and leave the site spotless. 
            Every project includes a written guarantee and a final walkthrough.
          </p>
        </div>

        {/* Trust Cards */}
        <div ref={cardsRef} className="grid md:grid-cols-3 gap-6 mb-20">
          {trustCards.map((card, index) => (
            <div
              key={index}
              className="group bg-dark-card border border-border/50 p-8 transition-all duration-300 hover:border-gold/50 hover:-translate-y-1"
            >
              <card.icon className="w-10 h-10 text-gold mb-6 transition-transform duration-300 group-hover:scale-110" />
              <h3 className="font-display font-semibold text-xl text-text-primary mb-3">
                {card.title}
              </h3>
              <p className="font-body text-text-secondary leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div ref={statsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20 py-12 border-y border-border/30">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <stat.icon className="w-6 h-6 text-gold mx-auto mb-4" />
              <div className="font-display font-bold text-4xl lg:text-5xl text-text-primary mb-2">
                {stat.value}
              </div>
              <div className="font-accent text-sm uppercase tracking-[0.12em] text-text-secondary">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div ref={testimonialsRef}>
          <h3 className="font-display font-semibold text-2xl text-text-primary mb-8">
            What Our Clients Say
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-dark-card border border-border/50 p-6"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="font-body text-text-secondary leading-relaxed mb-6">
                  "{testimonial.quote}"
                </p>
                <div>
                  <div className="font-display font-semibold text-text-primary">
                    {testimonial.author}
                  </div>
                  <div className="font-accent text-xs uppercase tracking-[0.1em] text-text-secondary">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
