import React from "react";
import { Instagram, MessageCircle } from "lucide-react";

/* ============================================================
   UNIVA — Coming Soon
   Brand palette: Dark Purple #3B1361, Gold #D4AF37, Yellow Gold #F2C94C
   "Your Universe of Beauty"
   ============================================================ */

export default function App() {
  return (
    <div className="univa-soon-root">
      <style>{CSS}</style>

      {/* Background: deep purple with ambient gold particles + glow */}
      <div className="bg-layer">
        <div className="bg-glow bg-glow-top" />
        <div className="bg-glow bg-glow-bottom" />
        <div className="particles" aria-hidden="true">
          {Array.from({ length: 22 }).map((_, i) => (
            <span key={i} className={`particle p${i % 6}`} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i * 0.7) % 8}s` }} />
          ))}
        </div>
        <div className="bg-rings" aria-hidden="true">
          <div className="bg-ring r1" />
          <div className="bg-ring r2" />
          <div className="bg-ring r3" />
        </div>
      </div>

      {/* Content */}
      <div className="soon-content">
        <div className="soon-top">
          <span className="launch-pill">
            <span className="pulse-dot" />
            Launching Soon
          </span>
        </div>

        <div className="soon-center">
          <UnivaMark />
          <h1 className="soon-logo">UNIVA</h1>
          <p className="soon-tagline">Your Universe of Beauty</p>
          <div className="soon-divider" />
          <p className="soon-sub">
            We're putting the finishing touches on something beautiful.
            Premium bangles, honest prices — arriving soon.
          </p>
        </div>

        <div className="soon-bottom">
          <div className="social-row">
            <a
              href="https://wa.me/919364021695"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
              aria-label="Message UNIVA on WhatsApp"
            >
              <MessageCircle size={18} strokeWidth={1.6} />
              <span>WhatsApp</span>
            </a>
            <a
              href="https://instagram.com/univa_beauty"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
              aria-label="Follow UNIVA on Instagram"
            >
              <Instagram size={18} strokeWidth={1.6} />
              <span>@univa_beauty</span>
            </a>
          </div>
          <p className="soon-footer">© 2026 UNIVA. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}

/* Hand-built UNIVA mark: a U cradling a small diamond, in gold gradient.
   Mirrors the brand sheet's logo concept without using the uploaded asset. */
function UnivaMark() {
  return (
    <svg className="univa-mark" viewBox="0 0 140 110" width="84" height="66" aria-hidden="true">
      <defs>
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F2C94C" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#B6892A" />
        </linearGradient>
      </defs>
      {/* U shape */}
      <path
        d="M20 18 V62 C20 84 36 96 70 96 C104 96 120 84 120 62 V18"
        fill="none"
        stroke="url(#goldGrad)"
        strokeWidth="11"
        strokeLinecap="round"
      />
      {/* diamond accent at top center */}
      <g transform="translate(70,20)">
        <path d="M0 -16 L13 -2 L0 16 L-13 -2 Z" fill="url(#goldGrad)" />
        <path d="M-13 -2 L13 -2 L0 -16 Z" fill="#F2C94C" opacity="0.7" />
      </g>
      {/* sparkle */}
      <g transform="translate(108,8)" opacity="0.9">
        <path d="M0 -6 L1.6 -1.6 L6 0 L1.6 1.6 L0 6 L-1.6 1.6 L-6 0 L-1.6 -1.6 Z" fill="#F2C94C" />
      </g>
    </svg>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap');

* { box-sizing: border-box; }

.univa-soon-root {
  position: relative;
  width: 100%;
  min-height: 100vh;
  overflow: hidden;
  font-family: 'Inter', sans-serif;
  background: #2A0E4A;
  -webkit-font-smoothing: antialiased;
}

a:focus-visible, button:focus-visible {
  outline: 2px solid #F2C94C;
  outline-offset: 3px;
}

/* ---------- Background ---------- */
.bg-layer {
  position: absolute;
  inset: 0;
  z-index: 0;
  background: linear-gradient(160deg, #3B1361 0%, #2A0E4A 55%, #1C0832 100%);
}

.bg-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(60px);
  opacity: 0.35;
}
.bg-glow-top {
  width: 70vmax; height: 70vmax;
  top: -30vmax; left: 50%;
  transform: translateX(-50%);
  background: radial-gradient(circle, rgba(212,175,55,0.35) 0%, rgba(59,19,97,0) 65%);
}
.bg-glow-bottom {
  width: 60vmax; height: 60vmax;
  bottom: -30vmax; left: 20%;
  background: radial-gradient(circle, rgba(242,201,76,0.18) 0%, rgba(59,19,97,0) 65%);
}

.bg-rings { position: absolute; inset: 0; }
.bg-ring {
  position: absolute;
  border-radius: 50%;
  border: 1px solid rgba(212, 175, 55, 0.16);
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
}
.r1 { width: 64vmax; height: 64vmax; animation: slowSpin 90s linear infinite; }
.r2 { width: 44vmax; height: 44vmax; border-color: rgba(242,201,76,0.22); animation: slowSpin 70s linear infinite reverse; }
.r3 { width: 26vmax; height: 26vmax; border-color: rgba(242,201,76,0.3); animation: slowSpin 50s linear infinite; }
@keyframes slowSpin {
  from { transform: translate(-50%, -50%) rotate(0deg); }
  to { transform: translate(-50%, -50%) rotate(360deg); }
}

.particles { position: absolute; inset: 0; overflow: hidden; }
.particle {
  position: absolute;
  bottom: -10px;
  width: 3px; height: 3px;
  border-radius: 50%;
  background: #F2C94C;
  opacity: 0;
  animation: floatUp 9s ease-in infinite;
}
.particle.p0 { width: 2px; height: 2px; }
.particle.p1 { width: 4px; height: 4px; background: #D4AF37; }
.particle.p2 { width: 2.5px; height: 2.5px; }
.particle.p3 { width: 3.5px; height: 3.5px; background: #FFE9A8; }
.particle.p4 { width: 2px; height: 2px; }
.particle.p5 { width: 3px; height: 3px; background: #D4AF37; }
@keyframes floatUp {
  0% { transform: translateY(0) translateX(0); opacity: 0; }
  10% { opacity: 0.8; }
  90% { opacity: 0.4; }
  100% { transform: translateY(-110vh) translateX(20px); opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .bg-ring, .particle { animation: none; }
}

/* ---------- Content layout ---------- */
.soon-content {
  position: relative;
  z-index: 1;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  padding: 28px 20px 32px;
  text-align: center;
  color: #fff;
}

.soon-top { padding-top: 8px; }
.launch-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 11.5px;
  letter-spacing: 2px;
  text-transform: uppercase;
  font-weight: 600;
  color: #F2DFA8;
  border: 1px solid rgba(242, 201, 76, 0.4);
  padding: 8px 16px;
  border-radius: 20px;
  backdrop-filter: blur(4px);
  background: rgba(212, 175, 55, 0.08);
}
.pulse-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #F2C94C;
  animation: pulse 2s infinite;
}
@keyframes pulse {
  0% { box-shadow: 0 0 0 0 rgba(242, 201, 76, 0.5); }
  70% { box-shadow: 0 0 0 8px rgba(242, 201, 76, 0); }
  100% { box-shadow: 0 0 0 0 rgba(242, 201, 76, 0); }
}

.soon-center {
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 480px;
  margin: 0 auto;
}
.univa-mark { margin-bottom: 6px; filter: drop-shadow(0 4px 16px rgba(212,175,55,0.35)); }
.soon-logo {
  font-family: 'Playfair Display', serif;
  font-weight: 700;
  font-size: 50px;
  letter-spacing: 6px;
  margin: 6px 0 0;
  background: linear-gradient(135deg, #F2C94C, #D4AF37 55%, #B6892A);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.soon-tagline {
  font-size: 14px;
  letter-spacing: 1px;
  color: #F2C94C;
  margin-top: 10px;
  font-weight: 500;
}
.soon-divider {
  width: 40px;
  height: 1px;
  background: rgba(242, 201, 76, 0.5);
  margin: 22px 0;
}
.soon-sub {
  font-size: 14px;
  line-height: 1.7;
  color: rgba(255,255,255,0.75);
  max-width: 360px;
}

.soon-bottom {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
}
.social-row {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: center;
}
.social-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  color: #3B1361;
  background: linear-gradient(135deg, #F2C94C, #D4AF37);
  font-size: 13px;
  font-weight: 600;
  padding: 12px 20px;
  border-radius: 24px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  box-shadow: 0 6px 18px rgba(212, 175, 55, 0.3);
}
.social-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 22px rgba(212, 175, 55, 0.4);
}
.soon-footer {
  font-size: 11px;
  color: rgba(255,255,255,0.4);
  letter-spacing: 0.3px;
}

@media (min-width: 640px) {
  .univa-mark { width: 100px; height: 78px; }
  .soon-logo { font-size: 70px; letter-spacing: 9px; }
  .soon-tagline { font-size: 16px; }
  .soon-sub { font-size: 15px; }
  .soon-content { padding: 40px 20px 48px; }
}
`;
