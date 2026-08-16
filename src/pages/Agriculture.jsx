import { Link } from "react-router-dom";

function Agriculture() {
  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-slate-950 py-32 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2000&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-slate-950/70" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">
            Agriculture
          </p>

          <h1 className="mt-5 max-w-4xl text-5xl font-bold sm:text-6xl lg:text-7xl">
            Agricultural products
            <span className="block text-emerald-400">
              that support markets.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/70">
            Reliable sourcing of agricultural commodities and inputs for
            businesses, distributors and farming markets.
          </p>

          <Link
            to="/contact"
            className="mt-9 inline-flex rounded-full bg-emerald-500 px-7 py-3.5 font-bold text-slate-950"
          >
            Make an Enquiry
          </Link>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">
            Agricultural Supply
          </p>

          <h2 className="mt-5 max-w-3xl text-4xl font-bold text-slate-900 sm:text-5xl">
            Connecting quality agricultural products with dependable markets.
          </h2>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              ["01", "Rice & Grains", "Essential agricultural commodities for commercial supply."],
              ["02", "Fertilizers", "Agricultural inputs supporting farming and production."],
              ["03", "Commodity Sourcing", "Reliable connections between suppliers and buyers."],
            ].map(([number, title, text]) => (
              <div key={number} className="rounded-3xl bg-slate-50 p-8">
                <span className="font-bold text-emerald-600">{number}</span>
                <h3 className="mt-6 text-xl font-bold text-slate-900">{title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Agriculture;