function ExploreSection() {
  const exploreItems = [
    {
      number: '01',
      title: 'Intelligent automation',
      description: 'Custom AI workflows that remove repetitive work and turn scattered information into decisions.',
      tag: 'AI systems',
    },
    {
      number: '02',
      title: 'Data products',
      description: 'Clear analytics and predictive tools that make complex business data easy to understand and act on.',
      tag: 'Analytics',
    },
    {
      number: '03',
      title: 'Product strategy',
      description: 'Technical direction and hands-on delivery for AI-first ideas, from the first prototype to launch.',
      tag: 'Strategy',
    },
  ];

  return (
    <section className="explore-section" id="work" aria-labelledby="explore-heading">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Selected expertise</p>
            <h2 id="explore-heading">What I can help build.</h2>
          </div>
          <p>Practical, measurable work across the full product lifecycle.</p>
        </div>
        <div className="explore-grid">
          {exploreItems.map((item) => (
            <article key={item.number} className="explore-card">
              <div className="card-top"><span>{item.number}</span><span className="card-arrow" aria-hidden="true">↗</span></div>
              <h3 className="explore-title">{item.title}</h3>
              <p className="explore-description">{item.description}</p>
              <span className="card-tag">{item.tag}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ExploreSection;