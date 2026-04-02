import { useState, useRef, useCallback } from 'react';
import { submitRequest } from '../api';

function RippleButton({ children, className, disabled, type = 'button' }) {
  const btnRef = useRef(null);

  const handleClick = useCallback((e) => {
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.left = `${e.clientX - rect.left}px`;
    ripple.style.top = `${e.clientY - rect.top}px`;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  }, []);

  return (
    <button ref={btnRef} className={className} type={type} disabled={disabled} onClick={handleClick}>
      {children}
    </button>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ full_name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [toast, setToast] = useState(null);
  const [focused, setFocused] = useState({});

  const showToast = (type, text) => {
    setToast({ type, text, id: Date.now() });
    setTimeout(() => setToast(null), 4000);
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFocus = (name) => setFocused((prev) => ({ ...prev, [name]: true }));
  const handleBlur = (name) => {
    if (!form[name]) setFocused((prev) => ({ ...prev, [name]: false }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.full_name || !form.email || !form.subject || !form.message) {
      showToast('error', 'Please fill in all fields.');
      // Shake the form
      const formEl = e.target;
      formEl.classList.add('shake');
      setTimeout(() => formEl.classList.remove('shake'), 500);
      return;
    }
    setStatus('sending');
    try {
      const res = await submitRequest(form);
      if (res.status === 'submitted') {
        setStatus('success');
        showToast('success', 'Message sent successfully! We\'ll get back to you soon.');
        setForm({ full_name: '', email: '', subject: '', message: '' });
        setFocused({});
        setTimeout(() => setStatus('idle'), 3000);
      } else {
        throw new Error('Unexpected response');
      }
    } catch (err) {
      setStatus('error');
      showToast('error', 'Something went wrong. Please try again.');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  const btnClass = status === 'success' ? 'bsub success' : status === 'error' ? 'bsub error' : 'bsub';
  const btnText = status === 'sending' ? 'Sending...' : status === 'success' ? 'Message Sent ✓' : status === 'error' ? 'Failed — Retry' : 'Send Message →';

  const isActive = (name) => focused[name] || form[name];

  return (
    <section id="contact">
      <div className="si">
        <div className="contact-wrap">
          <div>
            <div className="eyebrow">Contact Us</div>
            <h2 className="ctitle">Let's build<br />the <em>future</em><br />together.</h2>
            <p className="csub">Have a project in mind? Reach out and our team will get back to you within 24 hours.</p>
            <div className="social-list">
              <a href="https://www.facebook.com/novaaisolutions/" target="_blank" rel="noopener noreferrer" className="soc">
                <svg viewBox="0 0 24 24" fill="currentColor" style={{ color: '#4267B2' }}>
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                <div><div className="soc-t">Facebook</div><div className="soc-s">Follow our page</div></div>
              </a>
              <a href="https://www.linkedin.com/company/nova-solutions2025" target="_blank" rel="noopener noreferrer" className="soc">
                <svg viewBox="0 0 24 24" fill="currentColor" style={{ color: '#0077B5' }}>
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                <div><div className="soc-t">LinkedIn</div><div className="soc-s">Connect professionally</div></div>
              </a>
              <a href="https://wa.me/+201509999283" target="_blank" rel="noopener noreferrer" className="soc">
                <svg viewBox="0 0 24 24" fill="currentColor" style={{ color: '#25D366' }}>
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                <div><div className="soc-t">WhatsApp</div><div className="soc-s">Chat directly with us</div></div>
              </a>
              <a href="mailto:nova.4business.solutions@gmail.com" className="soc">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--primary)' }}>
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <div><div className="soc-t">Email</div><div className="soc-s">nova.4business.solutions@gmail.com</div></div>
              </a>
            </div>
          </div>

          <form className="cform" onSubmit={handleSubmit}>
            <div className="frow">
              <div className={`fg floating ${isActive('full_name') ? 'active' : ''}`}>
                <label className="fl" htmlFor="full_name">Full Name</label>
                <input className="fi" id="full_name" name="full_name" type="text" placeholder=" " value={form.full_name} onChange={handleChange} onFocus={() => handleFocus('full_name')} onBlur={() => handleBlur('full_name')} />
              </div>
              <div className={`fg floating ${isActive('email') ? 'active' : ''}`}>
                <label className="fl" htmlFor="email">Email</label>
                <input className="fi" id="email" name="email" type="email" placeholder=" " value={form.email} onChange={handleChange} onFocus={() => handleFocus('email')} onBlur={() => handleBlur('email')} />
              </div>
            </div>
            <div className={`fg floating ${isActive('subject') ? 'active' : ''}`}>
              <label className="fl" htmlFor="subject">Subject</label>
              <input className="fi" id="subject" name="subject" type="text" placeholder=" " value={form.subject} onChange={handleChange} onFocus={() => handleFocus('subject')} onBlur={() => handleBlur('subject')} />
            </div>
            <div className={`fg floating ${isActive('message') ? 'active' : ''}`}>
              <label className="fl" htmlFor="message">Message</label>
              <textarea className="fi" id="message" name="message" rows="5" placeholder=" " value={form.message} onChange={handleChange} onFocus={() => handleFocus('message')} onBlur={() => handleBlur('message')} />
            </div>
            <RippleButton className={btnClass} type="submit" disabled={status === 'sending'}>
              {status === 'sending' && <span className="spinner" />}
              {btnText}
            </RippleButton>
          </form>
        </div>

        {toast && (
          <div className="toast-container">
            <div className={`toast ${toast.type}`}>
              <span className="material-symbols-outlined toast-icon">
                {toast.type === 'success' ? 'check_circle' : 'error'}
              </span>
              {toast.text}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
