import { FaQuoteLeft, FaStar } from 'react-icons/fa';

const reviews = [
  {
    title: 'A smooth home-buying experience',
    review: 'The team understood our needs, arranged useful viewings, and supported us throughout the buying process. We felt informed at every step.',
    date: 'November 18, 2026',
    name: 'John Anderson',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=160&h=160&fit=crop&crop=faces',
  },
  {
    title: 'Professional and responsive service',
    review: 'They kept us updated, answered every question, and helped us find the right property without pressure. I would gladly recommend their service.',
    date: 'October 30, 2026',
    name: 'Sarah Mitchell',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=160&h=160&fit=crop&crop=faces',
  },
  {
    title: 'Great support for a first-time buyer',
    review: 'Buying our first home felt much less daunting with clear guidance and patient answers from the team. The whole process was straightforward.',
    date: 'October 12, 2026',
    name: 'Emily Davis',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=160&h=160&fit=crop&crop=faces',
  },
//   {
//     title: 'Helpful advice for property investors',
//     review: 'The team explained the options clearly and helped us compare properties. Their practical advice made it easier to decide on our next investment.',
//     date: 'September 24, 2026',
//     name: 'Michael Chen',
//     avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=160&h=160&fit=crop&crop=faces',
//   },
];

export default function Review({ compact = false }) {
  return (
    <section className={compact ? 'bg-gray-50 py-12' : 'min-h-screen bg-gray-50'}>
      {!compact && (
        <header className="bg-sky-950 px-4 py-16 text-center text-white sm:py-20">
          <h1 className="text-4xl font-bold sm:text-5xl">Client Reviews</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100">
            Read about our clients' experiences buying, selling, and renting properties.
          </p>
        </header>
      )}

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Client reviews">
        {compact && (
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Client Reviews</h2>
            <p className="mt-3 text-gray-600">See what our clients say about their experience.</p>
          </div>
        )}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((item) => (
            <article key={item.name} className="flex flex-col rounded-xl bg-white p-6 shadow-md">
              <div className="flex items-start justify-between">
                <FaQuoteLeft aria-hidden="true" className="text-2xl text-orange-500" />
                <div className="flex gap-1 text-amber-400" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }, (_, index) => (
                    <FaStar key={index} aria-hidden="true" />
                  ))}
                </div>
              </div>

              <h2 className="mt-5 text-xl font-bold text-gray-900">{item.title}</h2>
              <p className="mt-3 flex-1 leading-7 text-gray-600">{item.review}</p>
              <time className="mt-5 text-sm text-gray-500">{item.date}</time>

              <div className="mt-5 flex items-center gap-3 border-t border-gray-100 pt-5">
                <img
                  src={item.avatar}
                  alt=""
                  className="h-12 w-12 rounded-full object-cover"
                />
                <p className="font-semibold text-gray-900">{item.name}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}