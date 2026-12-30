import { useEffect, useState } from 'react';
import { waUrl } from '../constants';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={scrolled ? 'is-scrolled' : ''}>
      <div className="wrap">
        <nav>
          <a href="#top" className="logo">
            ZOR<b>VEXA</b>
          </a>
          <ul>
            <li>
              <a href="#analyser">Analyser</a>
            </li>
            <li>
              <a href="#pricing">Pricing</a>
            </li>
            <li>
              <a href="#faq">FAQ</a>
            </li>
          </ul>
          <a
            className="nav-cta"
            href={waUrl('Hi Zorvexa! I want early access to Apexx TradeAnalyser.')}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Get early access</span>
            <svg
              viewBox="0 0 24 24"
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
          </a>
        </nav>
      </div>
    </header>
  );
}
