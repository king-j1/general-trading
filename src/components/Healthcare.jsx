function Healthcare() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Image */}
          <div
            className="aspect-[4/3] overflow-hidden rounded-3xl bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=1400&q=80')",
            }}
          />

          {/* Content */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">
              Healthcare Supply
            </p>

            <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Supporting
              <br />
              <span className="text-emerald-600">
                essential healthcare.
              </span>
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              General Trading is developing reliable supply channels for
              healthcare products and medical supplies, connecting
              responsible suppliers with organizations and markets that
              depend on consistent availability.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">

              <div className="rounded-2xl bg-slate-50 p-6">
                <p className="text-lg font-bold text-slate-900">
                  Medical Supplies
                </p>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Essential medical and healthcare products sourced through
                  responsible supply channels.
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-6">
                <p className="text-lg font-bold text-slate-900">
                  Reliable Supply
                </p>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Building dependable relationships between suppliers,
                  organizations and customers.
                </p>
              </div>

            </div>

            <button className="mt-10 rounded-full bg-slate-900 px-7 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600">
              Discuss Healthcare Supply
            </button>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Healthcare;