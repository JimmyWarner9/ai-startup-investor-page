function ExploreSection() {
  const exploreItems = [
    {
      title: 'AI Solutions',
      description: 'Custom AI models for business automation and intelligence.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/>
          <path d="M12 16V8"/>
          <path d="M8 12h8"/>
        </svg>
      ),
    },
    {
      title: 'Data Analytics',
      description: 'Advanced analytics and predictive modeling for decision making.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M3 3v18h18"/>
          <path d="M7 16l4-4 4 4 6-6"/>
        </svg>
      ),
    },
    {
      title: 'ML Consulting',
      description: 'End-to-end machine learning strategy and implementation.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="2" y="3" width="20" height="14" rx="2"/>
          <path d="M8 17h8"/>
          <path d="M12 11v6"/>
        </svg>
      ),
    },
  ];

  return (
    <section className="explore-section" aria-labelledby="explore-heading">
      <div className="container">
        <h2 id="explore-heading" className="section-title">Explore</h2>
        <div className="explore-grid">
          {exploreItems.map((item, index) => (
            <article key={index} className="explore-card">
              <div className="explore-icon">{item.icon}</div>
              <h3 className="explore-title">{item.title}</h3>
              <p className="explore-description">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ExploreSection;