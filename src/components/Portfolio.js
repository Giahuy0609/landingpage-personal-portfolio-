export default function Portfolio() {
  return (
    <section id="portfolio" className="section-gradient scroll-animate left">
      <div className="container">
        <h2>Our Work</h2>

        <div className="grid">

          <div className="project">
            <h3>E-commerce Website</h3>
            <p>React + Node.js online store platform.</p>
          </div>

          <div className="project">
            <h3>Corporate Landing Page</h3>
            <p>Modern responsive website for business branding.</p>
          </div>

          <div className="project">
            <h3>Marketing Dashboard</h3>
            <p>Analytics dashboard for digital campaigns.</p>
          </div>

        </div>
      </div>
    </section>
  );
}