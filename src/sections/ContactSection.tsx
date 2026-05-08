import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface FormData {
  name: string;
  email: string;
  company: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  company?: string;
  message?: string;
}

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (formRef.current) {
        gsap.fromTo(
          formRef.current,
          { opacity: 0, x: -40 },
          {
            opacity: 1,
            x: 0,
            duration: 0.9,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: formRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
      if (infoRef.current) {
        gsap.fromTo(
          infoRef.current,
          { opacity: 0, x: 40 },
          {
            opacity: 1,
            x: 0,
            duration: 0.9,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: infoRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
            delay: 0.15,
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = 'El nombre es requerido';
    if (!formData.email.trim()) {
      newErrors.email = 'El correo es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Correo inválido';
    }
    if (!formData.message.trim()) newErrors.message = 'El mensaje es requerido';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate API call - replace with actual PHP backend endpoint
    // Example: await fetch('/api/contact.php', { method: 'POST', body: JSON.stringify(formData) })
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ name: '', email: '', company: '', message: '' });
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '8px',
    padding: '14px 16px',
    color: '#EDE8E4',
    fontSize: '14px',
    fontFamily: "'Noto Sans SC', Helvetica, sans-serif",
    fontWeight: 300,
    outline: 'none',
    transition: 'border-color 0.3s ease, background 0.3s ease',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: '11px',
    letterSpacing: '0.2em',
    color: 'rgba(237,232,228,0.4)',
    textTransform: 'uppercase',
    marginBottom: '10px',
    fontFamily: "'Noto Sans SC', Helvetica, sans-serif",
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '90vh',
        background: '#050A0F',
        zIndex: 4,
        padding: '16vh 8vw',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '8vw',
          alignItems: 'start',
        }}
      >
        {/* Left — form */}
        <div>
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
            CONTACTO
          </p>
          <h2
            className="font-serif-display"
            style={{
              fontSize: 'clamp(28px, 3.5vw, 42px)',
              fontWeight: 200,
              color: '#ffffff',
              letterSpacing: '0.05em',
              lineHeight: 1.2,
              marginBottom: '48px',
              textShadow: '0 2px 24px rgba(0,0,0,0.45)',
            }}
          >
            Iniciemos una conversación
          </h2>

          {submitted ? (
            <div
              style={{
                padding: '40px 32px',
                borderRadius: '12px',
                background: 'rgba(48, 176, 208, 0.06)',
                border: '1px solid rgba(48, 176, 208, 0.2)',
                textAlign: 'center',
              }}
            >
              <p
                className="font-serif-display"
                style={{
                  fontSize: '22px',
                  color: '#30B0D0',
                  marginBottom: '12px',
                }}
              >
                ¡Mensaje enviado!
              </p>
              <p
                className="font-sans-body"
                style={{
                  fontSize: '14px',
                  color: 'rgba(237,232,228,0.6)',
                  lineHeight: 1.6,
                }}
              >
                Gracias por contactarnos. Nuestro equipo revisará su consulta y responderá en menos de 24 horas hábiles.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="font-sans-body"
                style={{
                  marginTop: '24px',
                  background: 'transparent',
                  border: '1px solid rgba(255,255,255,0.3)',
                  borderRadius: '40px',
                  padding: '10px 24px',
                  color: '#ffffff',
                  fontSize: '12px',
                  letterSpacing: '0.15em',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.6)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)';
                }}
              >
                Nuevo mensaje
              </button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div>
                <label style={labelStyle}>Nombre completo *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  style={{
                    ...inputStyle,
                    borderColor: errors.name ? 'rgba(220, 80, 80, 0.5)' : 'rgba(255,255,255,0.1)',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(48, 176, 208, 0.4)';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = errors.name ? 'rgba(220, 80, 80, 0.5)' : 'rgba(255,255,255,0.1)';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                  }}
                  placeholder="Su nombre"
                />
                {errors.name && (
                  <p style={{ fontSize: '12px', color: 'rgba(220, 80, 80, 0.8)', marginTop: '6px' }}>{errors.name}</p>
                )}
              </div>

              <div>
                <label style={labelStyle}>Correo electrónico *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  style={{
                    ...inputStyle,
                    borderColor: errors.email ? 'rgba(220, 80, 80, 0.5)' : 'rgba(255,255,255,0.1)',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(48, 176, 208, 0.4)';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = errors.email ? 'rgba(220, 80, 80, 0.5)' : 'rgba(255,255,255,0.1)';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                  }}
                  placeholder="correo@empresa.com"
                />
                {errors.email && (
                  <p style={{ fontSize: '12px', color: 'rgba(220, 80, 80, 0.8)', marginTop: '6px' }}>{errors.email}</p>
                )}
              </div>

              <div>
                <label style={labelStyle}>Empresa</label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => handleChange('company', e.target.value)}
                  style={inputStyle}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(48, 176, 208, 0.4)';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                  }}
                  placeholder="Nombre de su empresa"
                />
              </div>

              <div>
                <label style={labelStyle}>Mensaje *</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  rows={5}
                  style={{
                    ...inputStyle,
                    borderColor: errors.message ? 'rgba(220, 80, 80, 0.5)' : 'rgba(255,255,255,0.1)',
                    resize: 'vertical',
                    minHeight: '120px',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(48, 176, 208, 0.4)';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = errors.message ? 'rgba(220, 80, 80, 0.5)' : 'rgba(255,255,255,0.1)';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                  }}
                  placeholder="Cuéntenos sobre su proyecto o necesidad..."
                />
                {errors.message && (
                  <p style={{ fontSize: '12px', color: 'rgba(220, 80, 80, 0.8)', marginTop: '6px' }}>{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="font-sans-body"
                style={{
                  alignSelf: 'flex-start',
                  background: isSubmitting ? 'rgba(48, 176, 208, 0.3)' : 'rgba(48, 176, 208, 0.15)',
                  border: '1px solid rgba(48, 176, 208, 0.5)',
                  borderRadius: '40px',
                  padding: '14px 36px',
                  color: '#ffffff',
                  fontSize: '13px',
                  letterSpacing: '0.15em',
                  cursor: isSubmitting ? 'wait' : 'pointer',
                  transition: 'all 0.3s ease',
                  backdropFilter: 'blur(6px)',
                  WebkitBackdropFilter: 'blur(6px)',
                  marginTop: '8px',
                }}
                onMouseEnter={(e) => {
                  if (!isSubmitting) {
                    e.currentTarget.style.background = 'rgba(48, 176, 208, 0.3)';
                    e.currentTarget.style.borderColor = 'rgba(48, 176, 208, 0.8)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isSubmitting) {
                    e.currentTarget.style.background = 'rgba(48, 176, 208, 0.15)';
                    e.currentTarget.style.borderColor = 'rgba(48, 176, 208, 0.5)';
                  }
                }}
              >
                {isSubmitting ? 'Enviando...' : 'Enviar mensaje'}
              </button>
            </form>
          )}
        </div>

        {/* Right — contact info */}
        <div
          ref={infoRef}
          style={{
            paddingTop: '48px',
          }}
        >
          <p
            className="font-sans-body"
            style={{
              fontSize: '14px',
              lineHeight: 2,
              color: 'rgba(237,232,228,0.6)',
              fontWeight: 300,
              marginBottom: '48px',
            }}
          >
            Estamos listos para acompañar su transformación tecnológica. Complete el formulario o contáctenos directamente por los canales oficiales de la empresa.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <div>
              <p
                className="font-sans-body"
                style={{
                  fontSize: '11px',
                  letterSpacing: '0.25em',
                  color: 'rgba(237,232,228,0.3)',
                  textTransform: 'uppercase',
                  marginBottom: '10px',
                }}
              >
                Correo electrónico
              </p>
              <p
                className="font-sans-body"
                style={{
                  fontSize: '16px',
                  color: '#EDE8E4',
                  fontWeight: 300,
                }}
              >
                contacto@iqquantica.bo
              </p>
            </div>

            <div>
              <p
                className="font-sans-body"
                style={{
                  fontSize: '11px',
                  letterSpacing: '0.25em',
                  color: 'rgba(237,232,228,0.3)',
                  textTransform: 'uppercase',
                  marginBottom: '10px',
                }}
              >
                Ubicación
              </p>
              <p
                className="font-sans-body"
                style={{
                  fontSize: '16px',
                  color: '#EDE8E4',
                  fontWeight: 300,
                  lineHeight: 1.6,
                }}
              >
                La Paz, Bolivia
              </p>
            </div>

            <div>
              <p
                className="font-sans-body"
                style={{
                  fontSize: '11px',
                  letterSpacing: '0.25em',
                  color: 'rgba(237,232,228,0.3)',
                  textTransform: 'uppercase',
                  marginBottom: '10px',
                }}
              >
                Horario de atención
              </p>
              <p
                className="font-sans-body"
                style={{
                  fontSize: '16px',
                  color: '#EDE8E4',
                  fontWeight: 300,
                  lineHeight: 1.6,
                }}
              >
                Lun – Vie: 08:30 – 18:30
                <br />
                Sáb: 09:00 – 13:00
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
