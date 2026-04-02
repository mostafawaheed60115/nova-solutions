import { useRef } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const topLeft = {
  img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=85',
  cat: 'AI / Data Analysis',
  title: 'Analytics Dashboard',
  desc: 'Real-time business intelligence with predictive insights.',
};

const topRight = [
  {
    img: '/assets/website.png',
    cat: 'Websites Design and Development',
    title: 'end to end development',
  },
  {
    img: 'https://images.unsplash.com/photo-1616469829941-c7200edec809?w=900&q=85',
    cat: 'AI Chatbot',
    title: 'Customer Service Bot',
  },
];

const bottom = [
  {
    img: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?w=700&q=85',
    cat: 'Web Application',
    title: 'Enterprise Platform',
  },
  {
    img: '/assets/clinic.jpg',
    cat: 'Nova Clinics',
    title: 'Clinics management system',
  },
  {
    img: '/assets/hosting.png',
    cat: 'Hosting and Domains',
    title: 'providing VPS hosting, domains and business emails',
  },
];

function PortfolioCard({ item, className, imgStyle, hasDesc }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
    card.style.transform = `perspective(600px) rotateX(${y}deg) rotateY(${x}deg)`;
    // move image slightly opposite for parallax
    const img = card.querySelector('img');
    if (img) {
      img.style.transform = `scale(1.06) translate(${x * -1.5}px, ${y * 1.5}px)`;
    }
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = 'perspective(600px) rotateX(0) rotateY(0)';
    const img = card.querySelector('img');
    if (img) img.style.transform = 'scale(1) translate(0, 0)';
  };

  return (
    <div
      className={`pcard ${className} fu`}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transition: 'transform 0.35s cubic-bezier(.23,1,.32,1)' }}
    >
      <img src={item.img} alt={item.title} style={imgStyle} loading="lazy" />
      <div className="pcard-ov" />
      <div className="pcard-info">
        <div className="pcard-cat">{item.cat}</div>
        <div className="pcard-title">{item.title}</div>
        {hasDesc && item.desc && <div className="pcard-desc">{item.desc}</div>}
        <div className="pcard-arrow">
          <span className="material-symbols-outlined">arrow_outward</span>
        </div>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const sectionRef = useScrollReveal();

  return (
    <section id="work" ref={sectionRef}>
      <div className="si">
        <div className="eyebrow">Our Work</div>
        <h2 className="sh2">The <em>Portfolio</em></h2>
        <p className="sdesc">Selected implementations showcasing our capabilities across AI, software, and data intelligence.</p>

        <div className="port-top">
          <PortfolioCard item={topLeft} className="pcard-feat" imgStyle={{ height: '100%' }} hasDesc />
          <div className="port-right">
            {topRight.map((item) => (
              <PortfolioCard key={item.title} item={item} className="pcard-sm" />
            ))}
          </div>
        </div>

        <div className="port-bot">
          {bottom.map((item, i) => (
            <PortfolioCard key={item.title} item={item} className={`pcard-3 delay-${i}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
