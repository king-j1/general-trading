function About() {
  return (
    <section className="bg-slate-100 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">

          {/* Heading */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">
              About General Trading
            </p>

            <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Connecting markets.
              <br />
              <span className="text-emerald-600">
                Delivering value.
              </span>
            </h2>
          </div>

          {/* Text */}
          <div>
            <p className="text-lg leading-8 text-slate-700">
              General Trading is a trading and supply company focused on
              connecting reliable sources of essential products with
              businesses, organizations and markets.
            </p>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Our activities span agricultural commodities, food and
              consumer products, healthcare supplies and other trading
              opportunities. Through strong supplier relationships,
              quality-focused sourcing and dependable logistics, we aim to
              make the movement of essential products more efficient.
            </p>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              We believe successful trading is built on trust,
              consistency and long-term relationships.
            </p>

            <div className="mt-10 flex flex-wrap gap-8">

              <div>
                <p className="text-3xl font-bold text-slate-900">
                  Global
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Trading Reach
                </p>
              </div>

              <div>
                <p className="text-3xl font-bold text-slate-900">
                  Reliable
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Supply Network
                </p>
              </div>

              <div>
                <p className="text-3xl font-bold text-slate-900">
                  Trusted
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Relationships
                </p>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default About;