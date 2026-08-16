function FeaturedProducts() {
  const products = [
    {
      category: "Agriculture",
      name: "Rice & Grains",
      description:
        "Quality agricultural commodities sourced for reliable supply and distribution.",
      icon: "🌾",
    },
    {
      category: "Food & Consumer",
      name: "Sugar & Cooking Oil",
      description:
        "Essential food commodities supplied to businesses and markets.",
      icon: "🛢️",
    },
    {
      category: "Agriculture",
      name: "Fertilizers",
      description:
        "Agricultural inputs supporting farming and food production.",
      icon: "🌱",
    },
    {
      category: "Healthcare",
      name: "Medical Supplies",
      description:
        "Healthcare and medical products sourced through responsible supply channels.",
      icon: "⚕️",
    },
  ];

  return (
    <section className="bg-slate-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">
              What We Trade
            </p>

            <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Products that move
              <br />
              <span className="text-emerald-600">
                markets forward.
              </span>
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              We source and supply essential products across agriculture,
              food, consumer goods and healthcare.
            </p>
          </div>

          <a
            href="/products"
            className="inline-flex w-fit rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-emerald-500 hover:bg-emerald-500 hover:text-white"
          >
            View All Products
          </a>
        </div>

        {/* Product Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <article
              key={product.name}
              className="group rounded-3xl bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Icon */}
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-2xl">
                {product.icon}
              </div>

              {/* Category */}
              <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">
                {product.category}
              </p>

              {/* Product Name */}
              <h3 className="mt-3 text-2xl font-bold text-slate-900">
                {product.name}
              </h3>

              {/* Description */}
              <p className="mt-4 text-sm leading-7 text-slate-600">
                {product.description}
              </p>

              {/* Arrow */}
              <div className="mt-8 text-sm font-semibold text-slate-900 transition group-hover:text-emerald-600">
                Explore →
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default FeaturedProducts;