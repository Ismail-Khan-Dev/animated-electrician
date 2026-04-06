import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, Mail, MapPin, Send, Calendar, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

gsap.registerPlugin(ScrollTrigger);

interface ContactSectionProps {
  className?: string;
}

export default function ContactSection({ className = '' }: ContactSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    message: '',
  });

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const leftCol = leftColRef.current;
    const form = formRef.current;

    if (!section || !leftCol || !form) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(leftCol.children, 
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: leftCol,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(form, 
        { y: 40, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: form,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Request Submitted",
      description: "We'll contact you within 24 hours to confirm your appointment.",
    });
    setFormData({
      name: '',
      phone: '',
      email: '',
      service: '',
      date: '',
      message: '',
    });
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className={`relative bg-ivory py-24 lg:py-32 ${className}`}
    >
      <div className="w-full px-6 lg:px-12 xl:px-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Column - Content */}
          <div ref={leftColRef}>
            <span className="font-accent text-xs uppercase tracking-[0.18em] text-gold-dark block mb-4">
              Ready When You Are
            </span>
            <h2 className="font-display font-bold text-4xl lg:text-5xl xl:text-6xl text-dark-bg leading-tight mb-6">
              Book a visit.
            </h2>
            <p className="font-body text-lg text-gray-600 leading-relaxed mb-10">
              Tell us what you need. We'll confirm timing and send a technician who actually listens.
            </p>

            {/* Contact Info */}
            <div className="space-y-6 mb-10">
              <a 
                href="tel:5552048911" 
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 bg-dark-bg rounded-full flex items-center justify-center transition-colors group-hover:bg-gold">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-accent text-xs uppercase tracking-[0.1em] text-gray-500 mb-1">
                    Call Us
                  </div>
                  <div className="font-display font-semibold text-dark-bg text-lg group-hover:text-gold-dark transition-colors">
                    (555) 204-8911
                  </div>
                </div>
              </a>

              <a 
                href="mailto:hello@voltcraft.co" 
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 bg-dark-bg rounded-full flex items-center justify-center transition-colors group-hover:bg-gold">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-accent text-xs uppercase tracking-[0.1em] text-gray-500 mb-1">
                    Email Us
                  </div>
                  <div className="font-display font-semibold text-dark-bg text-lg group-hover:text-gold-dark transition-colors">
                    hello@voltcraft.co
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-dark-bg rounded-full flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-accent text-xs uppercase tracking-[0.1em] text-gray-500 mb-1">
                    Service Area
                  </div>
                  <div className="font-display font-semibold text-dark-bg text-lg">
                    Greater Los Angeles
                  </div>
                </div>
              </div>
            </div>

            {/* Urgency Note */}
            <div className="flex items-start gap-3 bg-gold/10 border border-gold/30 p-4 rounded-lg">
              <AlertCircle className="w-5 h-5 text-gold-dark flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-display font-semibold text-dark-bg text-sm mb-1">
                  Limited Availability
                </div>
                <div className="font-body text-sm text-gray-600">
                  We accept only 12 new residential clients per month. Reserve your spot.
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div ref={formRef}>
            <form 
              onSubmit={handleSubmit}
              className="bg-white rounded-xl shadow-xl p-8 lg:p-10"
            >
              <h3 className="font-display font-semibold text-2xl text-dark-bg mb-6">
                Request Appointment
              </h3>

              <div className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-accent text-xs uppercase tracking-[0.1em] text-gray-500 block mb-2">
                      Name
                    </label>
                    <Input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Your name"
                      className="bg-gray-50 border-gray-200 text-dark-bg placeholder:text-gray-400"
                      required
                    />
                  </div>
                  <div>
                    <label className="font-accent text-xs uppercase tracking-[0.1em] text-gray-500 block mb-2">
                      Phone
                    </label>
                    <Input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="(555) 000-0000"
                      className="bg-gray-50 border-gray-200 text-dark-bg placeholder:text-gray-400"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="font-accent text-xs uppercase tracking-[0.1em] text-gray-500 block mb-2">
                    Email
                  </label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="your@email.com"
                    className="bg-gray-50 border-gray-200 text-dark-bg placeholder:text-gray-400"
                    required
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-accent text-xs uppercase tracking-[0.1em] text-gray-500 block mb-2">
                      Service Type
                    </label>
                    <Select value={formData.service} onValueChange={(value) => handleChange('service', value)}>
                      <SelectTrigger className="bg-gray-50 border-gray-200 text-dark-bg">
                        <SelectValue placeholder="Select service" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="residential">Residential Wiring</SelectItem>
                        <SelectItem value="panel">Panel Upgrade</SelectItem>
                        <SelectItem value="smart">Smart Home</SelectItem>
                        <SelectItem value="ev">EV Charger</SelectItem>
                        <SelectItem value="commercial">Commercial</SelectItem>
                        <SelectItem value="emergency">Emergency</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="font-accent text-xs uppercase tracking-[0.1em] text-gray-500 block mb-2">
                      Preferred Date
                    </label>
                    <div className="relative">
                      <Input
                        type="date"
                        value={formData.date}
                        onChange={(e) => handleChange('date', e.target.value)}
                        className="bg-gray-50 border-gray-200 text-dark-bg"
                      />
                      <Calendar className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="font-accent text-xs uppercase tracking-[0.1em] text-gray-500 block mb-2">
                    Message
                  </label>
                  <Textarea
                    value={formData.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Tell us about your project..."
                    className="bg-gray-50 border-gray-200 text-dark-bg placeholder:text-gray-400 min-h-[120px]"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gold hover:bg-gold-dark text-dark-bg font-semibold uppercase tracking-wide py-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-gold"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Request Appointment
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
