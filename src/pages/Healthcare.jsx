import { Link } from "react-router-dom";

function Healthcare() {
  return (
    <div className="bg-white">

      {/* Hero */}
      <section className="relative overflow-hidden py-32 text-white">

        {/* Hero Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://plus.unsplash.com/premium_photo-1661410991860-4cd86e2613e7?w=1400&auto=format&fit=crop&q=75&ixlib=rb-4.1.0')",
          }}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-slate-950/70" />

        {/* Hero Content */}
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">

          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">
            Healthcare
          </p>

          <h1 className="mt-5 max-w-4xl text-5xl font-bold sm:text-6xl lg:text-7xl">
            Healthcare supply
            <span className="block text-emerald-400">
              you can depend on.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/80">
            Responsible sourcing and supply of healthcare and medical products
            through dependable supply channels.
          </p>

          <Link
            to="/contact"
            className="mt-9 inline-flex rounded-full bg-emerald-500 px-7 py-3.5 font-bold text-slate-950 transition hover:bg-emerald-400"
          >
            Make an Enquiry
          </Link>

        </div>
      </section>

      {/* Healthcare Services */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="grid gap-6 md:grid-cols-3">

            {[
              [
                "01",
                "Medical Supplies",
                "Selected healthcare products for commercial requirements.",
              ],
              [
                "02",
                "Reliable Sourcing",
                "Responsible supplier relationships and supply channels.",
              ],
              [
                "03",
                "Distribution",
                "Coordinated movement of products to customers and markets.",
              ],
            ].map(([number, title, text]) => (
              <div
                key={number}
                className="rounded-3xl bg-slate-50 p-8"
              >
                <span className="font-bold text-emerald-600">
                  {number}
                </span>

                <h2 className="mt-6 text-2xl font-bold text-slate-900">
                  {title}
                </h2>

                <p className="mt-3 leading-7 text-slate-600">
                  {text}
                </p>
              </div>
            ))}

          </div>

        </div>
      </section>

    </div>
  );
}

export default Healthcare;