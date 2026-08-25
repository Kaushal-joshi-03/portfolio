function Reviews() {
  const testimonials = [
    {
      quote:
        'Kaushal delivered a clean, modern interface that immediately felt more premium and trustworthy.',
      name: 'Sarah Müller',
      role: 'Founder, Studio North',
    },
    {
      quote:
        'The attention to detail and polished feel made the project stand out from the start.',
      name: 'Thomas Renault',
      role: 'Product Lead, Finlo',
    },
    {
      quote:
        'Fast communication, thoughtful execution, and a design that really matched the brand vision.',
      name: 'Camille Dufresne',
      role: 'Creative Director, Orea',
    },
  ];

  return (
    <section id="reviews" className="section-padding">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-300">Reviews</p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">What clients say</h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item) => (
            <blockquote key={item.name} className="portfolio-card rounded-[1.75rem] p-8">
              <div className="mb-6 flex gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, index) => (
                  <span key={index}>★</span>
                ))}
              </div>
              <p className="text-lg leading-8 text-slate-300">“{item.quote}”</p>
              <footer className="mt-6">
                <p className="font-semibold text-white">{item.name}</p>
                <p className="mt-1 text-sm text-slate-400">{item.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Reviews;
