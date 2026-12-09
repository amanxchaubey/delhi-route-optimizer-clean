import { useState } from "react";
import { ArrowRight, ArrowDownUp, MapPin, TrainFront } from "lucide-react";
import { searchAll } from "../utils/routeSearch";
export default function Hero({
  from,
  to,
  time,
  setFrom,
  setTo,
  setTime,
  onFindRoute,
  loading,
  searchError,
}) {
  const [active, setActive] = useState(null);
  const suggestions = active
    ? searchAll(active === "from" ? from : to).slice(0, 6)
    : [];
  const field = (id, label, value, setter, placeholder) => (
    <div className="journey-field">
      <label htmlFor={id}>
        <span className={`stop-dot ${id === "to" ? "destination-dot" : ""}`} />
        {label}
      </label>
      <input
        id={id}
        value={value}
        placeholder={placeholder}
        autoComplete="off"
        onChange={(e) => {
          setter(e.target.value);
          setActive(id);
        }}
        onFocus={() => setActive(id)}
        onBlur={(e) => {
          if (!e.currentTarget.parentElement.contains(e.relatedTarget))
            setActive(null);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") setActive(null);
        }}
      />
      {active === id && suggestions.length > 0 && (
        <div
          className="station-suggestions"
          aria-label={`${label} suggestions`}
        >
          {suggestions.map((item) => (
            <button
              type="button"
              key={item.name + item.type}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                setter(item.name);
                setActive(null);
              }}
            >
              <MapPin size={15} />
              <span>{item.name}</span>
              <small>{item.type === "station" ? "Metro" : item.category}</small>
            </button>
          ))}
        </div>
      )}
    </div>
  );
  return (
    <section id="home" className="journey-hero">
      <div className="page-width hero-layout">
        <div className="hero-copy">
          <p className="eyebrow">YOUR CITY. YOUR NEXT STOP.</p>
          <h1>
            A little less rush.
            <br />A better way
            <br />
            <em>through Delhi.</em>
          </h1>
          <p className="hero-description">
            From the everyday commute to a day in Old Delhi. Find your metro
            route, check the fare, and know where to change.
          </p>
          <div className="hero-caption">
            <TrainFront size={18} />
            <span>Delhi Metro & DTC buses</span>
            <span className="caption-rule" />
            <span>Delhi / NCR</span>
          </div>
        </div>
        <form
          id="route-search"
          className="journey-card"
          onSubmit={(e) => {
            e.preventDefault();
            setActive(null);
            onFindRoute({ fastest: true, cheapest: false, lessWalking: true });
          }}
        >
          <div className="planner-heading">
            <span className="eyebrow">LET’S GET YOU THERE</span>
            <span className="planner-number">01 — 02</span>
          </div>
          <h2>Where are you headed?</h2>
          {field(
            "from",
            "From",
            from,
            setFrom,
            "Station, landmark or neighbourhood",
          )}
          <div className="swap-row">
            <button
              type="button"
              className="swap-button"
              aria-label="Swap starting point and destination"
              onClick={() => {
                setFrom(to);
                setTo(from);
                setActive(null);
              }}
            >
              <ArrowDownUp size={16} />
            </button>
          </div>
          {field("to", "To", to, setTo, "Where would you like to go?")}
          <label className="departure-label" htmlFor="departure">
            Departure
          </label>
          <input
            id="departure"
            className="departure-input"
            type="datetime-local"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
          <button
            className="find-journey"
            disabled={loading || !from.trim() || !to.trim()}
            type="submit"
          >
            {loading ? "Finding your route…" : "Find my route"}
            <ArrowRight size={20} />
          </button>
          {searchError && (
            <p className="planner-error" role="alert">
              {searchError}
            </p>
          )}
          <p className="planner-note">
            Search by station or a place you know. Sign in to view your route.
          </p>
        </form>
      </div>
      <div className="hero-strip page-width">
        <span>THE CITY IS CLOSER THAN YOU THINK.</span>
        <a href="#popular-routes">
          A few places to start <ArrowRight size={16} />
        </a>
      </div>
    </section>
  );
}
