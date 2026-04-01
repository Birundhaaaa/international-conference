import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Cpu } from "lucide-react";

const navItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Call for Papers", path: "/call-for-papers" },
  { label: "Submission", path: "/submission" },
  { label: "Publications", path: "/publications" },
  { label: "Important Dates", path: "/important-dates" },
  { label: "Committees", path: "/committees" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="nav-glass fixed left-0 right-0 top-0 z-50">
      <div className="section-container flex h-16 items-center justify-between gap-2">
        <Link to="/" className="flex min-w-0 items-center gap-1.5 font-display text-sm font-bold text-foreground sm:gap-2 sm:text-lg">
          <Cpu className="h-7 w-7 shrink-0 text-primary sm:h-10 sm:w-10" />
          <span className="truncate">
            ICICDT <span className="text-primary">2026</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`rounded-lg px-3 py-2 text-base font-medium transition-colors ${
                location.pathname === item.path
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <button onClick={() => setOpen(!open)} className="p-1.5 text-foreground lg:hidden" aria-label="Toggle menu">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background/95 backdrop-blur-xl lg:hidden">
          <div className="section-container flex flex-col gap-1 py-4">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-4 py-3 text-base font-medium transition-colors ${
                  location.pathname === item.path
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;