import { NavLink } from "react-router-dom";

const appName    = (import.meta.env.VITE_APP_NAME as string) || "ReactBeg";
const appVersion = (import.meta.env.VITE_APP_VERSION as string) || "1.0.0";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 h-20 bg-[#020617]/60 backdrop-blur-xl border-b border-white/[0.08] z-[1000] flex items-center">
      <div className="max-w-[1200px] mx-auto w-full px-6 flex justify-between items-center">

        {/* Brand */}
        <NavLink to="/" className="flex items-center gap-3 transition-transform duration-200 hover:scale-[1.02]">
          <div className="w-10 h-10 bg-gradient-to-br from-[#38bdf8] to-[#818cf8] rounded-xl flex items-center justify-center font-black text-white shadow-[0_4px_12px_rgba(56,189,248,0.3)]">R</div>
          <div className="flex flex-col leading-tight">
            <span className="text-xl font-black text-white tracking-tight">{appName}</span>
            <span className="text-[0.65rem] font-bold text-[#38bdf8] uppercase tracking-widest">v{appVersion}</span>
          </div>
        </NavLink>

        {/* Navigation Links */}
        <ul className="flex items-center gap-2">
          {[
            { to: "/", label: "Dashboard", icon: "🏠" },
            { to: "/posts", label: "Posts", icon: "📝" },
            { to: "/about", label: "About", icon: "ℹ️" },
            { to: "/contact", label: "Contact", icon: "✉️" }
          ].map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all duration-300
                  ${isActive 
                    ? "bg-[#38bdf8]/15 text-[#38bdf8] shadow-[inset_0_0_12px_rgba(56,189,248,0.05)]" 
                    : "text-[#94a3b8] hover:text-white hover:bg-white/5"}`
                }
              >
                <span className="text-base opacity-70">{link.icon}</span>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
