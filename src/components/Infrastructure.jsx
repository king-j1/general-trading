function Infrastructure() {
  return (
    <section className="bg-slate-950 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Left Content */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">
              Our Infrastructure
            </p>

            <h2 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Built to store.
              <br />
              <span className="text-emerald-400">
                Ready to supply.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              Reliable trading requires more than sourcing products.
              Our infrastructure strategy is built around secure storage,
              efficient handling and dependable distribution.
            </p>

            {/* Features */}
            <div className="mt-10 space-y-6">

              <div className="flex gap-4">
                <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
                  ✓
                </div>

                <div>
                  <h3 className="font-semibold text-white">
                    Bulk Commodity Storage
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-slate-400">
                    Storage capacity designed to support commodities such
                    as sugar and other bulk products.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
                  ✓
                </div>

                <div>
                  <h3 className="font-semibold text-white">
                    Inventory Management
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-slate-400">
                    Organized inventory processes help maintain product
                    availability and supply consistency.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
                  ✓
                </div>

                <div>
                  <h3 className="font-semibold text-white">
                    Distribution & Logistics
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-slate-400">
                    Coordinated movement of products from storage to
                    customers and distribution points.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Image */}
          <div className="relative">

            <div
              className="aspect-[4/5] overflow-hidden rounded-3xl bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://media.istockphoto.com/id/990083620/photo/forklift-handling-sugar-bags-for-stuffing-into-container-for-export.jpg?s=2048x2048&w=is&k=20&c=tpiL0cakmMccRdg-p2W8VEyJMzn3L5PvIzp9rRwulM0=')",
              }}
            />

            {/* Floating Card */}
            <div className="absolute -bottom-8 -left-6 max-w-xs rounded-2xl bg-white p-6 shadow-2xl sm:-left-10">
              <p className="text-sm font-semibold uppercase tracking-widest text-emerald-600">
                Supply Infrastructure
              </p>

              <p className="mt-2 text-lg font-bold text-slate-900">
                Storage. Handling. Distribution.
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Infrastructure;