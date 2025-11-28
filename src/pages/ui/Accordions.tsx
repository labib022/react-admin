import React, { useState } from 'react';

const Accordions: React.FC = () => {
  const [openDefault, setOpenDefault] = useState<number | null>(0);
  const [openFlush, setOpenFlush] = useState<number | null>(null);
  const [openAlways, setOpenAlways] = useState<number[]>([0]);

  const toggleDefault = (index: number) => {
    setOpenDefault(openDefault === index ? null : index);
  };

  const toggleFlush = (index: number) => {
    setOpenFlush(openFlush === index ? null : index);
  };

  const toggleAlways = (index: number) => {
    if (openAlways.includes(index)) {
      setOpenAlways(openAlways.filter(i => i !== index));
    } else {
      setOpenAlways([...openAlways, index]);
    }
  };

  const accordionItems = [
    {
      title: 'Accordion Item #1',
      content: 'This is the first item\'s accordion body. It is shown by default, until the collapse plugin adds the appropriate classes that we use to style each element.'
    },
    {
      title: 'Accordion Item #2',
      content: 'This is the second item\'s accordion body. It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element.'
    },
    {
      title: 'Accordion Item #3',
      content: 'This is the third item\'s accordion body. It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element.'
    }
  ];

  return (
    <>
      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Default Accordion</h4>
              <p className="text-muted mb-0">
                Click the accordions below to expand/collapse the accordion content.
              </p>
            </div>
            <div className="card-body">
              <div className="accordion" id="defaultAccordion">
                {accordionItems.map((item, index) => (
                  <div className="accordion-item" key={index}>
                    <h2 className="accordion-header">
                      <button
                        className={`accordion-button ${openDefault !== index ? 'collapsed' : ''}`}
                        type="button"
                        onClick={() => toggleDefault(index)}
                      >
                        {item.title}
                      </button>
                    </h2>
                    <div className={`accordion-collapse collapse ${openDefault === index ? 'show' : ''}`}>
                      <div className="accordion-body">
                        {item.content}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Flush Accordion</h4>
              <p className="text-muted mb-0">
                Add <code>.accordion-flush</code> to remove the default background-color and borders.
              </p>
            </div>
            <div className="card-body">
              <div className="accordion accordion-flush" id="flushAccordion">
                {accordionItems.map((item, index) => (
                  <div className="accordion-item" key={index}>
                    <h2 className="accordion-header">
                      <button
                        className={`accordion-button ${openFlush !== index ? 'collapsed' : ''}`}
                        type="button"
                        onClick={() => toggleFlush(index)}
                      >
                        {item.title}
                      </button>
                    </h2>
                    <div className={`accordion-collapse collapse ${openFlush === index ? 'show' : ''}`}>
                      <div className="accordion-body">
                        {item.content}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Always Open Accordion</h4>
              <p className="text-muted mb-0">
                Omit the data-bs-parent attribute to keep accordion items open when another item is opened.
              </p>
            </div>
            <div className="card-body">
              <div className="accordion" id="alwaysOpenAccordion">
                {accordionItems.map((item, index) => (
                  <div className="accordion-item" key={index}>
                    <h2 className="accordion-header">
                      <button
                        className={`accordion-button ${!openAlways.includes(index) ? 'collapsed' : ''}`}
                        type="button"
                        onClick={() => toggleAlways(index)}
                      >
                        {item.title}
                      </button>
                    </h2>
                    <div className={`accordion-collapse collapse ${openAlways.includes(index) ? 'show' : ''}`}>
                      <div className="accordion-body">
                        {item.content}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Custom Styled Accordion</h4>
              <p className="text-muted mb-0">
                Custom accordion with colored backgrounds.
              </p>
            </div>
            <div className="card-body">
              <div className="accordion custom-accordion" id="customAccordion">
                <div className="accordion-item border-primary">
                  <h2 className="accordion-header">
                    <button className="accordion-button bg-primary text-white" type="button">
                      <i className="ri-global-line me-2"></i> Primary Accordion
                    </button>
                  </h2>
                  <div className="accordion-collapse collapse show">
                    <div className="accordion-body">
                      This is a primary styled accordion item with custom icon.
                    </div>
                  </div>
                </div>
                <div className="accordion-item border-success mt-2">
                  <h2 className="accordion-header">
                    <button className="accordion-button collapsed bg-success text-white" type="button">
                      <i className="ri-check-line me-2"></i> Success Accordion
                    </button>
                  </h2>
                  <div className="accordion-collapse collapse">
                    <div className="accordion-body">
                      This is a success styled accordion item with custom icon.
                    </div>
                  </div>
                </div>
                <div className="accordion-item border-danger mt-2">
                  <h2 className="accordion-header">
                    <button className="accordion-button collapsed bg-danger text-white" type="button">
                      <i className="ri-close-line me-2"></i> Danger Accordion
                    </button>
                  </h2>
                  <div className="accordion-collapse collapse">
                    <div className="accordion-body">
                      This is a danger styled accordion item with custom icon.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Accordions;
