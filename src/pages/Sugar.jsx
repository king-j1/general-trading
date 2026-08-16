import { Link } from "react-router-dom";

function Sugar() {
  return (
    <div className="bg-white">

      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 py-32 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://media.istockphoto.com/id/1372946915/photo/chemical-fertilizer.jpg?s=2048x2048&w=is&k=20&c=I-7VggwdFvoXvFp4j4fCF6mn7uEWV2mgo6WMxB3mp-8=)",
          }}
        />

        <div className="absolute inset-0 bg-slate-950/75" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">
            Sugar Trading
          </p>

          <h1 className="mt-5 max-w-4xl text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Reliable sugar supply
            <span className="block text-emerald-400">
              for growing markets.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/70">
            General Trading focuses on dependable sourcing, supply and
            distribution of sugar for commercial customers and markets.
          </p>

          <Link
            to="/contact"
            className="mt-9 inline-flex rounded-full bg-emerald-500 px-7 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-emerald-400"
          >
            Request a Sugar Quote
          </Link>
        </div>
      </section>

      {/* Content */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:px-8">

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">
              Our Focus
            </p>

            <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              A core commodity in our
              <span className="block text-emerald-600">
                trading portfolio.
              </span>
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              We work to connect dependable sources with businesses requiring
              consistent sugar supply, supported by organized logistics,
              storage and distribution.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-3xl bg-slate-50 p-7">
              <span className="text-sm font-bold text-emerald-600">
                01
              </span>
              <h3 className="mt-5 text-xl font-bold text-slate-900">
                Sourcing
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Connecting with dependable commodity suppliers.
              </p>
            </div>

            <div className="rounded-3xl bg-slate-50 p-7">
              <span className="text-sm font-bold text-emerald-600">
                02
              </span>
              <h3 className="mt-5 text-xl font-bold text-slate-900">
                Bulk Supply
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Supporting commercial and distribution requirements.
              </p>
            </div>

            <div className="rounded-3xl bg-slate-50 p-7">
              <span className="text-sm font-bold text-emerald-600">
                03
              </span>
              <h3 className="mt-5 text-xl font-bold text-slate-900">
                Storage
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Secure commodity handling and inventory management.
              </p>
            </div>

            <div className="rounded-3xl bg-slate-50 p-7">
              <span className="text-sm font-bold text-emerald-600">
                04
              </span>
              <h3 className="mt-5 text-xl font-bold text-slate-900">
                Distribution
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Coordinated movement from supply to market.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="bg-emerald-500 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">

            <div>
              <h2 className="text-3xl font-bold text-slate-950 sm:text-4xl">
                Looking for reliable sugar supply?
              </h2>

              <p className="mt-3 text-slate-900/70">
                Talk to General Trading about your requirements.
              </p>
            </div>

            <Link
              to="/contact"
              className="w-fit rounded-full bg-slate-950 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-slate-800"
            >
              Contact Us
            </Link>

          </div>
        </div>
      </section>

    </div>
  );
}

export default Sugar;