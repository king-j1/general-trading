import { Link } from "react-router-dom";

function FoodConsumer() {
  return (
    <div className="bg-white">

      {/* Hero */}
      <section className="relative overflow-hidden py-32 text-white">

        {/* Hero Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://plus.unsplash.com/premium_photo-1661902195336-996462e0d1d6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjF8fGZvb2QlMjBmYXJtaW5nfGVufDB8fDB8fHww')",
          }}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-slate-950/70" />

        {/* Hero Content */}
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">

          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">
            Food & Consumer
          </p>

          <h1 className="mt-5 max-w-4xl text-5xl font-bold sm:text-6xl lg:text-7xl">
            Essential products.
            <span className="block text-emerald-400">
              Dependable supply.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/80">
            Supplying essential food and consumer commodities to businesses
            and markets.
          </p>

          <Link
            to="/contact"
            className="mt-9 inline-flex rounded-full bg-emerald-500 px-7 py-3.5 font-bold text-slate-950 transition hover:bg-emerald-400"
          >
            Make an Enquiry
          </Link>

        </div>
      </section>

      {/* Products */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="grid gap-6 md:grid-cols-3">

            {[
              [
                "01",
                "Sugar",
                "Bulk commodity supply and distribution.",
              ],
              [
                "02",
                "Cooking Oil",
                "Essential food products for commercial markets.",
              ],
              [
                "03",
                "Consumer Goods",
                "Selected products sourced for market demand.",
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

export default FoodConsumer;