import { useEffect, useRef, useState } from 'react';
import { MARQUEE_ITEMS, YOUTUBE_URL } from '../constants';
import { YouTubeIcon } from './Icons';

const CYCLING_WORDS = ['NIFTY', 'Stocks', 'Options', 'Trades'];

const TRUSTED_USERS = [
  { src: '/customers/trusted-0.0pk~k3cl75us.webp', alt: 'Trusted trader 1' },
  { src: '/customers/trusted-1.0lu8ht1g52wp.webp', alt: 'Trusted trader 2' },
  { src: '/customers/trusted-2.0opl4z.wug385.webp', alt: 'Trusted trader 3' },
  { src: '/customers/trusted-3.0tl8omp~qpw9h.webp', alt: 'Trusted trader 4' },
  { src: '/customers/trusted-4.0zz16ds0ynigq.webp', alt: 'Trusted trader 5' },
  { src: '/customers/trusted-5.0dl0h2.2tu3of.webp', alt: 'Trusted trader 6' },
];

function useWordStep() {
  const [step, setStep] = useState(148);

  useEffect(() => {
    const update = () => {
      if (window.matchMedia('(max-width: 390px)').matches) setStep(56);
      else if (window.matchMedia('(max-width: 479.98px)').matches) setStep(68);
      else if (window.matchMedia('(max-width: 809.98px)').matches) setStep(86);
      else if (window.matchMedia('(max-width: 1199.98px)').matches) setStep(124);
      else setStep(148);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return step;
}

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [instantReset, setInstantReset] = useState(false);
  const wordStep = useWordStep();
  const heroRef = useRef(null);
  const stageRef = useRef(null);

  const repeatedItems = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  // Seamless looping word ticker
  useEffect(() => {
    const timer = setInterval(() => {
      setInstantReset(false);
      setWordIndex((prev) => prev + 1);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (wordIndex !== CYCLING_WORDS.length) return;
    const resetTimer = setTimeout(() => {
      setInstantReset(true);
      setWordIndex(0);
    }, 760);
    return () => clearTimeout(resetTimer);
  }, [wordIndex]);

  // CloudSwift scroll-driven parallax / blur / fade out
  useEffect(() => {
    const reduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;
    function update() {
      const heroEl = heroRef.current;
      const stageEl = stageRef.current;
      if (!heroEl || !stageEl) return;
      const rect = heroEl.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -rect.top / Math.max(rect.height, 1)));
      const y = progress * 140;
      const scale = 1 - progress * 0.14;
      const opacity = progress < 0.45 ? 1 - progress * 0.65 : Math.max(0, 1 - (progress - 0.15) * 1.4);
      const blur = Math.min(14, progress * 18);

      stageEl.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      stageEl.style.opacity = opacity.toFixed(3);
      stageEl.style.filter = blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : 'none';
    }

    function onScroll() {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    }

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <>
      <section className="cs-hero" id="hero" ref={heroRef}>
        <div className="cs-gb-root cs-gb-hero" aria-hidden="true">
          <div className="cs-gb-bloom" />
          <div className="cs-gb-hero-glow">
            <img
              src="/images/hero-gradient.webp"
              alt=""
              className="cs-gb-hero-img"
              decoding="async"
            />
          </div>
        </div>
        <div className="cs-right-glow" aria-hidden="true">
          <img
            src="/images/hero-gradient.webp"
            alt=""
            className="cs-right-glow-img"
            decoding="async"
          />
        </div>
        <div className="cs-hero-grid" aria-hidden="true" />

        <div className="cs-hero-stage" ref={stageRef}>
          <div className="cs-hero-inner">
            <div className="cs-headline">
              <div className="tag cs-hero-tag">ZORVEXA PRESENTS</div>

              <h1 className="cs-hero-title">
                <span className="cs-line-clip">
                  <span className="cs-line-mask">Analysing</span>
                </span>
                <span className="sr-only">
                  {' '}
                  NIFTY, Stocks, Options and Trades with Apexx TradeAnalyser
                </span>
              </h1>

              <div className="cs-for-row" style={{ height: wordStep }}>
                <span className="cs-for-text">for</span>
                <div className="cs-ticker" style={{ height: wordStep }}>
                  <div
                    className={`cs-ticker-track${instantReset ? ' is-instant' : ''}`}
                    style={{ transform: `translate3d(0, ${-wordIndex * wordStep}px, 0)` }}
                  >
                    {[...CYCLING_WORDS, CYCLING_WORDS[0]].map((word, idx) => (
                      <span
                        className="cs-ticker-word"
                        key={`${word}-${idx}`}
                        style={{ height: wordStep }}
                      >
                        {word}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <p className="cs-hero-sub">
                Apexx TradeAnalyser turns your trade idea into a clear score, risk plan and
                plain-language verdict in seconds.
              </p>
            </div>
          </div>

          <div className="cs-cta-row">
            <a className="cs-cta-primary" href="#analyser">
              <span>Analyse a trade free</span>
              <span className="cs-cta-arrow" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  width="14"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </a>

            <a
              className="cs-cta-secondary"
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <YouTubeIcon size={17} />
              <span>Subscribe on YouTube</span>
            </a>
          </div>

          <div className="trusted-row">
            <div className="trusted-avatars" aria-hidden="true">
              {TRUSTED_USERS.map((user) => (
                <img
                  key={user.src}
                  src={user.src}
                  alt={user.alt}
                  className="trusted-avatar"
                  loading="eager"
                />
              ))}
            </div>
            <div className="trusted-label">
              <span>Trusted by</span>
              <b>400+ users</b>
            </div>
          </div>
        </div>
      </section>

      <div className="mq cs-hero-mq">
        <div>
          {repeatedItems.map((item, idx) => (
            <span key={idx}>{item}</span>
          ))}
        </div>
      </div>
    </>
  );
}
