import { useEffect, useRef, useState } from 'react';
import { WHATSAPP_PHONE, YOUTUBE_URL, waUrl } from '../constants';
import { WhatsAppIcon, YouTubeIcon } from './Icons';

export default function Footer() {
  const footerRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setProgress(1);
      return;
    }

    let rafId = 0;
    function update() {
      const el = footerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = (vh - rect.top) / (rect.height + vh * 0.15);
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);
    }

    function onScroll() {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    }

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const scale = 0.72 + progress * 0.3;
  const translateY = (1 - progress) * 56;

  return (
    <footer className="cs-footer" ref={footerRef}>
      <div className="cs-gb-root cs-gb-hero" aria-hidden="true">
        <div className="cs-gb-bloom" />
        <div className="cs-gb-hero-glow">
          <img
            src="/images/hero-gradient.webp"
            alt=""
            className="cs-gb-hero-img"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>

      <div className="cs-footer-inner">
        <div className="cs-footer-top">
          <div className="cs-left-col">
            <p className="cs-brand-line">
              Smart Trade Analysis, Risk Sizing &amp; Plain-Language Verdicts for Modern Traders
            </p>

            <div className="cs-contact-block">
              <p className="cs-contact-label">Contact us</p>
              <a
                href={waUrl('Hi Zorvexa! I have a question about Apexx TradeAnalyser.')}
                target="_blank"
                rel="noopener noreferrer"
                className="cs-email"
              >
                +91 {WHATSAPP_PHONE.slice(2, 7)} {WHATSAPP_PHONE.slice(7)}
              </a>
            </div>

            <hr className="cs-sep" />

            <div className="cs-socials">
              <a
                href={YOUTUBE_URL}
                className="cs-social-icon"
                aria-label="YouTube"
                target="_blank"
                rel="noopener noreferrer"
              >
                <YouTubeIcon size={20} />
              </a>
              <a
                href={waUrl('Hi Zorvexa! I want early access to Apexx TradeAnalyser.')}
                className="cs-social-icon"
                aria-label="WhatsApp"
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon size={20} />
              </a>
            </div>

            <a
              href={waUrl('Hi Zorvexa! I want early access to Apexx TradeAnalyser.')}
              target="_blank"
              rel="noopener noreferrer"
              className="cs-book-call"
            >
              <span>get early access</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="cs-right-col">
            <p className="cs-cta-label">Ready to analyse smarter</p>
            <h2 className="cs-cta-headline">
              your next trade idea
              <br />
              with confidence
            </h2>
            <p className="cs-cta-tagline">
              Clear score, risk sizing &amp; coach verdict — no guesswork.
            </p>
          </div>
        </div>
      </div>

      <div
        className="cs-big-text"
        aria-hidden="true"
        style={{ transform: `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})` }}
      >
        Let&rsquo;s talk
      </div>

      <div className="cs-bottom">
        <span className="cs-copyright">
          © Zorvexa 2026 | All Rights Reserved. TradingView is a trademark of its respective owner.
        </span>
        <div className="cs-bottom-links">
          <a href="#analyser" className="cs-bottom-link">
            Analyser
          </a>
          <a href="#pricing" className="cs-bottom-link">
            Pricing
          </a>
          <a href="#faq" className="cs-bottom-link">
            FAQ
          </a>
        </div>
      </div>
    </footer>
  );
}
