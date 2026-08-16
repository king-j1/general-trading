function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">

      {/* Background Image */}
     <div
  className="absolute inset-0 bg-cover bg-center"
  style={{
    backgroundImage:
      "url('https://media.istockphoto.com/id/120923537/photo/modern-warehouse-with-shelves-full-of-stacked-goods.jpg?s=2048x2048&w=is&k=20&c=ORCi9PVHG_fEXJOulFLivEuOAS4YCq5OGU34ZurdyMI=')",
  }}
/>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 py-32 lg:px-8">

        <div className="max-w-4xl">

          {/* Small Label */}
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">
            Global Trading & Supply
          </p>

          {/* Main Heading */}
          <h1 className="text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-8xl">
            Global Trade.
            <br />
            <span className="text-emerald-400">
              Trusted Supply.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-200 sm:text-xl">
            Connecting businesses with quality agricultural,
            food, healthcare and consumer products through
            reliable global sourcing and supply.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">

            <a
              href="/products"
              className="rounded-full bg-emerald-500 px-8 py-4 text-center font-semibold text-white transition duration-300 hover:bg-emerald-400"
            >
              Explore Products
            </a>

            <a
              href="/contact"
              className="rounded-full border border-white/40 bg-white/10 px-8 py-4 text-center font-semibold text-white backdrop-blur-sm transition duration-300 hover:bg-white hover:text-black"
            >
              Request a Quote
            </a>

          </div>

        </div>

      </div>

      {/* Bottom Information */}
      <div className="absolute bottom-0 left-0 right-0 z-10 border-t border-white/20 bg-black/20 backdrop-blur-md">

        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/20 sm:grid-cols-3 sm:divide-x sm:divide-y-0">

          <div className="px-6 py-5">
            <p className="text-sm font-semibold text-white">
              Agricultural Products
            </p>
            <p className="mt-1 text-sm text-gray-300">
              Quality commodities & fertilizers
            </p>
          </div>

          <div className="px-6 py-5">
            <p className="text-sm font-semibold text-white">
              Healthcare Supply
            </p>
            <p className="mt-1 text-sm text-gray-300">
              Medical & pharmaceutical products
            </p>
          </div>

          <div className="px-6 py-5">
            <p className="text-sm font-semibold text-white">
              Warehousing & Logistics
            </p>
            <p className="mt-1 text-sm text-gray-300">
              Reliable storage & distribution
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;