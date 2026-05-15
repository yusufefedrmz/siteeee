import { useEffect, useRef, useState } from 'react';
import { contactConfig } from '../config';
import gsap from 'gsap';

export default function ContactPage() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-animate', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div ref={sectionRef} style={{ padding: '100px 5vw', minHeight: '100vh' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        <div className="contact-animate" style={{ marginBottom: 80 }}>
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
            {contactConfig.formLabel}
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
            {contactConfig.title}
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
            {contactConfig.subtitle}
          </p>
        </div>

        <div
          className="grid grid-cols-1 lg:grid-cols-2"
          style={{ gap: 80 }}
        >
          <div>
            <div
              className="contact-animate"
              style={{
                border: '1px solid rgba(255, 255, 255, 0.08)',
                padding: '40px 32px',
                marginBottom: 24,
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
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 12,
                  fontWeight: 300,
                  letterSpacing: '3px',
                  textTransform: 'uppercase',
                  color: '#cc0000',
                  opacity: 0.8,
                  marginBottom: 16,
                }}
              >
                TELEFON
              </div>
              <a
                href={`tel:${contactConfig.phone.replace(/\s/g, '')}`}
                style={{
                  fontFamily: "'GeistMono', monospace",
                  fontSize: 18,
                  fontWeight: 300,
                  color: '#ffffff',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease',
                  display: 'block',
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.color = '#ff3333';
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.color = '#ffffff';
                }}
              >
                {contactConfig.phone}
              </a>
            </div>

            <div
              className="contact-animate"
              style={{
                border: '1px solid rgba(255, 255, 255, 0.08)',
                padding: '40px 32px',
                marginBottom: 24,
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
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 12,
                  fontWeight: 300,
                  letterSpacing: '3px',
                  textTransform: 'uppercase',
                  color: '#cc0000',
                  opacity: 0.8,
                  marginBottom: 16,
                }}
              >
                E-POSTA
              </div>
              {contactConfig.emails.map((email, index) => (
                <a
                  key={index}
                  href={`mailto:${email}`}
                  style={{
                    fontFamily: "'GeistMono', monospace",
                    fontSize: 16,
                    fontWeight: 300,
                    color: '#ffffff',
                    textDecoration: 'none',
                    transition: 'color 0.3s ease',
                    display: 'block',
                    marginBottom: index < contactConfig.emails.length - 1 ? 8 : 0,
                  }}
                  onMouseEnter={(e) => {
                    (e.target as HTMLElement).style.color = '#ff3333';
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLElement).style.color = '#ffffff';
                  }}
                >
                  {email}
                </a>
              ))}
            </div>

            <div
              className="contact-animate"
              style={{
                border: '1px solid rgba(255, 255, 255, 0.08)',
                padding: '40px 32px',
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
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 12,
                  fontWeight: 300,
                  letterSpacing: '3px',
                  textTransform: 'uppercase',
                  color: '#cc0000',
                  opacity: 0.8,
                  marginBottom: 16,
                }}
              >
                ADRES
              </div>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 16,
                  fontWeight: 200,
                  color: '#dadada',
                  lineHeight: 1.7,
                  margin: 0,
                }}
              >
                {contactConfig.address}
              </p>
            </div>
          </div>

          <div className="contact-animate">
            <form
              onSubmit={handleSubmit}
              style={{
                border: '1px solid rgba(255, 255, 255, 0.08)',
                padding: 40,
              }}
            >
              {contactConfig.formFields.map((field) => (
                <div key={field.name} style={{ marginBottom: 24 }}>
                  <label
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 12,
                      fontWeight: 300,
                      letterSpacing: '2px',
                      textTransform: 'uppercase',
                      color: '#dadada',
                      opacity: 0.6,
                      display: 'block',
                      marginBottom: 10,
                    }}
                  >
                    {field.label}
                    {field.required && <span style={{ color: '#cc0000', marginLeft: 4 }}>*</span>}
                  </label>
                  {field.type === 'textarea' ? (
                    <textarea
                      required={field.required}
                      value={formData[field.name] || ''}
                      onChange={(e) => handleChange(field.name, e.target.value)}
                      rows={5}
                      style={{
                        width: '100%',
                        background: 'rgba(255, 255, 255, 0.03)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        padding: '14px 16px',
                        color: '#ffffff',
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 15,
                        fontWeight: 200,
                        outline: 'none',
                        transition: 'border-color 0.3s ease',
                        resize: 'vertical',
                      }}
                      onFocus={(e) => {
                        (e.target as HTMLElement).style.borderColor = 'rgba(204, 0, 0, 0.5)';
                      }}
                      onBlur={(e) => {
                        (e.target as HTMLElement).style.borderColor = 'rgba(255, 255, 255, 0.1)';
                      }}
                    />
                  ) : (
                    <input
                      type={field.type}
                      required={field.required}
                      value={formData[field.name] || ''}
                      onChange={(e) => handleChange(field.name, e.target.value)}
                      style={{
                        width: '100%',
                        background: 'rgba(255, 255, 255, 0.03)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        padding: '14px 16px',
                        color: '#ffffff',
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 15,
                        fontWeight: 200,
                        outline: 'none',
                        transition: 'border-color 0.3s ease',
                      }}
                      onFocus={(e) => {
                        (e.target as HTMLElement).style.borderColor = 'rgba(204, 0, 0, 0.5)';
                      }}
                      onBlur={(e) => {
                        (e.target as HTMLElement).style.borderColor = 'rgba(255, 255, 255, 0.1)';
                      }}
                    />
                  )}
                </div>
              ))}

              <button
                type="submit"
                style={{
                  width: '100%',
                  fontFamily: "'GeistMono', monospace",
                  fontSize: 14,
                  fontWeight: 300,
                  color: '#ffffff',
                  background: submitted ? 'rgba(0, 153, 51, 0.2)' : 'rgba(204, 0, 0, 0.15)',
                  border: submitted ? '1px solid rgba(0, 153, 51, 0.5)' : '1px solid rgba(204, 0, 0, 0.5)',
                  padding: '16px 36px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  letterSpacing: '1px',
                  marginTop: 8,
                }}
                onMouseEnter={(e) => {
                  if (!submitted) {
                    (e.target as HTMLElement).style.backgroundColor = 'rgba(204, 0, 0, 0.3)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!submitted) {
                    (e.target as HTMLElement).style.backgroundColor = 'rgba(204, 0, 0, 0.15)';
                  }
                }}
              >
                {submitted ? 'Mesaj Gönderildi!' : contactConfig.submitText}
              </button>
            </form>
          </div>
        </div>

        <div
          className="contact-animate"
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
            www.efesyazilim.com
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 16,
              fontWeight: 200,
              color: '#dadada',
            }}
          >
            Dijital dünyada güçlü bir varlık için bizimle çalışın
          </p>
        </div>
      </div>
    </div>
  );
}
