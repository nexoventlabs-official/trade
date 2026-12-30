import { YOUTUBE_URL, waUrl } from '../constants';
import { WhatsAppIcon, YouTubeIcon } from './Icons';

export default function FinalCtaSection() {
  return (
    <section className="final">
      <div className="wrap">
        <div className="tag">JOIN US</div>
        <h2 className="rv">
          Be here from <em>day one.</em>
        </h2>
        <p className="lead rv" style={{ marginInline: 'auto' }}>
          Get early access and follow the channel for market breakdowns, product updates and
          trader education.
        </p>
        <div className="cta">
          <a
            className="btn wa"
            href={waUrl('Hi Zorvexa! I want early access to Apexx TradeAnalyser.')}
            target="_blank"
            rel="noopener"
          >
            <WhatsAppIcon size={18} />
            <span>Get early access</span>
          </a>
          <a className="btn yt" href={YOUTUBE_URL} target="_blank" rel="noopener">
            <YouTubeIcon size={18} />
            <span>Subscribe</span>
          </a>
        </div>
      </div>
    </section>
  );
}

