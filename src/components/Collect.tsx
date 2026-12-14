import { collectSteps } from "@/content/site";

export function Collect() {
  return (
    <section id="collect" className="section collect">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Collecting</p>
          <h2 className="display">
            How to <em>collect a work</em>
          </h2>
        </div>
        <ol className="steps" data-reveal>
          {collectSteps.map((s) => (
            <li key={s.n} className="step">
              <span className="step__n">{s.n}</span>
              <h3>{s.title}</h3>
              <p className="muted small">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
