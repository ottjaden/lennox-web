"use client";

import { useState } from "react";
import { formatCHF } from "@/lib/site";

type Menu = readonly {
  category: string;
  items: readonly { name: string; desc: string; price: number }[];
}[];

export function SoleMenu({ menu }: { menu: Menu }) {
  const [active, setActive] = useState(0);
  return (
    <div className="mt-12">
      <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:justify-center [scrollbar-width:none]" role="tablist">
        {menu.map((c, i) => (
          <button
            key={c.category}
            role="tab"
            aria-selected={active === i}
            onClick={() => setActive(i)}
            className={`shrink-0 rounded-full border px-5 py-2.5 text-sm uppercase tracking-[0.15em] transition-colors ${
              active === i ? "border-[#3b2a1e] bg-[#3b2a1e] text-[#f6efe3]" : "border-[#3b2a1e]/20 hover:border-[#3b2a1e]"
            }`}
          >
            {c.category}
          </button>
        ))}
      </div>
      <ul key={active} className="mt-10 space-y-7">
        {menu[active].items.map((item, i) => (
          <li key={item.name} className="animate-rise" style={{ animationDelay: `${i * 60}ms` }}>
            <div className="flex items-baseline gap-3">
              <h3 className="font-playfair text-xl sm:text-2xl">{item.name}</h3>
              <span className="mb-1.5 flex-1 border-b border-dotted border-[#3b2a1e]/30" />
              <span className="font-playfair text-lg text-[#b8532b] sm:text-xl">{formatCHF(item.price)}</span>
            </div>
            <p className="mt-1 text-[15px] text-[#3b2a1e]/65">{item.desc}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
