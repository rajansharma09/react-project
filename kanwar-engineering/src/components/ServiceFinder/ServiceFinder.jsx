import { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { services } from '../../data/services';
import './ServiceFinder.css';

const suggestions = [
  'Solar grid connection',
  'Arc flash and fault studies',
  'Substation design',
  'Industrial power distribution',
];

const stopWords = new Set(['a', 'an', 'and', 'for', 'i', 'in', 'is', 'need', 'of', 'or', 'the', 'to', 'with']);

function findServices(query) {
  const terms = [...new Set(query.toLowerCase().match(/[a-z0-9]+/g) || [])]
    .filter((term) => term.length > 1 && !stopWords.has(term));

  if (!terms.length) return [];

  return services
    .map((service) => {
      const fields = [
        { value: service.title.toLowerCase(), weight: 6 },
        { value: service.description.toLowerCase(), weight: 3 },
        { value: service.overview.toLowerCase(), weight: 1 },
        { value: [...service.scope, ...service.deliverables, ...service.standards].join(' ').toLowerCase(), weight: 2 },
      ];
      const score = terms.reduce((total, term) => {
        const fieldScore = Math.max(0, ...fields.map(({ value, weight }) => value.includes(term) ? weight : 0));
        return total + fieldScore;
      }, 0);

      return { service, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || a.service.title.localeCompare(b.service.title))
    .map(({ service }) => service);
}

export default function ServiceFinder() {
  const [query, setQuery] = useState('');
  const results = useMemo(() => findServices(query.trim()), [query]);
  const visibleResults = results.slice(0, 4);

  return (
    <section className="service-finder" aria-labelledby="service-finder-title">
      <div className="service-finder__intro">
        <span className="service-finder__eyebrow">
          <Search size={14} aria-hidden="true" />
          Guided service discovery
        </span>
        <h2 id="service-finder-title">Find the right expertise.</h2>
        <p>Describe the challenge in your own words. We&apos;ll match it against our published engineering scope.</p>
      </div>

      <div className="service-finder__tool">
        <label className="service-finder__label" htmlFor="service-finder-query">
          What are you working on?
        </label>
        <div className="service-finder__search">
          <Search size={18} aria-hidden="true" />
          <input
            id="service-finder-query"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try “solar farm grid connection”"
            autoComplete="off"
            maxLength={120}
          />
          {query && (
            <button type="button" onClick={() => setQuery('')} aria-label="Clear service search">
              <X size={17} />
            </button>
          )}
        </div>

        {!query && (
          <div className="service-finder__suggestions" aria-label="Suggested searches">
            {suggestions.map((suggestion) => (
              <button key={suggestion} type="button" onClick={() => setQuery(suggestion)}>
                {suggestion}
              </button>
            ))}
          </div>
        )}

        {query && (
          <div className="service-finder__results" aria-live="polite">
            {visibleResults.length > 0 ? (
              <>
                <p className="service-finder__result-count">
                  {results.length > visibleResults.length
                    ? `Top ${visibleResults.length} of ${results.length} matches`
                    : `${results.length} ${results.length === 1 ? 'match' : 'matches'}`}
                </p>
                {visibleResults.map((service) => (
                  <Link className="service-finder__result" key={service.id} to={`/services/${service.slug}`}>
                    <span>
                      <strong>{service.title}</strong>
                      <small>{service.description}</small>
                    </span>
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                ))}
              </>
            ) : (
              <p className="service-finder__empty">
                No exact match yet. Try a system type, study, equipment, or project phase.
              </p>
            )}
          </div>
        )}

        <p className="service-finder__note">Keyword-based matching across our service scope. Your search stays on this page.</p>
      </div>
    </section>
  );
}
