import { useEffect, useRef } from 'react';
import { waUrl } from '../constants';

export default function PaywallDialog({ open, billing, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) {
        if (typeof dialog.showModal === 'function') {
          dialog.showModal();
        } else {
          window.location.hash = 'pricing';
        }
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const msg = billing
    ? `Hi Zorvexa! I want to subscribe to Apexx Pro (${
        billing === 'm' ? 'monthly' : 'yearly'
      }).`
    : 'Hi Zorvexa! I want to subscribe to Apexx Pro.';

  return (
    <dialog ref={dialogRef} id="pw" onClose={onClose}>
      <div className="tag">DAILY LIMIT REACHED</div>
      <h3>You’ve used your 3 free analyses</h3>
      <p>
        Go Pro for unlimited analyses, alerts and a trade journal. Your next free analyses
        unlock tomorrow.
      </p>
      <div className="cta">
        <a className="btn" id="pb" href={waUrl(msg)} target="_blank" rel="noopener">
          Get unlimited with Pro
        </a>
        <button className="btn o" id="pc" type="button" onClick={onClose}>
          Maybe later
        </button>
      </div>
    </dialog>
  );
}

