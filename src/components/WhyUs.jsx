function WhyUs() {
  const reasons = [
    {
      number: "01",
      title: "Reliable Sourcing",
      description:
        "We connect buyers with dependable suppliers and carefully selected products across international markets.",
    },
    {
      number: "02",
      title: "Quality Focus",
      description:
        "We prioritize product quality, consistency and proper handling throughout the supply process.",
    },
    {
      number: "03",
      title: "Secure Storage",
      description:
        "Our warehousing approach supports safe storage and reliable availability, including dedicated capacity for bulk commodities such as sugar.",
    },
    {
      number: "04",
      title: "Global Supply",
      description:
        "From agricultural commodities to healthcare and consumer products, we help move products from trusted sources to the markets that need them.",
    },
  ];

  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">
            Why General Trading
          </p>

          <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Built around trust,
            <br />
            <span className="text-emerald-600">
              supply and reliability.
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            We bring together sourcing, quality, storage and distribution
            to create a dependable trading network for businesses and
            customers across markets.
          </p>
        </div>

        {/* Reasons */}
        <div className="mt-20 grid gap-px overflow-hidden rounded-3xl bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">

          {reasons.map((reason) => (
            <div
              key={reason.number}
              className="bg-white p-8 transition duration-300 hover:bg-slate-50"
            >
              <p className="text-sm font-bold text-emerald-600">
                {reason.number}
              </p>

              <h3 className="mt-8 text-xl font-bold text-slate-900">
                {reason.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-600">
                {reason.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default WhyUs;