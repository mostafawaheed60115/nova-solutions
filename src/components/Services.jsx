import { useRef } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const services = [
  {
    icon: 'model_training',
    iconBg: 'rgba(171,199,255,.1)',
    iconBorder: 'rgba(171,199,255,.22)',
    iconColor: 'var(--primary)',
    img: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=700&q=80',
    badge: 'Training',
    badgeColor: 'var(--primary)',
    badgeBorder: 'rgba(171,199,255,.28)',
    badgeBg: 'rgba(171,199,255,.07)',
    title: 'Training',
    desc: 'We provide training for kids, youth, undergraduate students, and post-graduates. Practical, hands-on programs tailored to every level of expertise.',
    glowColor: '171,199,255',
  },
  {
    icon: 'terminal',
    iconBg: 'rgba(104,211,145,.1)',
    iconBorder: 'rgba(104,211,145,.22)',
    iconColor: '#68d391',
    img: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=700&q=80',
    badge: 'Development',
    badgeColor: '#68d391',
    badgeBorder: 'rgba(104,211,145,.28)',
    badgeBg: 'rgba(104,211,145,.07)',
    title: 'Software & Hosting',
    desc: 'We provide end to end Software development — from enterprise systems to immersive user-facing products, built to scale, in addition to hosting and domain services.',
    glowColor: '104,211,145',
  },
  {
    icon: 'psychology',
    iconBg: 'rgba(200,198,197,.1)',
    iconBorder: 'rgba(200,198,197,.22)',
    iconColor: 'var(--tertiary)',
    img: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=700&q=80',
    badge: 'AI & ML',
    badgeColor: 'var(--tertiary)',
    badgeBorder: 'rgba(200,198,197,.28)',
    badgeBg: 'rgba(200,198,197,.07)',
    title: 'AI Solutions',
    desc: 'NLP, Computer Vision, Data Analysis, and Customizable Intelligent Chatbots for customer service and inquiries.',
    glowColor: '200,198,197',
  },
  {
    icon: 'campaign',
    iconBg: 'rgba(255,186,72,.1)',
    iconBorder: 'rgba(255,186,72,.22)',
    iconColor: 'var(--secondary)',
    img: 'https://images.unsplash.com/photo-1533750516457-a7f992034fec?w=700&q=80',
    badge: 'Marketing',
    badgeColor: 'var(--secondary)',
    badgeBorder: 'rgba(255,186,72,.28)',
    badgeBg: 'rgba(255,186,72,.07)',
    title: 'Advertisement with AI',
    desc: 'Building a dedicated team for AI-powered advertisements — entering a new world of creative targeting and automation.',
    comingSoon: true,
    glowColor: '255,186,72',
  },
];

function ServiceCard({ s, index }) {
  const cardRef = useRef(null);
  const glowRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    const glow = glowRef.current;
    if (!card || !glow) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotateX = ((y - cy) / cy) * -4;
    const rotateY = ((x - cx) / cx) * 4;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.01)`;
    glow.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(${s.glowColor},0.12) 0%, transparent 60%)`;
    glow.style.opacity = '1';
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    const glow = glowRef.current;
    if (card) card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale(1)';
    if (glow) glow.style.opacity = '0';
  };

  return (
    <div
      className={`svc fu delay-${index}`}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transition: 'transform 0.3s cubic-bezier(.23,1,.32,1), background 0.3s' }}
    >
      <div className="svc-glow-overlay" ref={glowRef} />
      <div className="svc-ico" style={{ background: s.iconBg, borderColor: s.iconBorder }}>
        <span className="material-symbols-outlined" style={{ color: s.iconColor }}>{s.icon}</span>
      </div>
      <img className="svc-img" src={s.img} alt={s.title} loading="lazy" />
      <div className="svc-badge" style={{ color: s.badgeColor, borderColor: s.badgeBorder, background: s.badgeBg }}>
        {s.badge}
      </div>
      <div className="svc-title">{s.title}</div>
      <div className="svc-desc">{s.desc}</div>
      {s.comingSoon && (
        <div className="svc-soon">
          <span className="material-symbols-outlined" style={{ fontSize: '.78rem' }}>schedule</span>
          Coming Soon
        </div>
      )}
    </div>
  );
}

export default function Services() {
  const sectionRef = useScrollReveal();

  return (
    <section id="services" ref={sectionRef}>
      <div className="si">
        <div className="eyebrow">What We Do</div>
        <h2 className="sh2">Our <em>Services</em></h2>
        <p className="sdesc">We provide Intelligent and Technological solutions with competitive prices and great quality.</p>
        <div className="aline" />
        <div className="svc-grid">
          {services.map((s, i) => (
            <ServiceCard key={s.title} s={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
