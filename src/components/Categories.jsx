const categories = [
  {
    number: "01",
    title: "Agriculture",
    description:
      "Agricultural commodities and inputs supporting reliable food production and supply.",
    items: "Rice · Grains · Fertilizer",
  },
  {
    number: "02",
    title: "Food & Consumer",
    description:
      "Essential food and consumer products supplied to businesses and markets.",
    items: "Sugar · Cooking Oil · Essentials",
  },
  {
    number: "03",
    title: "Healthcare",
    description:
      "Healthcare and medical supplies sourced through responsible supply channels.",
    items: "Medical Supplies · Healthcare Products",
  },
  {
    number: "04",
    title: "Supply & Logistics",
    description:
      "Storage, handling and distribution supporting dependable movement of goods.",
    items: "Warehousing · Distribution · Logistics",
  },
];

function Categories() {
  return (
    <section className="bg-slate-950 py-24 text-white sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">
            Our Trading Categories
          </p>

          <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Connecting supply
            <br />
            <span className="text-emerald-400">
              across key markets.
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-white/60">
            General Trading operates across multiple supply categories,
            connecting quality products with businesses and markets that need
            dependable supply.
          </p>
        </div>

        {/* Categories */}
        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-2">

          {categories.map((category) => (
            <article
              key={category.number}
              className="group bg-slate-950 p-8 transition duration-300 hover:bg-slate-900 sm:p-10"
            >
              <div className="flex items-start justify-between">
                <span className="text-sm font-bold text-emerald-400">
                  {category.number}
                </span>

                <span className="text-white/20 transition group-hover:text-emerald-400">
                  ↗
                </span>
              </div>

              <h3 className="mt-12 text-2xl font-bold">
                {category.title}
              </h3>

              <p className="mt-4 max-w-md text-sm leading-7 text-white/55">
                {category.description}
              </p>

              <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-emerald-300/80">
                {category.items}
              </p>
            </article>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Categories;