import React, { useState } from 'react';

const Collapse: React.FC = () => {
  const [isOpen1, setIsOpen1] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [showBoth, setShowBoth] = useState(false);
  const [horizontal, setHorizontal] = useState(false);

  return (
    <>
      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Basic Collapse</h4>
              <p className="text-muted mb-0">
                Click the button to toggle the collapsible content.
              </p>
            </div>
            <div className="card-body">
              <p>
                <button
                  className="btn btn-primary"
                  type="button"
                  onClick={() => setIsOpen1(!isOpen1)}
                >
                  Toggle Collapse
                </button>
              </p>
              <div className={`collapse ${isOpen1 ? 'show' : ''}`}>
                <div className="card card-body mb-0">
                  Some placeholder content for the collapse component. This panel is hidden
                  by default but revealed when the user clicks the button.
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Link Trigger</h4>
              <p className="text-muted mb-0">
                Use an <code>&lt;a&gt;</code> element to trigger the collapse.
              </p>
            </div>
            <div className="card-body">
              <p>
                <a
                  className="btn btn-secondary"
                  href="#"
                  role="button"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsOpen2(!isOpen2);
                  }}
                >
                  Link with href
                </a>
              </p>
              <div className={`collapse ${isOpen2 ? 'show' : ''}`}>
                <div className="card card-body mb-0">
                  Some placeholder content for the collapse component. This panel is hidden
                  by default but revealed when the user clicks the link.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Multiple Targets</h4>
              <p className="text-muted mb-0">
                A <code>&lt;button&gt;</code> can show and hide multiple elements.
              </p>
            </div>
            <div className="card-body">
              <p className="d-flex gap-2 flex-wrap">
                <button
                  className="btn btn-primary"
                  type="button"
                  onClick={() => setShowBoth(!showBoth)}
                >
                  Toggle Both Elements
                </button>
                <button
                  className="btn btn-outline-primary"
                  type="button"
                  onClick={() => setIsOpen1(!isOpen1)}
                >
                  Toggle First Element
                </button>
                <button
                  className="btn btn-outline-primary"
                  type="button"
                  onClick={() => setIsOpen2(!isOpen2)}
                >
                  Toggle Second Element
                </button>
              </p>
              <div className="row">
                <div className="col">
                  <div className={`collapse ${isOpen1 || showBoth ? 'show' : ''}`}>
                    <div className="card card-body">
                      Some placeholder content for the first collapse component.
                    </div>
                  </div>
                </div>
                <div className="col">
                  <div className={`collapse ${isOpen2 || showBoth ? 'show' : ''}`}>
                    <div className="card card-body">
                      Some placeholder content for the second collapse component.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Horizontal Collapse</h4>
              <p className="text-muted mb-0">
                The collapse plugin supports horizontal collapsing.
              </p>
            </div>
            <div className="card-body">
              <p>
                <button
                  className="btn btn-primary"
                  type="button"
                  onClick={() => setHorizontal(!horizontal)}
                >
                  Toggle Width Collapse
                </button>
              </p>
              <div style={{ minHeight: '120px' }}>
                <div className={`collapse collapse-horizontal ${horizontal ? 'show' : ''}`}>
                  <div className="card card-body" style={{ width: '300px' }}>
                    This is some placeholder content for a horizontal collapse. It's hidden by
                    default and shown when triggered.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Collapse Cards</h4>
              <p className="text-muted mb-0">
                Use collapse to toggle card content visibility.
              </p>
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-md-4">
                  <CollapseCard
                    title="Card Title 1"
                    content="Some quick example text to build on the card title and make up the bulk of the card's content."
                    variant="primary"
                  />
                </div>
                <div className="col-md-4">
                  <CollapseCard
                    title="Card Title 2"
                    content="Some quick example text to build on the card title and make up the bulk of the card's content."
                    variant="success"
                  />
                </div>
                <div className="col-md-4">
                  <CollapseCard
                    title="Card Title 3"
                    content="Some quick example text to build on the card title and make up the bulk of the card's content."
                    variant="info"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

interface CollapseCardProps {
  title: string;
  content: string;
  variant: string;
}

const CollapseCard: React.FC<CollapseCardProps> = ({ title, content, variant }) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="card">
      <div className={`card-header bg-${variant} text-white d-flex justify-content-between align-items-center`}>
        <h5 className="mb-0">{title}</h5>
        <button
          className="btn btn-sm btn-light"
          onClick={() => setIsOpen(!isOpen)}
        >
          <i className={`ri-arrow-${isOpen ? 'up' : 'down'}-s-line`}></i>
        </button>
      </div>
      <div className={`collapse ${isOpen ? 'show' : ''}`}>
        <div className="card-body">
          {content}
        </div>
      </div>
    </div>
  );
};

export default Collapse;
