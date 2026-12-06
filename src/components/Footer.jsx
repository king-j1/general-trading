function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Company */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <img
                src="/src/assets/images/GHASU.jpeg"
                alt="GHASU GHANA LIMITED"
                className="h-14 w-14 rounded-full bg-white object-contain"
              />

              <span className="text-xl font-bold tracking-wide">
                GHASU GHANA LIMITED
              </span>
            </div>

            <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">
              A trusted trading and supply company connecting reliable products,
              suppliers and markets across international markets.
            </p>

            <p className="mt-6 text-sm text-slate-500">
              Global Trading & Supply
            </p>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Company
            </h3>

            <ul className="mt-5 space-y-3 text-sm text-slate-400">
              <li>
                <a href="#" className="transition hover:text-emerald-400">
                  About Us
                </a>
              </li>

              <li>
                <a href="#" className="transition hover:text-emerald-400">
                  Products
                </a>
              </li>

              <li>
                <a href="#" className="transition hover:text-emerald-400">
                  Infrastructure
                </a>
              </li>

              <li>
                <a href="#" className="transition hover:text-emerald-400">
                  Healthcare
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h3>

            <ul className="mt-5 space-y-3 text-sm text-slate-400">
              <li>No.04 Gowa Closed, Roman Ridge,Accra</li>

              <li>
                <a
                  href="mailto:info@generaltrading.com"
                  className="transition hover:text-emerald-400"
                >
                  info@generaltrading.com
                </a>
              </li>

              <li>
                <a
                  href="tel:+233504464653"
                  className="transition hover:text-emerald-400"
                >
                 +233 50 446 4653
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 border-t border-slate-800 pt-8">
          <div className="flex flex-col justify-between gap-4 text-sm text-slate-500 sm:flex-row">
            <p>
              © {new Date().getFullYear()} GHASU GHANA LIMITED. All rights
              reserved.Design by Vasco
            </p>

            <p>Global Trading & Supply</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
