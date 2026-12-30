import { FREE_LIMIT, YOUTUBE_URL, waUrl } from '../constants';

export const QUICK_QUESTIONS = [
  'How does the analyser work?',
  'What is Apexx Pro pricing?',
  'How many free analyses do I get?',
  'Explain risk & position sizing',
  'How do I unlock Pro?',
  'Talk on WhatsApp',
];

export function getAssistantReply(rawInput, { pro = false, used = 0 } = {}) {
  const text = rawInput.trim().toLowerCase();
  const left = Math.max(0, FREE_LIMIT - used);

  if (!text) {
    return {
      text: 'Ask me anything about Apexx TradeAnalyser, pricing, risk sizing, or getting started!',
    };
  }

  // Greetings
  if (/^(hi|hello|hey|hii|helo|namaste|good\s*(morning|afternoon|evening))\b/.test(text)) {
    return {
      text: `Hey there! I'm Aria, Zorvexa's AI trade assistant. ${
        pro
          ? 'You have Pro unlocked with unlimited analyses.'
          : `You have ${left} of ${FREE_LIMIT} free trade analyses left today.`
      } How can I help you plan your next trade?`,
      action: { label: 'Try Apexx Analyser', href: '#analyser' },
    };
  }

  // WhatsApp / Contact / Support / Phone
  if (/(whatsapp|contact|phone|number|call|support|reach|human|help desk|message|early access)/.test(text)) {
    return {
      text: 'You can reach the Zorvexa team directly on WhatsApp at +91 89787 27974 for early access, Pro activation, or any doubts.',
      action: {
        label: 'Open WhatsApp',
        href: waUrl('Hi Zorvexa! I have a question about Apexx TradeAnalyser.'),
        external: true,
        whatsapp: true,
      },
    };
  }

  // Pro Code / Unlock / Activate / Subscribe
  if (/(unlock|code|activate|subscribe|upgrade|buy|purchase|payment|pay)/.test(text)) {
    return {
      text: 'To unlock Apexx Pro, tap "Get Apexx Pro" in Pricing and message us on WhatsApp (+91 89787 27974). Once activated, enter your Pro code below the pricing cards to unlock unlimited analyses, alerts, and the trade journal.',
      action: {
        label: 'Message on WhatsApp',
        href: waUrl('Hi Zorvexa! I want to subscribe to Apexx Pro and get my Pro code.'),
        external: true,
        whatsapp: true,
      },
    };
  }

  // Pricing / Plans / Cost
  if (/(price|pricing|cost|plan|fee|₹|499|3999|3,999|monthly|yearly|discount|save|pro\b)/.test(text)) {
    return {
      text: 'Starter is ₹0 forever (3 trade analyses/day, risk sizing & verdict). Apexx Pro is ₹499/month or ₹3,999/year (save 33%) for unlimited analyses, level alerts, trade journal & priority WhatsApp support.',
      action: { label: 'See Pricing', href: '#pricing' },
    };
  }

  // Free limit / daily quota
  if (/(free|limit|daily|reset|left|remaining|quota|trial|count)/.test(text)) {
    return {
      text: pro
        ? 'You already have Apexx Pro active — so you get unlimited analyses with no daily cap!'
        : `You get ${FREE_LIMIT} free trade analyses every day, resetting automatically at midnight. Right now you have ${left} free ${
            left === 1 ? 'analysis' : 'analyses'
          } left today.`,
      action: { label: 'Analyse a trade', href: '#analyser' },
    };
  }

  // Risk / Position sizing / R:R / Breakeven
  if (/(risk|position|size|lot|reward|r:r|rr|ratio|stop\s*loss|target|breakeven|break even|percent|capital|account)/.test(text)) {
    return {
      text: 'Apexx calculates Risk = Account × Risk%, Position Size = Floor(Max Loss ÷ |Entry − Stop|), Reward:Risk = |Target − Entry| ÷ |Entry − Stop|, and your Breakeven Win Rate = 1 ÷ (1 + R:R). Keeping risk at ≤1% and R:R above 1.5 boosts your setup score!',
      action: { label: 'Open Calculator', href: '#analyser' },
    };
  }

  // How the analyser works / Score / Verdict / Symbols
  if (/(how|work|score|verdict|nifty|banknifty|stock|option|crypto|long|short|trend|setup|idea|candle|demo)/.test(text)) {
    return {
      text: 'Enter your Symbol, Direction (Long/Short), Entry, Stop Loss, Target, Market Trend, Account size, and Risk %. Click "Analyse trade" — Apexx scores your setup out of 100 (50% R:R, 25% trend alignment, 25% risk discipline) and gives a plain-language coach verdict.',
      action: { label: 'Go to Analyser', href: '#analyser' },
    };
  }

  // TradingView / Charts / Journal / Alerts
  if (/(tradingview|chart|indicator|drawing|alert|journal|feature|tool)/.test(text)) {
    return {
      text: 'Apexx combines built-in TradingView-style charting, plain-language trade analysis, one-tap position sizing, level alerts, and a trade journal (alerts & journal are included in Apexx Pro).',
      action: { label: 'Explore Features', href: '#features' },
    };
  }

  // Financial advice / SEBI / Guarantee
  if (/(advice|financial|sebi|guarantee|profit|tip|call|signal|safe|accurate|legit|legal)/.test(text)) {
    return {
      text: 'No — Apexx TradeAnalyser is strictly an educational analysis & risk-sizing tool, not financial advice or a signal service. Markets carry risk, and every trading decision is always yours.',
    };
  }

  // Founder / Zorvexa / About
  if (/(founder|who|sai|sreenivas|zorvexa|owner|creator|team|company)/.test(text)) {
    return {
      text: 'Zorvexa was founded by Sai Sreenivas (CEO / Founder) to build sharper, simpler, and more disciplined tools for traders.',
      action: { label: 'Meet the Founder', href: '#founder' },
    };
  }

  // YouTube / Learn / Video
  if (/(youtube|video|channel|learn|education|tutorial|subscribe)/.test(text)) {
    return {
      text: 'Follow Zorvexa on YouTube (@zorvexa.india) for market breakdowns, product updates, and practical trader education.',
      action: { label: 'Visit YouTube', href: YOUTUBE_URL, external: true },
    };
  }

  // Thanks / Bye
  if (/(thank|thanks|thx|awesome|great|nice|cool|bye|ok|okay|got it)/.test(text)) {
    return {
      text: "You're welcome! Wishing you disciplined setups and clean risk management. Ping me anytime or tap WhatsApp (+91 89787 27974) if you need help from the team.",
    };
  }

  // Smart fallback forwarding the user's exact message to WhatsApp
  return {
    text: `Good question about "${rawInput.trim()}". I can help with the Apexx Analyser, risk sizing, pricing, Pro codes, or features — or I can send this straight to our team on WhatsApp (+91 89787 27974).`,
    action: {
      label: 'Ask on WhatsApp',
      href: waUrl(`Hi Zorvexa! ${rawInput.trim()}`),
      external: true,
      whatsapp: true,
    },
  };
}
