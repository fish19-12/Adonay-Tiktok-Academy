import { Link } from "react-router-dom";

import logo from "../../assets/images/logo.jpg";

export default function Navbar() {
  return (
    <nav className="fixed left-0 top-0 z-[100] w-full px-4 pt-4 sm:px-5">
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between rounded-2xl border border-slate-200/80 bg-white/95 px-4 shadow-[0_10px_35px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:px-6">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <img
            src={logo}
            alt="አዶናይ ቲክቶክ አካዳሚ"
            width="44"
            height="44"
            className="h-10 w-10 rounded-xl border border-slate-200 object-cover"
          />
          <span>
            <span className="block text-xs font-black uppercase tracking-[0.12em] text-slate-900">
              Adonay
            </span>
            <span className="mt-0.5 block text-[8px] font-extrabold uppercase tracking-[0.18em] text-violet-600">
              TikTok Academy
            </span>
          </span>
        </Link>

      </div>
    </nav>
  );
}
