import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { servicesConfig } from '../config';
import gsap from 'gsap';

export default function ServicesPage() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.service-card', {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} style={{ padding: '100px 5vw', minHeight: '100vh' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        <div style={{ marginBottom: 80 }}>
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 12,
              fontWeight: 300,
              letterSpacing: '3px',
              textTransform: 'uppercase',
              color: '#cc0000',
              opacity: 0.8,
              display: 'block',
              marginBottom: 24,
            }}
          >
            HİZMETLERİMİZ
          </span>
          <h1
            style={{
              fontFamily: "'EB Garamond', serif",
              fontSize: 'clamp(40px, 5vw, 72px)',
              fontWeight: 400,
              lineHeight: 1.1,
              color: '#ffffff',
              marginBottom: 20,
            }}
          >
            {servicesConfig.title}
          </h1>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 18,
              fontWeight: 200,
              lineHeight: 1.7,
              color: '#dadada',
              maxWidth: 600,
            }}
          >
            {servicesConfig.subtitle}
          </p>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-2"
          style={{ gap: 40 }}
        >
          {servicesConfig.services.map((service, index) => (
            <div
              key={index}
              className="service-card"
              style={{
                border: '1px solid rgba(255, 255, 255, 0.08)',
                padding: 40,
                transition: 'border-color 0.3s ease',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(204, 0, 0, 0.4)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255, 255, 255, 0.08)';
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: 220,
                  overflow: 'hidden',
                  marginBottom: 28,
                }}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    filter: 'grayscale(30%)',
                    transition: 'filter 0.5s ease, transform 0.5s ease',
                  }}
                  onMouseEnter={(e) => {
                    (e.target as HTMLElement).style.filter = 'grayscale(0%)';
                    (e.target as HTMLElement).style.transform = 'scale(1.05)';
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLElement).style.filter = 'grayscale(30%)';
                    (e.target as HTMLElement).style.transform = 'scale(1)';
                  }}
                />
              </div>
              <h3
                style={{
                  fontFamily: "'EB Garamond', serif",
                  fontSize: 'clamp(28px, 3vw, 36px)',
                  fontWeight: 400,
                  color: '#ffffff',
                  marginBottom: 12,
                  transition: 'color 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.color = '#ff3333';
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.color = '#ffffff';
                }}
              >
                {service.title}
              </h3>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 15,
                  fontWeight: 200,
                  lineHeight: 1.7,
                  color: '#dadada',
                  marginBottom: 20,
                }}
              >
                {service.description}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {service.features.map((feature, fIndex) => (
                  <span
                    key={fIndex}
                    style={{
                      fontFamily: "'GeistMono', monospace",
                      fontSize: 12,
                      fontWeight: 300,
                      color: '#cc0000',
                      border: '1px solid rgba(204, 0, 0, 0.3)',
                      padding: '6px 14px',
                      letterSpacing: '0.5px',
                    }}
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 80,
            padding: '60px 40px',
            border: '1px solid rgba(204, 0, 0, 0.2)',
            textAlign: 'center',
          }}
        >
          <h2
            style={{
              fontFamily: "'EB Garamond', serif",
              fontSize: 'clamp(28px, 3vw, 40px)',
              fontWeight: 400,
              color: '#ffffff',
              marginBottom: 16,
            }}
          >
            Projenize mi Başlamak İstiyorsunuz?
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 16,
              fontWeight: 200,
              color: '#dadada',
              marginBottom: 32,
            }}
          >
            Fikirlerinizi hayata geçirmek için bizimle iletişime geçin
          </p>
          <Link
            to="/contact"
            style={{
              fontFamily: "'GeistMono', monospace",
              fontSize: 14,
              fontWeight: 300,
              color: '#ffffff',
              border: '1px solid rgba(204, 0, 0, 0.5)',
              padding: '14px 36px',
              textDecoration: 'none',
              display: 'inline-block',
              transition: 'all 0.3s ease',
              letterSpacing: '1px',
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLElement).style.backgroundColor = 'rgba(204, 0, 0, 0.15)';
              (e.target as HTMLElement).style.borderColor = 'rgba(204, 0, 0, 0.8)';
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLElement).style.backgroundColor = 'transparent';
              (e.target as HTMLElement).style.borderColor = 'rgba(204, 0, 0, 0.5)';
            }}
          >
            Teklif Al
          </Link>
        </div>
      </div>
    </div>
  );
}
