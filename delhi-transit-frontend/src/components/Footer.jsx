import { useState } from "react";
export default function Footer({ onLinkClick }) {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  async function subscribe(event) {
    event.preventDefault();
    setPending(true);
    setMessage("");
    try {
      const base =
        import.meta.env.VITE_API_URL ||
        "https://delhi-route-optimizer-clean.onrender.com";
      const response = await fetch(base + "/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();
      setMessage(
        data.message ||
          (response.ok
            ? "Thanks for subscribing."
            : "Could not subscribe. Please try again."),
      );
      if (response.ok) setEmail("");
    } catch {
      setMessage("Could not reach the server. Please try again.");
    } finally {
      setPending(false);
    }
  }
  return (
    <footer className="site-footer">
      <div className="page-width">
        <div className="footer-grid">
          <div>
            <h3>Delhi Route</h3>
            <p>
              A practical guide to getting around Delhi by metro and bus. Built
              for the journeys you take every day.
            </p>
          </div>
          <div>
            <h4>Plan your journey</h4>
            {["Metro Map", "Fare Calculator", "Metro Timings"].map((link) => (
              <button key={link} onClick={() => onLinkClick(link)}>
                {link}
              </button>
            ))}
          </div>
          <div>
            <h4>From the operators</h4>
            {[
              "DMRC Official Site",
              "DTC Bus Services",
              "Cluster Bus Services",
            ].map((link) => (
              <button key={link} onClick={() => onLinkClick(link)}>
                {link}
              </button>
            ))}
          </div>
        </div>
        <form className="newsletter" onSubmit={subscribe}>
          <label htmlFor="newsletter-email">
            Occasional route updates, in your inbox.
          </label>
          <div>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
            />
            <button disabled={pending}>
              {pending ? "Subscribing…" : "Subscribe"}
            </button>
          </div>
          <p role="status">{message}</p>
        </form>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Delhi Route Optimizer</span>
          <span>
            Independent journey planner. Timings and fares are estimates.
          </span>
        </div>
      </div>
    </footer>
  );
}
