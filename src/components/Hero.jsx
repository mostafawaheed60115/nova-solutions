import { useEffect, useRef, useState } from 'react';

function useTypingEffect(words, typingSpeed = 80, deletingSpeed = 40, pauseTime = 2200) {
  const [display, setDisplay] = useState('');
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIdx];
    let timeout;

    if (!isDeleting && charIdx <= currentWord.length) {
      timeout = setTimeout(() => {
        setDisplay(currentWord.slice(0, charIdx));
        setCharIdx((c) => c + 1);
      }, charIdx === currentWord.length ? pauseTime : typingSpeed);
    } else if (!isDeleting && charIdx > currentWord.length) {
      setIsDeleting(true);
    } else if (isDeleting && charIdx > 0) {
      timeout = setTimeout(() => {
        setCharIdx((c) => c - 1);
        setDisplay(currentWord.slice(0, charIdx - 1));
      }, deletingSpeed);
    } else {
      setIsDeleting(false);
      setWordIdx((w) => (w + 1) % words.length);
    }

    return () => clearTimeout(timeout);
  }, [charIdx, isDeleting, wordIdx, words, typingSpeed, deletingSpeed, pauseTime]);

  return display;
}

function AnimatedCounter({ end, label, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const triggered = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !triggered.current) {
          triggered.current = true;
          const duration = 1500;
          const start = performance.now();
          const animate = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * end));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [end]);

  return (
    <div ref={ref} className="fstat-val">
      {count}{suffix} {label}
    </div>
  );
}

function MagneticButton({ children, className, onClick }) {
  const btnRef = useRef(null);

  const onMouseMove = (e) => {
    const rect = btnRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btnRef.current.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
  };

  const onMouseLeave = () => {
    btnRef.current.style.transform = 'translate(0, 0)';
  };

  return (
    <button
      ref={btnRef}
      className={className}
      onClick={onClick}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ transition: 'transform 0.2s cubic-bezier(.23,1,.32,1)' }}
    >
      {children}
    </button>
  );
}

export default function Hero() {
  const canvasRef = useRef(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const typedWord = useTypingEffect(['Smarter', 'Better', 'Brighter', 'Digital'], 65, 30, 1800);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let particles = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 55; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        baseX: 0,
        baseY: 0,
        r: Math.random() * 1.8 + 0.3,
        dx: (Math.random() - 0.5) * 0.35,
        dy: (Math.random() - 0.5) * 0.35,
        opacity: Math.random() * 0.45 + 0.1,
        pulseSpeed: Math.random() * 0.02 + 0.005,
        pulsePhase: Math.random() * Math.PI * 2,
      });
      particles[i].baseX = particles[i].x;
      particles[i].baseY = particles[i].y;
    }

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mousePos.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    let time = 0;
    const draw = () => {
      time += 0.01;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const mx = mousePos.current.x;
      const my = mousePos.current.y;

      particles.forEach((p) => {
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

        // Mouse repulsion
        const dmx = p.x - mx;
        const dmy = p.y - my;
        const mouseDist = Math.sqrt(dmx * dmx + dmy * dmy);
        if (mouseDist < 150 && mouseDist > 0) {
          const force = (150 - mouseDist) / 150;
          p.x += (dmx / mouseDist) * force * 2;
          p.y += (dmy / mouseDist) * force * 2;
        }

        // Pulsing opacity
        const pulse = Math.sin(time * p.pulseSpeed * 100 + p.pulsePhase) * 0.15 + 0.85;
        const finalOpacity = p.opacity * pulse;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(171,199,255,${finalOpacity})`;
        ctx.fill();
      });

      // Connection lines with glow
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            const alpha = 0.06 * (1 - dist / 130);
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(171,199,255,${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      // Mouse glow
      if (mx > 0 && my > 0) {
        const gradient = ctx.createRadialGradient(mx, my, 0, mx, my, 120);
        gradient.addColorStop(0, 'rgba(171,199,255,0.04)');
        gradient.addColorStop(1, 'rgba(171,199,255,0)');
        ctx.beginPath();
        ctx.arc(mx, my, 120, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="intro">
      <div className="hero-bg" />
      <div className="hero-grid" />
      <canvas ref={canvasRef} className="hero-particles" />
      <div className="hero-cont">
        <div>
          <div className="hero-tag hero-fade-in">
            <span className="pulse" />AI &amp; Technology Solutions
          </div>
          <h1 className="hero-h1 hero-fade-in delay-1">
            Intelligent Solutions<br />for a <em className="typed-word">{typedWord}<span className="typing-cursor">|</span></em> Future
          </h1>
          <p className="hero-sub hero-fade-in delay-2">
            We provide intelligent and technological solutions with competitive prices and great quality — from AI training to software development and beyond.
          </p>
          <div className="hero-btns hero-fade-in delay-3">
            <MagneticButton className="btn-p" onClick={() => scrollTo('services')}>Explore Services</MagneticButton>
            <MagneticButton className="btn-o" onClick={() => scrollTo('work')}>View Our Work</MagneticButton>
          </div>
        </div>
        <div className="hero-vis hero-scale-in">
          <div className="logo-ring">
            <div className="logo-in">
              <img src="/assets/logo3.png" style={{ width: 150, height: 150 }} alt="Nova Solutions Logo" />
              <div className="logo-name">NOVA</div>
              <div className="logo-sub">Solutions</div>
            </div>
          </div>
          <div className="fstat fstat-float-1 hero-fade-in delay-3" style={{ top: 0, right: -28 }}>
            <div className="fstat-ico" style={{ background: 'rgba(171,199,255,.12)' }}>
              <span className="material-symbols-outlined" style={{ color: 'var(--primary)', fontSize: '1.05rem' }}>model_training</span>
            </div>
            <div>
              <div className="fstat-lbl">Training Programs</div>
              <AnimatedCounter end={4} label="Levels" />
            </div>
          </div>
          <div className="fstat fstat-float-2 hero-fade-in delay-4" style={{ bottom: 0, left: -28 }}>
            <div className="fstat-ico" style={{ background: 'rgba(255,186,72,.12)' }}>
              <span className="material-symbols-outlined" style={{ color: 'var(--secondary)', fontSize: '1.05rem' }}>psychology</span>
            </div>
            <div>
              <div className="fstat-lbl">AI Solutions</div>
              <div className="fstat-val">Live &amp; Ready</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
