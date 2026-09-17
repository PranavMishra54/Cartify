const About = () => {
  return (
    <section className="min-h-screen bg-[#FDFAF4] px-6 py-16 sm:px-10">
      <div className="mx-auto max-w-5xl rounded-3xl bg-[#EFE5E2] p-10 shadow-lg shadow-slate-200/80 sm:p-14">
        <header className="mb-10 space-y-4 text-center">
          <p className="text-sm uppercase tracking-[0.24em] text-orange-600">About Cartify</p>
          <h1 className="text-4xl font-semibold text-slate-950 sm:text-5xl">
            Shopping made effortless for every customer.
          </h1>
          <p className="mx-auto max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
            Cartify is a modern e-commerce experience built to help shoppers discover great products,
            compare deals, and check out quickly with confidence.
          </p>
        </header>

        <div className="grid gap-10 lg:grid-cols-3 lg:gap-8">
          <article className="rounded-3xl border border-slate-200 p-8 shadow-sm shadow-slate-100">
            <h2 className="mb-4 text-2xl font-semibold text-slate-950">Our Mission</h2>
            <p className="text-slate-600 leading-7">
              We make online shopping simple, enjoyable, and secure. Every feature is designed to help
              customers find the right product faster and feel confident about their purchase.
            </p>
          </article>

          <article className="rounded-3xl border border-slate-200 p-8 shadow-sm shadow-slate-100">
            <h2 className="mb-4 text-2xl font-semibold text-slate-950">What We Value</h2>
            <ul className="space-y-3 text-slate-600 leading-7">
              <li>Transparent product discovery and honest pricing.</li>
              <li>Fast, polished interactions across every device.</li>
              <li>Customer-first support and attention to detail.</li>
            </ul>
          </article>

          <article className="rounded-3xl border border-slate-200 p-8 shadow-sm shadow-slate-100">
            <h2 className="mb-4 text-2xl font-semibold text-slate-950">Why Choose Us</h2>
            <p className="text-slate-600 leading-7">
              Cartify is built for shoppers who want a better browsing experience, cleaner product layouts,
              and a faster path from discovery to checkout.
            </p>
          </article>
        </div>

        <div className="mt-12 rounded-3xl bg-slate-50 p-8 sm:p-10">
          <h2 className="text-3xl font-semibold text-slate-950">Built for modern commerce</h2>
          <p className="mt-4 max-w-3xl text-slate-600 leading-8">
            From curated product highlights to thoughtfully arranged collections, Cartify brings
            a polished storefront experience to life. Explore the shop, browse categories, and
            discover quality items tailored for your lifestyle.
          </p>
        </div>
      </div>
    </section>
  )
}

export default About
