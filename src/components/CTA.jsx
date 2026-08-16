import { Link } from "react-router-dom";

function CTA() {
  return (
    <section className="bg-slate-950 px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl">

        <div className="relative overflow-hidden rounded-[2rem] border border-emerald-400/20 bg-emerald-500 px-8 py-16 sm:px-12 sm:py-20 lg:px-16">

          {/* Decorative glow */}
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/20 blur-3xl" />

          <div className="relative z-10 max-w-3xl">

            <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-950/60">
              Let's Work Together
            </p>

            <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Looking for a reliable trading partner?
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-900/70">
              Tell us what you need. Our team can help you source quality
              products and develop a dependable supply solution for your
              business.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <Link
                to="/contact"
                className="rounded-full bg-slate-950 px-7 py-3.5 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-slate-800"
              >
                Request a Quote
              </Link>

              <Link
                to="/products"
                className="rounded-full border border-slate-950/20 px-7 py-3.5 text-sm font-bold text-slate-950 transition hover:-translate-y-1 hover:bg-white/20"
              >
                Explore Products
              </Link>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default CTA;