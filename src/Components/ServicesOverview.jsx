import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import { servicePages } from '../data/servicePages';

export default function ServicesOverview() {
  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-sky-950 px-4 py-16 text-center text-white sm:py-20">
        <p className="font-semibold uppercase tracking-[0.2em] text-orange-300">Quarter Service</p>
        <h1 className="mt-4 text-4xl font-bold sm:text-5xl">Our Services</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-blue-100">
          Explore how we can help with buying, renting, selling, managing, and valuing a home.
        </p>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8" aria-label="Our services">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(servicePages).map(([slug, service]) => (
            <Link
              key={slug}
              to={`/services/${slug}`}
              className="group overflow-hidden rounded-xl bg-white shadow-md transition-shadow hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <div className="h-56 overflow-hidden">
                <img
                  src={service.image}
                  alt=""
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h2 className="text-xl font-bold text-gray-900 group-hover:text-orange-600">
                  {service.title}
                </h2>
                <p className="mt-3 leading-7 text-gray-600">{service.description}</p>
                <span className="mt-5 inline-flex items-center gap-2 font-semibold text-orange-600">
                  Explore service <FaArrowRight aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
