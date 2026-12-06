import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/images/GHASU.jpeg";


function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  const textColor = "text-white";
  const mobileBg = "bg-slate-950/95";

  const closeMobileMenu = () => {
    setIsOpen(false);
    setProductsOpen(false);
  };

  return (
    <nav className="fixed left-0 right-0 top-0 z-[9999] bg-slate-950/20 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-3"
          onClick={closeMobileMenu}
        >
          <img
            src={logo}
            alt="GHASU GHANA LIMITED"
            className="h-12 w-12 rounded-full object-contain bg-white"
          />

          <span className="text-lg font-bold tracking-wide text-white sm:text-xl">
            GHASU GHANA LIMITED
          </span>
        </Link>
        {/* ================= DESKTOP NAVIGATION ================= */}
        <div className="hidden items-center gap-8 md:flex">
          <Link
            to="/"
            className="text-sm font-medium text-white transition hover:text-emerald-400"
          >
            Home
          </Link>

          <Link
            to="/about"
            className="text-sm font-medium text-white transition hover:text-emerald-400"
          >
            About
          </Link>

          {/* Desktop Products Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button
              type="button"
              onClick={() => setProductsOpen(!productsOpen)}
              className="flex items-center gap-1 text-sm font-medium text-white transition hover:text-emerald-400"
            >
              Products
              <span className="text-xs">{productsOpen ? "⌃" : "⌄"}</span>
            </button>

            {productsOpen && (
              <div className="absolute left-1/2 top-full z-[9999] w-72 -translate-x-1/2 pt-4">
                <div className="overflow-hidden rounded-2xl border border-white/20 bg-slate-950/90 p-2 shadow-2xl backdrop-blur-xl">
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
            className="text-sm font-medium text-white transition hover:text-emerald-400"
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

        {/* ================= MOBILE BUTTON ================= */}
        <button
          onClick={() => {
            setIsOpen(!isOpen);
            if (isOpen) {
              setProductsOpen(false);
            }
          }}
          className="text-2xl text-white md:hidden"
          aria-label="Toggle menu"
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* ================= MOBILE NAVIGATION ================= */}
      {isOpen && (
        <div
          className={`relative z-[9999] mx-4 mb-4 rounded-2xl p-6 shadow-2xl backdrop-blur-xl ${mobileBg}`}
        >
          <div className="flex flex-col gap-5">
            {/* Home */}
            <Link
              to="/"
              className="text-white transition hover:text-emerald-400"
              onClick={closeMobileMenu}
            >
              Home
            </Link>

            {/* About */}
            <Link
              to="/about"
              className="text-white transition hover:text-emerald-400"
              onClick={closeMobileMenu}
            >
              About
            </Link>

            {/* MOBILE PRODUCTS DROPDOWN */}
            <div>
              <button
                type="button"
                onClick={() => setProductsOpen(!productsOpen)}
                className="flex w-full items-center justify-between text-left text-white transition hover:text-emerald-400"
              >
                <span>Products</span>

                <span className="text-sm">{productsOpen ? "⌃" : "⌄"}</span>
              </button>

              {productsOpen && (
                <div className="mt-3 ml-3 flex flex-col gap-3 border-l border-white/20 pl-4">
                  <Link
                    to="/products"
                    className="text-sm text-white/80 transition hover:text-emerald-400"
                    onClick={closeMobileMenu}
                  >
                    All Products
                  </Link>

                  <Link
                    to="/products/sugar"
                    className="text-sm text-white/80 transition hover:text-emerald-400"
                    onClick={closeMobileMenu}
                  >
                    Sugar Trading
                  </Link>

                  <Link
                    to="/products/agriculture"
                    className="text-sm text-white/80 transition hover:text-emerald-400"
                    onClick={closeMobileMenu}
                  >
                    Agriculture
                  </Link>

                  <Link
                    to="/products/food-consumer"
                    className="text-sm text-white/80 transition hover:text-emerald-400"
                    onClick={closeMobileMenu}
                  >
                    Food & Consumer
                  </Link>

                  <Link
                    to="/products/healthcare"
                    className="text-sm text-white/80 transition hover:text-emerald-400"
                    onClick={closeMobileMenu}
                  >
                    Healthcare
                  </Link>
                </div>
              )}
            </div>

            {/* Contact */}
            <Link
              to="/contact"
              className="text-white transition hover:text-emerald-400"
              onClick={closeMobileMenu}
            >
              Contact
            </Link>

            {/* Quote */}
            <Link
              to="/contact"
              className="rounded-full bg-emerald-500 px-5 py-3 text-center font-semibold text-white transition hover:bg-emerald-400"
              onClick={closeMobileMenu}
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
