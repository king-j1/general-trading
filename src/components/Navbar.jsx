import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

 

  const textColor = "text-white";

  const mobileBg = "bg-slate-950/95";

  return (
    <nav className="fixed left-0 right-0 top-0 z-[9999] bg-slate-950/20 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">

        {/* Logo */}
        <Link
          to="/"
          className={`text-2xl font-bold tracking-tight ${textColor}`}
          onClick={() => {
            setIsOpen(false);
            setProductsOpen(false);
          }}
        >
          GENERAL<span className="text-emerald-500">.</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">

          <Link
            to="/"
            className={`text-sm font-medium transition hover:text-emerald-500 ${textColor}`}
          >
            Home
          </Link>

          <Link
            to="/about"
            className={`text-sm font-medium transition hover:text-emerald-500 ${textColor}`}
          >
            About
          </Link>

          {/* Products Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button
              type="button"
              onClick={() => setProductsOpen(!productsOpen)}
              className={`flex items-center gap-1 text-sm font-medium transition hover:text-emerald-500 ${textColor}`}
            >
              Products
              <span className="text-xs">⌄</span>
            </button>

            {productsOpen && (
              <div className="absolute left-1/2 top-full z-[9999] w-72 -translate-x-1/2 pt-4">

                {/* Glass Dropdown */}
                <div className="overflow-hidden rounded-2xl border border-white/20 bg-slate-950/80 p-2 shadow-2xl backdrop-blur-xl">

                  <Link
                    to="/products"
                    className="block rounded-xl px-4 py-3 transition hover:bg-white/10"
                  >
                    <span className="block text-sm font-semibold text-white">
                      All Products
                    </span>

                    <span className="text-xs text-white/60">
                      View our trading portfolio
                    </span>
                  </Link>

                  <Link
                    to="/products/sugar"
                    className="block rounded-xl px-4 py-3 transition hover:bg-white/10"
                  >
                    <span className="block text-sm font-semibold text-white">
                      Sugar Trading
                    </span>

                    <span className="text-xs text-white/60">
                      Bulk sugar supply
                    </span>
                  </Link>

                  <Link
                    to="/products/agriculture"
                    className="block rounded-xl px-4 py-3 transition hover:bg-white/10"
                  >
                    <span className="block text-sm font-semibold text-white">
                      Agriculture
                    </span>

                    <span className="text-xs text-white/60">
                      Grains and agricultural inputs
                    </span>
                  </Link>

                  <Link
                    to="/products/food-consumer"
                    className="block rounded-xl px-4 py-3 transition hover:bg-white/10"
                  >
                    <span className="block text-sm font-semibold text-white">
                      Food & Consumer
                    </span>

                    <span className="text-xs text-white/60">
                      Essential food commodities
                    </span>
                  </Link>

                  <Link
                    to="/products/healthcare"
                    className="block rounded-xl px-4 py-3 transition hover:bg-white/10"
                  >
                    <span className="block text-sm font-semibold text-white">
                      Healthcare
                    </span>

                    <span className="text-xs text-white/60">
                      Medical supplies
                    </span>
                  </Link>

                </div>
              </div>
            )}
          </div>

          <Link
            to="/contact"
            className={`text-sm font-medium transition hover:text-emerald-500 ${textColor}`}
          >
            Contact
          </Link>

          <Link
            to="/contact"
            className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-400"
          >
            Request a Quote
          </Link>

        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`md:hidden ${textColor}`}
          aria-label="Toggle menu"
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div
          className={`relative z-[9999] mx-4 rounded-2xl p-6 shadow-2xl backdrop-blur-xl ${mobileBg}`}
        >
          <div className="flex flex-col gap-5">

            <Link
              to="/"
              className={textColor}
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>

            <Link
              to="/about"
              className={textColor}
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>

            <Link
              to="/products"
              className={textColor}
              onClick={() => setIsOpen(false)}
            >
              Products
            </Link>

            <Link
              to="/contact"
              className={textColor}
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>

            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="rounded-full bg-emerald-500 px-5 py-3 text-center font-semibold text-white"
            >
              Request a Quote
            </Link>

          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;