import { ArrowUpRight } from "lucide-react";
import { popularRoutes } from "../data/routesData";
export default function PopularRoutes({ onPlanRoute }) {
  return (
    <section id="popular-routes">
      <div className="section-intro">
        <p className="eyebrow">OUT AND ABOUT</p>
        <h2>Same city. A new destination.</h2>
        <p>A few familiar journeys to get you started.</p>
      </div>
      <div className="destination-grid">
        {popularRoutes.map((route, i) => (
          <article className="destination-card" key={route.id}>
            <div className="destination-image">
              <img src={route.image} alt={route.to} loading="lazy" />
              <span>0{i + 1}</span>
            </div>
            <div className="destination-body">
              <p>
                {route.time} <span>·</span> {route.fare}{" "}
                <small>estimated</small>
              </p>
              <h3>
                {route.from}
                <br />
                <span>to {route.to}</span>
              </h3>
              <button onClick={() => onPlanRoute(route)}>
                Plan this journey
                <ArrowUpRight size={19} />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
