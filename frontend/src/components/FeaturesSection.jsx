import { FEATURES } from '../constants';

export default function FeaturesSection() {
  return (
    <section className="band features-bg" id="features">
      <div className="wrap features-content">
        <div className="tag">FEATURES</div>
        <h2 className="rv">
          Everything in <em>one analyser.</em>
        </h2>
        <div className="grid">
          {FEATURES.map((feat) => (
            <div className="card rv" key={feat.num}>
              <div className="n">{feat.num}</div>
              <h3>{feat.title}</h3>
              <p>{feat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
