"use client";

import { useState } from "react";

export default function MobileMenu(){
    const [acik, setAcik] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setAcik(!acik)}
        aria-expanded={acik}
        aria-label={acik ? "Menüyü kapat" : "Menüyü aç"}
        className="rounded-md p-2 text-2xl leading-none hover:bg-zemin"
      >
        {acik ? "✕" : "☰"}
      </button>
    </div>
  );
}
    