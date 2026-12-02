import { Link, Navigate, useParams } from 'react-router-dom';
import { useSiteData } from './SiteDataContext';
import { defaultLatestNews } from '../data/latestNews';

export default function LatestNewsDetails() {
  const { articleIndex } = useParams();
  const { getSection } = useSiteData();
  const content = getSection('latest-news', { items: defaultLatestNews });
  const articles = Array.isArray(content.items) ? content.items : [];
  const index = Number(articleIndex);
  const article = Number.isInteger(index) && index >= 0 ? articles[index] : null;

  if (content.enabled === false || !article) return <Navigate to="/" replace />;

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12 sm:px-6">
      <article className="mx-auto max-w-5xl overflow-hidden rounded-xl bg-white shadow-lg">
        <img
          src={article.image}
          alt={article.title}
          className="max-h-[560px] w-full object-cover"
        />
        <div className="p-6 sm:p-10">
          <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-500">
            <span className="font-semibold text-red-600">{article.category}</span>
            <span>{article.date}</span>
          </div>
          <h1 className="mb-6 text-3xl font-bold text-gray-900 sm:text-4xl">{article.title}</h1>
          {article.description && (
            <p className="whitespace-pre-line text-base leading-8 text-gray-700">
              {article.description}
            </p>
          )}
          <Link to="/" className="mt-8 inline-flex font-semibold text-red-600 hover:text-red-700">
            Back to home
          </Link>
        </div>
      </article>
    </main>
  );
}
