import { useState } from "react";
import { ArrowUpRight, Menu, X, TrainFront } from "lucide-react";
export default function Header({ onAdminClick, onMetroMapClick }) {
  const [open, setOpen] = useState(false);
  const go = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <header className="site-header">
      <nav className="page-width header-inner" aria-label="Main navigation">
        <button className="brand" onClick={() => go("home")}>
          <span className="brand-mark">
            <TrainFront size={23} />
          </span>
          <span>
            Delhi Route
            <span className="brand-subtitle">METRO & BUS JOURNEY PLANNER</span>
          </span>
        </button>
        <button
          className="menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <div className={`header-links ${open ? "is-open" : ""}`}>
          <button onClick={() => go("route-search")}>Plan a journey</button>
          <button
            onClick={() => {
              setOpen(false);
              onMetroMapClick();
            }}
          >
            Metro map
          </button>
          <button onClick={() => go("transit-network")}>
            Explore the network
          </button>
          <button
            className="account-link"
            onClick={() => {
              setOpen(false);
              onAdminClick();
            }}
          >
            Account <ArrowUpRight size={16} />
          </button>
        </div>
      </nav>
    </header>
  );
}
