import React, { useState, useEffect } from 'react';

const Carousel: React.FC = () => {
  const [activeSlide1, setActiveSlide1] = useState(0);
  const [activeSlide2, setActiveSlide2] = useState(0);
  const [activeSlide3, setActiveSlide3] = useState(0);

  const slides = [
    { image: '/images/small/small-1.svg', title: 'First slide', description: 'Some representative placeholder content for the first slide.' },
    { image: '/images/small/small-2.svg', title: 'Second slide', description: 'Some representative placeholder content for the second slide.' },
    { image: '/images/small/small-3.svg', title: 'Third slide', description: 'Some representative placeholder content for the third slide.' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide1((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const goToSlide = (carousel: number, index: number) => {
    if (carousel === 1) setActiveSlide1(index);
    if (carousel === 2) setActiveSlide2(index);
    if (carousel === 3) setActiveSlide3(index);
  };

  const prevSlide = (carousel: number) => {
    if (carousel === 1) setActiveSlide1((prev) => (prev - 1 + slides.length) % slides.length);
    if (carousel === 2) setActiveSlide2((prev) => (prev - 1 + slides.length) % slides.length);
    if (carousel === 3) setActiveSlide3((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = (carousel: number) => {
    if (carousel === 1) setActiveSlide1((prev) => (prev + 1) % slides.length);
    if (carousel === 2) setActiveSlide2((prev) => (prev + 1) % slides.length);
    if (carousel === 3) setActiveSlide3((prev) => (prev + 1) % slides.length);
  };

  return (
    <>
      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Slides Only</h4>
              <p className="text-muted mb-0">
                Here's a carousel with slides only.
              </p>
            </div>
            <div className="card-body">
              <div className="carousel slide">
                <div className="carousel-inner">
                  {slides.map((slide, index) => (
                    <div
                      key={index}
                      className={`carousel-item ${activeSlide1 === index ? 'active' : ''}`}
                    >
                      <img src={slide.image} className="d-block w-100 rounded" alt={slide.title} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">With Controls</h4>
              <p className="text-muted mb-0">
                Adding previous and next controls.
              </p>
            </div>
            <div className="card-body">
              <div className="carousel slide">
                <div className="carousel-inner">
                  {slides.map((slide, index) => (
                    <div
                      key={index}
                      className={`carousel-item ${activeSlide2 === index ? 'active' : ''}`}
                    >
                      <img src={slide.image} className="d-block w-100 rounded" alt={slide.title} />
                    </div>
                  ))}
                </div>
                <button
                  className="carousel-control-prev"
                  type="button"
                  onClick={() => prevSlide(2)}
                >
                  <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                  <span className="visually-hidden">Previous</span>
                </button>
                <button
                  className="carousel-control-next"
                  type="button"
                  onClick={() => nextSlide(2)}
                >
                  <span className="carousel-control-next-icon" aria-hidden="true"></span>
                  <span className="visually-hidden">Next</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">With Indicators</h4>
              <p className="text-muted mb-0">
                Add indicators to the carousel alongside the controls.
              </p>
            </div>
            <div className="card-body">
              <div className="carousel slide">
                <div className="carousel-indicators">
                  {slides.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      className={activeSlide3 === index ? 'active' : ''}
                      onClick={() => goToSlide(3, index)}
                    ></button>
                  ))}
                </div>
                <div className="carousel-inner">
                  {slides.map((slide, index) => (
                    <div
                      key={index}
                      className={`carousel-item ${activeSlide3 === index ? 'active' : ''}`}
                    >
                      <img src={slide.image} className="d-block w-100 rounded" alt={slide.title} />
                    </div>
                  ))}
                </div>
                <button
                  className="carousel-control-prev"
                  type="button"
                  onClick={() => prevSlide(3)}
                >
                  <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                  <span className="visually-hidden">Previous</span>
                </button>
                <button
                  className="carousel-control-next"
                  type="button"
                  onClick={() => nextSlide(3)}
                >
                  <span className="carousel-control-next-icon" aria-hidden="true"></span>
                  <span className="visually-hidden">Next</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">With Captions</h4>
              <p className="text-muted mb-0">
                Add captions to your slides with the <code>.carousel-caption</code> element.
              </p>
            </div>
            <div className="card-body">
              <div className="carousel slide">
                <div className="carousel-indicators">
                  {slides.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      className={activeSlide1 === index ? 'active' : ''}
                      onClick={() => goToSlide(1, index)}
                    ></button>
                  ))}
                </div>
                <div className="carousel-inner">
                  {slides.map((slide, index) => (
                    <div
                      key={index}
                      className={`carousel-item ${activeSlide1 === index ? 'active' : ''}`}
                    >
                      <img src={slide.image} className="d-block w-100 rounded" alt={slide.title} />
                      <div className="carousel-caption d-none d-md-block">
                        <h5>{slide.title}</h5>
                        <p>{slide.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  className="carousel-control-prev"
                  type="button"
                  onClick={() => prevSlide(1)}
                >
                  <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                  <span className="visually-hidden">Previous</span>
                </button>
                <button
                  className="carousel-control-next"
                  type="button"
                  onClick={() => nextSlide(1)}
                >
                  <span className="carousel-control-next-icon" aria-hidden="true"></span>
                  <span className="visually-hidden">Next</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Carousel;
