import { useState } from 'react';
import { PRO_CODE, waUrl } from '../constants';
import { CheckIcon, MinusIcon } from './Icons';

export default function PricingSection({ billing, onChangeBilling, onUnlockPro }) {
  const [code, setCode] = useState('');
  const [status, setStatus] = useState({ message: '', className: 'fine' });

  const isMonthly = billing === 'm';
  const buyMessage = `Hi Zorvexa! I want to subscribe to Apexx Pro (${
    isMonthly ? 'monthly' : 'yearly'
  }).`;

  function handleUnlock() {
    const trimmed = code.trim().toUpperCase();
    if (trimmed === PRO_CODE) {
      onUnlockPro();
      setStatus({
        message: 'Pro unlocked. Enjoy unlimited analyses!',
        className: 'fine up',
      });
    } else {
      setStatus({
        message: 'Invalid code. Message us on WhatsApp to get one.',
        className: 'fine dn',
      });
    }
  }

  return (
    <section id="pricing" className="pricing-section">
      <div className="wrap" style={{ textAlign: 'center' }}>
        <div className="tag">PRICING</div>
        <h2 className="rv">
          Free to try. <em>Unlimited to win.</em>
        </h2>
        <p className="lead" style={{ marginInline: 'auto' }}>
          Every serious trader reviews every trade. Pro removes the daily limit so you never skip
          an analysis again.
        </p>

        <div className="tg" role="group" aria-label="Billing">
          <button
            type="button"
            className={isMonthly ? 'on' : ''}
            onClick={() => onChangeBilling('m')}
          >
            Monthly
          </button>
          <button
            type="button"
            className={!isMonthly ? 'on' : ''}
            onClick={() => onChangeBilling('y')}
          >
            Yearly · save 33%
          </button>
        </div>

        <div className="plans pricing-grid" style={{ textAlign: 'left' }}>
          {/* Starter Card — Dark Black + Subtle Blue Border */}
          <div className="pricing-card is-starter">
            <h3 className="pricing-title">Starter</h3>
            <p className="pricing-subtitle">Try Apexx free every single day.</p>

            <div className="pricing-price">
              <span className="pricing-amount">₹0</span>
              <span className="pricing-interval">forever</span>
            </div>

            <a className="pricing-btn is-blue" href="#analyser">
              Try free
            </a>

            <ul className="pricing-features">
              <li>
                <span className="li-ico">
                  <CheckIcon size={15} />
                </span>
                <span>3 trade analyses per day</span>
              </li>
              <li>
                <span className="li-ico">
                  <CheckIcon size={15} />
                </span>
                <span>Risk and position sizing</span>
              </li>
              <li>
                <span className="li-ico">
                  <CheckIcon size={15} />
                </span>
                <span>Plain-language verdict</span>
              </li>
              <li className="x">
                <span className="li-ico">
                  <MinusIcon size={15} />
                </span>
                <span>Unlimited analyses</span>
              </li>
              <li className="x">
                <span className="li-ico">
                  <MinusIcon size={15} />
                </span>
                <span>Alerts and trade journal</span>
              </li>
              <li className="x">
                <span className="li-ico">
                  <MinusIcon size={15} />
                </span>
                <span>Priority support</span>
              </li>
            </ul>
          </div>

          {/* Apexx Pro Card — MOST POPULAR + Warm Orange Top Glow */}
          <div className="pricing-card is-popular">
            <span className="pricing-popular-badge">MOST POPULAR</span>

            <h3 className="pricing-title">Apexx Pro</h3>
            <p className="pricing-subtitle">
              {isMonthly
                ? 'Flexible monthly plan — unlimited analyses.'
                : 'Best value — save 33% every year.'}
            </p>

            <div className="pricing-price">
              <span className="pricing-amount">{isMonthly ? '₹499' : '₹3,999'}</span>
              <span className="pricing-interval">{isMonthly ? 'per month' : 'per year'}</span>
            </div>

            <a
              className="pricing-btn is-orange"
              id="buy"
              href={waUrl(buyMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Apexx Pro
            </a>

            <ul className="pricing-features">
              <li>
                <span className="li-ico">
                  <CheckIcon size={15} />
                </span>
                <span>
                  <b>Unlimited</b> trade analyses
                </span>
              </li>
              <li>
                <span className="li-ico">
                  <CheckIcon size={15} />
                </span>
                <span>Risk and position sizing</span>
              </li>
              <li>
                <span className="li-ico">
                  <CheckIcon size={15} />
                </span>
                <span>Plain-language verdict</span>
              </li>
              <li>
                <span className="li-ico">
                  <CheckIcon size={15} />
                </span>
                <span>Alerts on your levels</span>
              </li>
              <li>
                <span className="li-ico">
                  <CheckIcon size={15} />
                </span>
                <span>Trade journal and review</span>
              </li>
              <li>
                <span className="li-ico">
                  <CheckIcon size={15} />
                </span>
                <span>Priority WhatsApp support</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="code" style={{ marginInline: 'auto' }}>
          <input
            id="cd"
            placeholder="Have a Pro code?"
            aria-label="Pro code"
            autoComplete="off"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleUnlock();
            }}
          />
          <button className="btn o sm" id="ap" type="button" onClick={handleUnlock}>
            Unlock
          </button>
        </div>
        <p className={status.className} id="cm">
          {status.message}
        </p>
      </div>
    </section>
  );
}
