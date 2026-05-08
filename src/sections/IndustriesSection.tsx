import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const industries = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
    name: "Gobierno",
    description: "Modernización institucional, sistemas de gestión pública, transparencia digital y seguridad cibernética para organismos estatales.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    name: "Energía",
    description: "Monitoreo de infraestructura eléctrica, sistemas SCADA, optimización de redes y soluciones IoT para generación y distribución.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" rx="2" />
        <path d="M16 8h4a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-4" />
        <path d="M5 16v2" />
        <path d="M8 16v2" />
        <path d="M11 16v2" />
      </svg>
    ),
    name: "Transporte",
    description: "Telemetría vehicular, sistemas de navegación, integración de plataformas logísticas y control de flotas en tiempo real.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5-7-5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z" />
        <path d="M17 18h1" />
        <path d="M12 18h1" />
        <path d="M7 18h1" />
      </svg>
    ),
    name: "Industria",
    description: "Automatización de procesos, control de calidad con visión artificial, mantenimiento predictivo y manufactura 4.0.",
  },
];

export default function IndustriesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
            delay: i * 0.12,
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="industries"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '80vh',
        background: '#050A0F',
        zIndex: 4,
        padding: '16vh 8vw',
      }}
    >
      {/* Section header */}
      <div style={{ marginBottom: '72px' }}>
        <p
          className="font-sans-body"
          style={{
            fontSize: '12px',
            letterSpacing: '0.3em',
            color: 'rgba(237,232,228,0.35)',
            textTransform: 'uppercase',
            marginBottom: '24px',
          }}
        >
          INDUSTRIAS / 004
        </p>
        <h2
          className="font-serif-display"
          style={{
            fontSize: 'clamp(28px, 3.5vw, 48px)',
            fontWeight: 200,
            color: '#ffffff',
            letterSpacing: '0.05em',
            lineHeight: 1.2,
            margin: 0,
            textShadow: '0 2px 24px rgba(0,0,0,0.45)',
          }}
        >
          Sectores que transformamos
        </h2>
      </div>

      {/* Industries grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '32px',
          maxWidth: '1200px',
        }}
      >
        {industries.map((industry, idx) => (
          <div
            key={industry.name}
            ref={(el) => {
              if (el) cardsRef.current[idx] = el;
            }}
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
            style={{
              position: 'relative',
              padding: '40px 32px',
              borderRadius: '12px',
              background: hoveredIndex === idx
                ? 'rgba(48, 176, 208, 0.06)'
                : 'rgba(255,255,255,0.02)',
              border: hoveredIndex === idx
                ? '1px solid rgba(48, 176, 208, 0.25)'
                : '1px solid rgba(255,255,255,0.06)',
              transition: 'all 0.4s ease',
              cursor: 'default',
              opacity: 0,
            }}
          >
            <div
              style={{
                color: hoveredIndex === idx ? '#30B0D0' : 'rgba(237,232,228,0.5)',
                marginBottom: '24px',
                transition: 'color 0.4s ease',
              }}
            >
              {industry.icon}
            </div>
            <h3
              className="font-serif-display"
              style={{
                fontSize: '22px',
                fontWeight: 300,
                color: '#EDE8E4',
                marginBottom: '16px',
                letterSpacing: '0.04em',
              }}
            >
              {industry.name}
            </h3>
            <p
              className="font-sans-body"
              style={{
                fontSize: '14px',
                lineHeight: 1.8,
                color: 'rgba(237,232,228,0.55)',
                fontWeight: 300,
                margin: 0,
              }}
            >
              {industry.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
