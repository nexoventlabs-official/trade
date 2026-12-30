export const WHATSAPP_PHONE = '918978727974';
export const FREE_LIMIT = 3;
export const PRO_CODE = 'ZVX-PRO-2026';
export const YOUTUBE_URL = 'https://www.youtube.com/@zorvexa.india';

export function waUrl(message) {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export function formatINR(value) {
  return value.toLocaleString('en-IN', { maximumFractionDigits: 2 });
}

export const MARQUEE_ITEMS = [
  'Pro charts via TradingView',
  'Trend, support and resistance explained',
  'Position size before you click',
  'Alerts on your levels',
  'Trade journal that shows what to repeat',
];

export const FEATURES = [
  {
    num: '01',
    title: 'Pro charts, built in',
    description: 'TradingView charts, indicators and drawing tools inside Apexx.',
  },
  {
    num: '02',
    title: 'Analysis that explains itself',
    description: 'Trend, levels and the reasoning, in plain language.',
  },
  {
    num: '03',
    title: 'Risk, sized for you',
    description: 'Entry, stop, target and position size in one tap.',
  },
  {
    num: '04',
    title: 'Alerts and journal',
    description: 'Get alerted on your levels and review every trade.',
  },
];

export const FAQS = [
  {
    question: 'What do I get for free?',
    answer:
      'Three trade analyses every day, with risk-reward, position size and a verdict. The counter resets daily.',
  },
  {
    question: 'What changes with Pro?',
    answer: 'No daily limit, plus alerts, the trade journal and priority support.',
  },
  {
    question: 'How do I subscribe?',
    answer:
      'Tap Get Apexx Pro and message us on WhatsApp. We will activate your account and send your Pro code.',
  },
  {
    question: 'Is this financial advice?',
    answer:
      'No. Apexx is an educational analysis tool. Markets carry risk and you make your own decisions.',
  },
];

