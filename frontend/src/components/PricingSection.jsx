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
    <section id="pricing">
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

        <div className="plans" style={{ textAlign: 'left' }}>
          <div className="card plan">
            <div className="tag">STARTER</div>
            <div className="pr">
              ₹0<small> /forever</small>
            </div>
            <ul>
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
            <a className="btn o" style={{ width: '100%' }} href="#analyser">
              Try free
            </a>
          </div>

          <div className="card plan hot">
            <div className="ribbon">BEST VALUE</div>
            <div className="tag">APEXX PRO</div>
            <div className="pr">
              <span>{isMonthly ? '₹499' : '₹3,999'}</span>
              <small>{isMonthly ? ' /month' : ' /year'}</small>
            </div>
            <ul>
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
            <a
              className="btn"
              style={{ width: '100%' }}
              id="buy"
              href={waUrl(buyMessage)}
              target="_blank"
              rel="noopener"
            >
              Get Apexx Pro
            </a>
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

