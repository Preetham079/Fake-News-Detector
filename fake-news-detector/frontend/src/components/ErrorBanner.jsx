// ErrorBanner.jsx — Shows error messages
import React from "react";

function ErrorBanner({ message }) {
  if (!message) return null;

  return (
    <div className="mt-4 animate-fade-in flex items-start gap-3 border-2 border-red-400 bg-red-50 rounded-sm px-4 py-3">
      <span className="text-accent text-lg leading-none mt-0.5">⚠</span>
      <p className="text-sm font-body text-red-700">{message}</p>
    </div>
  );
}

export default ErrorBanner;
