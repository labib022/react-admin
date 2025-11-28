const DetachedLayout = () => {
  return (
    <div className="row">
      <div className="col-12">
        <div className="card">
          <div className="card-body">
            <h4 className="header-title mb-3">Detached Layout</h4>
            <p className="text-muted">
              The Detached Layout features a floating sidebar that is separated from the main content area,
              providing a modern, clean appearance with distinct visual separation.
            </p>

            <div className="alert alert-info mt-4" role="alert">
              <h5 className="alert-heading">Implementation Note</h5>
              <p className="mb-0">
                To implement the detached layout, the sidebar component would need additional CSS styling
                to add spacing, shadows, and rounded corners to create the "floating" effect.
              </p>
            </div>

            <h5 className="mt-4">Key Features:</h5>
            <ul>
              <li>Floating sidebar with shadow effects</li>
              <li>Clear visual separation between navigation and content</li>
              <li>Modern, card-like appearance</li>
              <li>Maintains vertical sidebar navigation</li>
              <li>Enhanced visual hierarchy</li>
            </ul>

            <h5 className="mt-4">Use Cases:</h5>
            <ul>
              <li>Modern admin dashboards</li>
              <li>Applications emphasizing visual design</li>
              <li>Projects requiring clear UI separation</li>
              <li>SaaS platforms</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetachedLayout;
