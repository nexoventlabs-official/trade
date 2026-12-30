import { useEffect, useRef, useState } from 'react';
import { FREE_LIMIT, formatINR } from '../constants';
import { calculateTrade, getCoachComment } from '../utils/analyser';
import { LockIcon, ZapIcon } from './Icons';
import CandleLoader from './CandleLoader';

export default function AnalyserSection({ pro, used, onConsumeFree, onOpenPaywall }) {
  const [symbol, setSymbol] = useState('NIFTY');
  const [direction, setDirection] = useState('L');
  const [entry, setEntry] = useState('4850');
  const [stopLoss, setStopLoss] = useState('4812');
  const [target, setTarget] = useState('4960');
  const [trend, setTrend] = useState('U');
  const [account, setAccount] = useState('100000');
  const [riskPct, setRiskPct] = useState('1');

  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [runId, setRunId] = useState(0);
  const [displayScore, setDisplayScore] = useState(0);
  const [dashOffset, setDashOffset] = useState(157);
  const [coachText, setCoachText] = useState('');
  const [remainingAfterRun, setRemainingAfterRun] = useState(null);
  const [isAnalysing, setIsAnalysing] = useState(false);

  const paywallTimerRef = useRef(null);
  const analyseTimerRef = useRef(null);
  const activeRunRef = useRef(0);

  useEffect(() => {
    return () => {
      if (paywallTimerRef.current) clearTimeout(paywallTimerRef.current);
      if (analyseTimerRef.current) clearTimeout(analyseTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!result) return;

    setDashOffset(157);
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setDashOffset(157 - (157 * result.s) / 100);
      });
    });

    setDisplayScore(0);
    let current = 0;
    const scoreTimer = setInterval(() => {
      current += 2;
      setDisplayScore(Math.min(current, result.s));
      if (current >= result.s) clearInterval(scoreTimer);
    }, 18);

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      clearInterval(scoreTimer);
    };
  }, [runId, result]);

  const left = Math.max(0, FREE_LIMIT - used);

  async function handleSubmit(e) {
    e.preventDefault();
    if (isAnalysing) return;
    if (!pro && used >= FREE_LIMIT) {
      onOpenPaywall();
      return;
    }

    const d = calculateTrade({
      symbol,
      direction,
      entry,
      stopLoss,
      target,
      account,
      riskPct,
      trend,
    });

    if (d.err) {
      setResult(null);
      setErrorMsg(d.err);
      return;
    }

    setErrorMsg('');
    setIsAnalysing(true);

    let nextUsed = used;
    if (!pro) {
      nextUsed = used + 1;
      onConsumeFree(nextUsed);
    }

    const nextRunId = activeRunRef.current + 1;
    activeRunRef.current = nextRunId;

    const coachPromise = getCoachComment(d);

    if (analyseTimerRef.current) clearTimeout(analyseTimerRef.current);
    await new Promise((resolve) => {
      analyseTimerRef.current = setTimeout(resolve, 1100);
    });

    if (activeRunRef.current !== nextRunId) return;

    setIsAnalysing(false);
    setResult(d);
    setRemainingAfterRun(pro ? null : Math.max(0, FREE_LIMIT - nextUsed));
    setCoachText('Coach is thinking…');
    setRunId(nextRunId);

    const text = await coachPromise;
    if (activeRunRef.current === nextRunId) {
      setCoachText(text);
    }

    if (!pro && nextUsed >= FREE_LIMIT) {
      if (paywallTimerRef.current) clearTimeout(paywallTimerRef.current);
      paywallTimerRef.current = setTimeout(() => {
        onOpenPaywall();
      }, 2500);
    }
  }

  const scoreColor = result
    ? result.s >= 75
      ? '#34D399'
      : result.s >= 50
      ? '#ECA840'
      : '#FB7185'
    : undefined;

  return (
    <section id="analyser">
      <div className="wrap">
        <div className="tag">LIVE DEMO</div>
        <h2>
          Apexx <em>Analyser</em>
        </h2>
        <p className="lead">
          Enter your plan. Get a score, risk-reward, position size and a coach-style verdict.
        </p>
        <div className="an">
          <div className="card" id="fc">
            <div className="meter">
              {!pro && (
                <div className="pips" aria-hidden="true">
                  {Array.from({ length: FREE_LIMIT }).map((_, i) => (
                    <i key={i} className={i < used ? 'u' : ''} />
                  ))}
                </div>
              )}
              <span className={`badge${pro ? ' pro' : ''}`}>
                {pro ? 'PRO · Unlimited' : `${left} free left today`}
              </span>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="f">
                <label htmlFor="sy">Symbol</label>
                <input
                  id="sy"
                  value={symbol}
                  maxLength={14}
                  autoComplete="off"
                  onChange={(e) => setSymbol(e.target.value)}
                />
              </div>

              <div className="f">
                <label>Direction</label>
                <div className="seg" id="dir">
                  <button
                    type="button"
                    className={direction === 'L' ? 'on' : ''}
                    onClick={() => setDirection('L')}
                  >
                    Long
                  </button>
                  <button
                    type="button"
                    className={direction === 'S' ? 'on' : ''}
                    onClick={() => setDirection('S')}
                  >
                    Short
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="en">Entry</label>
                <input
                  id="en"
                  type="number"
                  step="any"
                  inputMode="decimal"
                  value={entry}
                  onChange={(e) => setEntry(e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="sl">Stop loss</label>
                <input
                  id="sl"
                  type="number"
                  step="any"
                  inputMode="decimal"
                  value={stopLoss}
                  onChange={(e) => setStopLoss(e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="tp">Target</label>
                <input
                  id="tp"
                  type="number"
                  step="any"
                  inputMode="decimal"
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="tr">Market trend</label>
                <select id="tr" value={trend} onChange={(e) => setTrend(e.target.value)}>
                  <option value="U">Uptrend</option>
                  <option value="N">Sideways</option>
                  <option value="D">Downtrend</option>
                </select>
              </div>

              <div>
                <label htmlFor="ac">Account (₹)</label>
                <input
                  id="ac"
                  type="number"
                  inputMode="decimal"
                  value={account}
                  onChange={(e) => setAccount(e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="rk">Risk per trade (%)</label>
                <input
                  id="rk"
                  type="number"
                  step="0.1"
                  inputMode="decimal"
                  value={riskPct}
                  onChange={(e) => setRiskPct(e.target.value)}
                />
              </div>

              <div className="f">
                <button
                  className="btn"
                  style={{ width: '100%', opacity: isAnalysing ? 0.8 : 1 }}
                  type="submit"
                  id="go"
                  disabled={isAnalysing}
                >
                  {isAnalysing ? (
                    <span>Analysing trade…</span>
                  ) : !pro && left === 0 ? (
                    <>
                      <LockIcon size={16} />
                      <span>Unlock unlimited</span>
                    </>
                  ) : (
                    <>
                      <ZapIcon size={17} />
                      <span>Analyse trade</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          <div className="card res" id="res" aria-live="polite">
            {isAnalysing ? (
              <CandleLoader
                label={
                  <div className="candle-status">
                    Analysing {symbol ? symbol.toUpperCase() : 'trade'} setup…
                  </div>
                }
              />
            ) : errorMsg ? (
              <div className="empty dn">{errorMsg}</div>
            ) : !result ? (
              <CandleLoader
                label={
                  <div>
                    Your analysis appears here.
                    <br />
                    Fill the plan and tap <b>Analyse trade</b>.
                  </div>
                }
              />
            ) : (
              <div className="pop" key={runId}>
                <svg className="gauge" viewBox="0 0 120 70">
                  <path
                    className="bg"
                    d="M10 62 A50 50 0 0 1 110 62"
                    fill="none"
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                  <path
                    className="fg"
                    d="M10 62 A50 50 0 0 1 110 62"
                    fill="none"
                    strokeWidth="10"
                    strokeLinecap="round"
                    stroke={scoreColor}
                    style={{ strokeDashoffset: dashOffset }}
                  />
                </svg>
                <div className="sc">{displayScore}</div>
                <div className="vd" style={{ color: scoreColor }}>
                  {result.sy} · {result.vd}
                </div>

                <div className="kv">
                  <div>
                    <span>Reward : Risk</span>
                    <b>{result.rr.toFixed(2)} : 1</b>
                  </div>
                  <div>
                    <span>Position size</span>
                    <b>{formatINR(result.sz)} units</b>
                  </div>
                  <div>
                    <span>Max loss</span>
                    <b className="dn">₹{formatINR(Math.round(result.loss))}</b>
                  </div>
                  <div>
                    <span>Potential gain</span>
                    <b className="up">₹{formatINR(Math.round(result.gain))}</b>
                  </div>
                </div>

                <ul className="ins">
                  {result.w.map((warning, idx) => (
                    <li key={idx}>{warning}</li>
                  ))}
                  <li>
                    You need to win about {Math.round(result.be * 100)}% of trades like this to
                    break even.
                  </li>
                </ul>

                <div className="coach">{coachText}</div>

                <p className="fine">
                  Educational only, not financial advice.
                  {pro || remainingAfterRun === null
                    ? ''
                    : ` Free analyses left today: ${remainingAfterRun}.`}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
