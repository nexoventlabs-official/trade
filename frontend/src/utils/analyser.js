export function calculateTrade({ symbol, direction, entry, stopLoss, target, account, riskPct, trend }) {
  const en = +entry;
  const sl = +stopLoss;
  const tp = +target;
  const ac = +account;
  const rk = +riskPct;
  const isLong = direction === 'L';
  const warnings = [];

  if (!(en > 0 && sl > 0 && tp > 0 && ac > 0 && rk > 0)) {
    return { err: 'Please fill every number with a positive value.' };
  }

  if ((isLong && !(sl < en && tp > en)) || (!isLong && !(sl > en && tp < en))) {
    return {
      err: isLong
        ? 'For a long, the stop must be below entry and the target above.'
        : 'For a short, the stop must be above entry and the target below.',
    };
  }

  const rs = Math.abs(en - sl);
  const rw = Math.abs(tp - en);
  const rr = rw / rs;
  const loss = (ac * rk) / 100;
  const sz = Math.floor(loss / rs);
  const gain = sz * rw;
  const be = 1 / (1 + rr);

  let s = (Math.min(rr, 3) / 3) * 50;
  const al = (isLong && trend === 'U') || (!isLong && trend === 'D');
  const ag = (isLong && trend === 'D') || (!isLong && trend === 'U');
  s += al ? 25 : ag ? 0 : 12;
  s += rk <= 1 ? 25 : rk <= 2 ? 15 : 5;
  s = Math.round(s);

  if (rr < 1.5) {
    warnings.push('Reward-to-risk is under 1.5. Move the target out or tighten the stop.');
  }
  if (ag) {
    warnings.push('This trade fights the trend. Reduce size or wait for confirmation.');
  }
  if (rk > 2) {
    warnings.push('Risking over 2% per trade can hurt fast. Consider 1%.');
  }
  if (!warnings.length) {
    warnings.push(
      `Plan is clean: good reward-to-risk, controlled risk${al ? ' and trend alignment.' : '.'}`
    );
  }

  const verdict = s >= 75 ? 'Strong setup' : s >= 50 ? 'Decent, tighten it' : 'Weak, rethink it';

  return {
    s,
    vd: verdict,
    rr,
    sz,
    loss,
    gain,
    be,
    w: warnings,
    al,
    ag,
    L: isLong,
    sy: (symbol || 'Trade').toUpperCase(),
  };
}

export async function getCoachComment(data) {
  try {
    if (window.claude && typeof window.claude.use === 'function') {
      const m = await window.claude.use('sample');
      if (m) {
        const prompt =
          'You are a friendly trading coach. In 2 short sentences, comment on this trade plan for education only. No promises, no financial advice. ' +
          JSON.stringify({
            symbol: data.sy,
            long: data.L,
            score: data.s,
            rewardToRisk: +data.rr.toFixed(2),
            trendAligned: data.al,
            againstTrend: data.ag,
          });
        const r = await Promise.race([
          m(prompt),
          new Promise((_, reject) => setTimeout(reject, 12000)),
        ]);
        if (r && r.text) return r.text;
      }
    }
  } catch {
    // fall through to deterministic coach feedback
  }

  if (data.s >= 75) {
    return 'Coach says: solid plan. Stick to your stop and let the trade work.';
  }
  if (data.s >= 50) {
    return 'Coach says: workable, but improve reward-to-risk or trend alignment before entering.';
  }
  return 'Coach says: this plan needs work. Fix the points above before risking money.';
}

