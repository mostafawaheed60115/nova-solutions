import { useState, useEffect, useRef, useCallback } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const members = [
  { name: 'Mostafa Waheed', role: 'CO Founder', img: '/assets/our photos/x.jpg' },
  { name: 'Mohamed Hesham', role: 'Full Stack Developer', img: '/assets/our photos/2.jpg' },
  { name: 'Abdelrahman Serag', role: 'Full Stack Developer', img: '/assets/our photos/3.jpg' },
  { name: 'Abd El Aziz Anan', role: 'Data Scientist', img: '/assets/our photos/4.jpg' },
  { name: 'Abdelrahman Samir', role: 'Full Stack Developer', img: '/assets/our photos/5.jpg' },
  { name: 'Bassem Bishay', role: 'Backend and Mobile Application Developer', img: '/assets/our photos/6.jpeg' },
];

const GAP = 20;
const AUTOPLAY_MS = 4000;

export default function Team() {
  const sectionRef = useScrollReveal();
  const trackRef = useRef(null);
  const [cur, setCur] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStart = useRef(null);

  const getPerView = useCallback(() => {
    if (typeof window === 'undefined') return 3;
    if (window.innerWidth < 580) return 1;
    if (window.innerWidth < 960) return 2;
    return 3;
  }, []);

  const [perView, setPerView] = useState(getPerView);
  const maxIdx = Math.max(0, members.length - perView);
  const pages = Math.max(1, members.length - perView + 1);

  useEffect(() => {
    const onResize = () => {
      const pv = getPerView();
      setPerView(pv);
      setCur((prev) => Math.min(prev, Math.max(0, members.length - pv)));
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [getPerView]);

  // Auto-play
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCur((prev) => {
        const nextMax = Math.max(0, members.length - getPerView());
        return prev >= nextMax ? 0 : prev + 1;
      });
    }, AUTOPLAY_MS);
    return () => clearInterval(interval);
  }, [isPaused, getPerView]);

  const goTo = (idx) => {
    setCur(Math.max(0, Math.min(idx, maxIdx)));
  };

  const getTranslate = () => {
    if (!trackRef.current || !trackRef.current.children[0]) return 0;
    const cardW = trackRef.current.children[0].offsetWidth + GAP;
    return cur * cardW;
  };

  // Touch/swipe
  const onTouchStart = (e) => {
    touchStart.current = e.touches[0].clientX;
    setIsPaused(true);
  };
  const onTouchEnd = (e) => {
    if (touchStart.current === null) return;
    const diff = touchStart.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goTo(cur + 1);
      else goTo(cur - 1);
    }
    touchStart.current = null;
    setTimeout(() => setIsPaused(false), 3000);
  };

  return (
    <section id="team" ref={sectionRef}>
      <div className="si">
        <div className="eyebrow">Who We Are</div>
        <h2 className="sh2">The <em>Team</em></h2>
        <p className="sdesc">Engineers, researchers, and designers united by one mission: making intelligent technology accessible.</p>
        <div className="aline" />

        <div
          className="team-wrap"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div
            className="team-track"
            ref={trackRef}
            style={{ transform: `translateX(-${getTranslate()}px)` }}
          >
            {members.map((m) => (
              <div className="tcard" key={m.name}>
                <div className="tcard-img">
                  <img src={m.img} alt={m.name} loading="lazy" />
                  <div className="tcard-ov" />
                </div>
                <div className="tcard-info">
                  <div className="tcard-name">{m.name}</div>
                  <div className="tcard-role">{m.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="team-ctrls">
          <button className="cbtn" onClick={() => { goTo(cur - 1); setIsPaused(true); setTimeout(() => setIsPaused(false), 5000); }} aria-label="Previous">&#8592;</button>
          <div className="cdots">
            {Array.from({ length: pages }).map((_, i) => (
              <div
                key={i}
                className={`cdot${i === cur ? ' on' : ''}`}
                onClick={() => { goTo(i); setIsPaused(true); setTimeout(() => setIsPaused(false), 5000); }}
              />
            ))}
          </div>
          <button className="cbtn" onClick={() => { goTo(cur + 1); setIsPaused(true); setTimeout(() => setIsPaused(false), 5000); }} aria-label="Next">&#8594;</button>
        </div>
      </div>
    </section>
  );
}
