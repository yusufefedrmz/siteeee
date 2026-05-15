import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { aboutConfig } from '../config';
import gsap from 'gsap';

export default function AboutPage() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-animate', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} style={{ padding: '100px 5vw', minHeight: '100vh' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        <div className="about-animate" style={{ marginBottom: 80 }}>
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
            HAKKIMIZDA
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
            {aboutConfig.title}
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
            {aboutConfig.subtitle}
          </p>
        </div>

        <div
          className="grid grid-cols-1 lg:grid-cols-2 about-animate"
          style={{ gap: 80, marginBottom: 100 }}
        >
          <div>
            {aboutConfig.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 16,
                  fontWeight: 200,
                  lineHeight: 1.8,
                  color: '#dadada',
                  marginBottom: 24,
                }}
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 24,
              alignContent: 'start',
            }}
          >
            {aboutConfig.stats.map((stat, index) => (
              <div
                key={index}
                className="about-animate"
                style={{
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  padding: '32px 24px',
                  textAlign: 'center',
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
                    fontFamily: "'EB Garamond', serif",
                    fontSize: 'clamp(36px, 4vw, 56px)',
                    fontWeight: 400,
                    color: '#ff3333',
                    lineHeight: 1.1,
                    marginBottom: 8,
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 13,
                    fontWeight: 300,
                    color: '#dadada',
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 100 }}>
          <span
            className="about-animate"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 12,
              fontWeight: 300,
              letterSpacing: '3px',
              textTransform: 'uppercase',
              color: '#cc0000',
              opacity: 0.8,
              display: 'block',
              marginBottom: 40,
            }}
          >
            {aboutConfig.teamLabel}
          </span>
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
            style={{ gap: 24 }}
          >
            {aboutConfig.team.map((member, index) => (
              <div
                key={index}
                className="about-animate"
                style={{
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  padding: '32px 24px',
                  textAlign: 'center',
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
                    width: 80,
                    height: 80,
                    borderRadius: '50%',
                    background: 'rgba(204, 0, 0, 0.15)',
                    border: '1px solid rgba(204, 0, 0, 0.3)',
                    margin: '0 auto 20px',
                    display: 'flex',
                  alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: "'EB Garamond', serif",
                    fontSize: 28,
                    color: '#ff3333',
                  }}
                >
                  {member.name.charAt(0)}
                </div>
                <h4
                  style={{
                    fontFamily: "'EB Garamond', serif",
                    fontSize: 20,
                    fontWeight: 400,
                    color: '#ffffff',
                    marginBottom: 6,
                  }}
                >
                  {member.name}
                </h4>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 13,
                    fontWeight: 200,
                    color: '#dadada',
                    opacity: 0.6,
                  }}
                >
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div
          className="about-animate"
          style={{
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
            Birlikte Çalışalım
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
            Projenizi hayata geçirmek için hemen iletişime geçin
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
            İletişime Geç
          </Link>
        </div>
      </div>
    </div>
  );
}
