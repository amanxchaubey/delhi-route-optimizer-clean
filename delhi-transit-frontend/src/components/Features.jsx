import { createElement } from "react";
import { ArrowUpRight, Clock3, IndianRupee, Map } from "lucide-react";
export default function Features({ onRealTime, onFareCompare, onMetroMap }) {
  const items = [
    {
      title: "Before you leave",
      text: "Check estimated timings and typical crowd levels for your journey.",
      icon: Clock3,
      action: onRealTime,
      label: "Check timings",
    },
    {
      title: "Know your fare",
      text: "Compare estimated metro and bus fares before choosing your route.",
      icon: IndianRupee,
      action: onFareCompare,
      label: "Calculate a fare",
    },
    {
      title: "See the bigger picture",
      text: "Find your line and get familiar with the interchanges along the way.",
      icon: Map,
      action: onMetroMap,
      label: "Open metro map",
    },
  ];
  return (
    <section id="features" className="travel-tools">
      <div className="section-intro">
        <p className="eyebrow">A LITTLE PREPARATION GOES A LONG WAY</p>
        <h2>Good to know before you go.</h2>
      </div>
      <div className="tool-grid">
        {items.map(({ title, text, icon: Icon, action, label }, i) => (
          <article className="travel-tool" key={title}>
            <div className="tool-top">
              {createElement(Icon, { size: 23 })}
              <span>0{i + 1}</span>
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
            <button onClick={action}>
              {label}
              <ArrowUpRight size={17} />
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
