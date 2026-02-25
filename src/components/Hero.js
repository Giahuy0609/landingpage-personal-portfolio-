import { useEffect, useState } from "react";

const slides = [
  {
    title: "We Create Digital Experiences That Grow Your Business",
    sub: "Web Development • UI/UX Design • Digital Marketing"
  },
  {
    title: "Build Modern Websites That Convert Visitors",
    sub: "High Performance • Responsive • Scalable"
  },
  {
    title: "Grow Faster With Smart Digital Solutions",
    sub: "SEO • Branding • Online Strategy"
  }
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero-slider">
      <div
        className="slider-wrapper"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div className="slide" key={index}>
            <div className="container">
              <h1>{slide.title}</h1>
              <p className="hero-sub">{slide.sub}</p>
              <a href="#contact" className="hero-btn">Get Started</a>
            </div>
          </div>
        ))}
      </div>

      <div className="dots">
        {slides.map((_, index) => (
          <span
            key={index}
            className={current === index ? "dot active" : "dot"}
            onClick={() => setCurrent(index)}
          />
        ))}
      </div>
    </section>
  );
}