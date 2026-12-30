import { FAQS, waUrl } from '../constants';
import { WhatsAppIcon } from './Icons';

export default function FaqSection() {
  return (
    <section className="band" id="faq">
      <div className="wrap">
        <div className="tag">DOUBTS?</div>
        <h2>
          Quick <em>answers</em>
        </h2>
        {FAQS.map((item) => (
          <details key={item.question}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
        <div className="cta">
          <a
            className="btn wa"
            href={waUrl('Hi Zorvexa! I have a doubt about Apexx TradeAnalyser.')}
            target="_blank"
            rel="noopener"
          >
            <WhatsAppIcon size={18} />
            <span>Ask your doubt on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
