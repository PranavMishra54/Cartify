import { useState } from "react";

const FOOTER_LINKS = {
  Shop: ["New Arrivals", "Best Sellers", "Flash Deals", "Gift Cards"],
  Help: ["Track Order", "Returns", "FAQ", "Contact Us"],
  Company: ["About", "Careers", "Press", "Privacy"],
};

export default function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer className="bg-[#12110F] px-[5%] py-16 text-white">
      <div className="mb-14 grid gap-14 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <div className="mb-4 font-serif text-3xl font-black tracking-tight">
            Cart<span className="text-[#C8402A]">ify</span>
          </div>
          <p className="max-w-[260px] text-sm leading-7 text-white/50">
            Your one-stop shop for everything you love. Quality products, unbeatable prices, delivered fast.
          </p>
          <div className="mt-6 flex overflow-hidden rounded-full border border-white/10 bg-white/5">
            <input
              type="email"
              placeholder="Your email for deals…"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border-0 bg-transparent px-4 py-3 text-sm text-white placeholder:text-white/50 focus:outline-none"
            />
            <button className="rounded-full bg-[#C8402A] px-5 py-3 text-[11px] font-semibold uppercase tracking-wide text-white transition hover:opacity-90">
              Subscribe
            </button>
          </div>
        </div>

        {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
          <div key={heading}>
            <h4 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40">
              {heading}
            </h4>
            <ul className="flex list-none flex-col gap-3">
              {links.map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-white/60 transition hover:text-white">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-8">
        <p className="text-sm text-white/35">© 2025 Cartify. All rights reserved.</p>
        <div className="flex gap-3">
          {['𝕏', 'in', 'ig'].map((s) => (
            <div
              key={s}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 text-sm text-white"
            >
              {s}
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
