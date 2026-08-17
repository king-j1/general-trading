import { Link } from "react-router-dom";
import Categories from "../components/Categories";
import FeaturedProducts from "../components/FeaturedProducts";

function Products() {
  return (
    <>
      {/* Sugar Trading Hero */}
      <section className="relative overflow-hidden bg-slate-950 py-32 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://www.credlix.com/_next/image?url=https%3A%2F%2Fblog.credlix.com%2Fwp-content%2Fuploads%2F2025%2F06%2Ftop-10-agricultural-products-exported-from-india.jpg&w=3840&q=75')",
          }}
        />

        <div className="absolute inset-0 bg-slate-950/75" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">
              Our Products
            </p>

            <h1 className="mt-5 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Sugar trading &
              <span className="block text-emerald-400">
                dependable supply.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/70">
              General Trading connects reliable commodity sources with
              businesses and markets requiring consistent sugar supply,
              supported by storage, logistics and distribution.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="rounded-full bg-emerald-500 px-7 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-emerald-400"
              >
                Request Sugar Quote
              </Link>

              <a
                href="#products"
                className="rounded-full border border-white/20 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
              >
                View Products
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Sugar Supply */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:px-8">

          <div className="overflow-hidden rounded-3xl">
            <img
              src="https://images.unsplash.com/photo-1598515213692-5f252f75d3c4?auto=format&fit=crop&w=1400&q=85"
              alt="Sugar commodity supply"
              className="h-full min-h-[420px] w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">
              Sugar Supply
            </p>

            <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              A core part of our
              <span className="block text-emerald-600">
                trading operations.
              </span>
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              We focus on dependable sourcing and supply of sugar for
              businesses, distributors and commercial customers.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 p-6">
                <p className="text-sm font-bold text-emerald-600">
                  01
                </p>
                <h3 className="mt-3 font-bold text-slate-900">
                  Bulk Supply
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Commodity supply designed for commercial requirements.
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-6">
                <p className="text-sm font-bold text-emerald-600">
                  02
                </p>
                <h3 className="mt-3 font-bold text-slate-900">
                  Storage & Logistics
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Coordinated handling, storage and distribution.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Other Categories */}
      <div id="products">
        <Categories />
        <FeaturedProducts />
      </div>
    </>
  );
}

export default Products;