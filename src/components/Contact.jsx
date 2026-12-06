function Contact() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid gap-16 lg:grid-cols-2">

          {/* Left Side */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">
              Get In Touch
            </p>

            <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Let's do
              <br />
              <span className="text-emerald-600">
                business together.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Whether you are looking for products, supply partnerships,
              bulk commodities or healthcare supplies, our team is ready
              to discuss your requirements.
            </p>

            {/* Contact Information */}
            <div className="mt-10 space-y-6">

              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                  Email
                </p>

                <p className="mt-1 text-lg font-semibold text-slate-900">
                  info@generaltrading.com
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                  Phone
                </p>

                <p className="mt-1 text-lg font-semibold text-slate-900">
                  +233 50 446 4653
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                  Location
                </p>

                <p className="mt-1 text-lg font-semibold text-slate-900">
                  Accra, Ghana
                </p>
              </div>

            </div>
          </div>

          {/* Form */}
          <div className="rounded-3xl bg-slate-950 p-8 shadow-xl sm:p-10">

            <h3 className="text-2xl font-bold text-white">
              Request a Quote
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Tell us what you need and our team will get back to you.
            </p>

            <form className="mt-8 space-y-5">

              <div>
                <label className="text-sm font-medium text-slate-300">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Your name"
                  className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-300">
                  Email
                </label>

                <input
                  type="email"
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-300">
                  Product / Service
                </label>

                <select
                  className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-emerald-500"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select a category
                  </option>

                  <option>Agriculture</option>
                  <option>Food & Consumer</option>
                  <option>Healthcare</option>
                  <option>Bulk Commodities</option>
                  <option>Logistics & Supply</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-slate-300">
                  Message
                </label>

                <textarea
                  rows="5"
                  placeholder="Tell us about your requirements..."
                  className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-emerald-500"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-white transition hover:bg-emerald-400"
              >
                Request a Quote
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;