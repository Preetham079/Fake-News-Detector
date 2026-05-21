// Header.jsx — Top navigation bar
import React from "react";

function Header() {
  return (
    <header className="border-b-2 border-ink bg-ink text-paper px-6 py-4">
      <div className="max-w-3xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          {/* Simple icon — magnifying glass over a newspaper */}
          <div className="w-9 h-9 bg-accent rounded-sm flex items-center justify-center text-white font-display font-bold text-lg">
            F
          </div>
          <div>
            <h1 className="font-display text-xl font-extrabold leading-none tracking-tight">
              FactCheck
            </h1>
            <p className="text-xs text-paper/60 font-body mt-0.5">
              Fake News Detector
            </p>
          </div>
        </div>

        {/* Badge */}
        <span className="hidden sm:inline-block text-xs font-body bg-paper/10 border border-paper/20 text-paper/70 px-3 py-1 rounded-full">
          Mini Project · NLP
        </span>
      </div>
    </header>
  );
}

export default Header;
