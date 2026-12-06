"use client";

import { useState } from "react";

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="relative bg-black px-4 py-2 text-center text-xs text-white">
      Sign up and get 20% off to your first order.{" "}
      <a href="#" className="underline">Sign Up Now</a>
      <button
        onClick={() => setVisible(false)}
        className="absolute right-4 top-1/2 -translate-y-1/2"
        aria-label="Close"
      >
        ✕
      </button>
    </div>
  );
}