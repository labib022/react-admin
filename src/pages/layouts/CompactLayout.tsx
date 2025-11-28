const CompactLayout = () => {
  return (
    <div className="row">
      <div className="col-12">
        <div className="card">
          <div className="card-body">
            <h4 className="header-title mb-3">Compact Layout</h4>
            <p className="text-muted">Condensed sidebar with reduced spacing, smaller fonts, and compact menu items. This layout maximizes the number of visible navigation options and content by minimizing padding and margins, making it ideal for information-dense applications.</p>

            <div className="alert alert-info mt-4" role="alert">
              <h5 className="alert-heading">Implementation Note</h5>
              <p className="mb-0">The compact layout is achieved through CSS variables and reduced padding/margin values. Font sizes are reduced, line heights are tightened, and menu item heights are minimized. This layout maintains all functionality while optimizing for screen real estate efficiency without sacrificing readability.</p>
            </div>

            <h5 className="mt-4">Key Features:</h5>
            <ul>
              <li>Reduced padding and margins throughout</li>
              <li>Smaller font sizes for labels and content</li>
              <li>More menu items visible at once</li>
              <li>Space-efficient design principles</li>
              <li>Optimized line heights and spacing</li>
              <li>Maintains functionality and usability</li>
            </ul>

            <h5 className="mt-4">Use Cases:</h5>
            <ul>
              <li>Information-dense applications with complex hierarchies</li>
              <li>Applications optimized for small screens and laptops</li>
              <li>Interfaces with many menu items or sections</li>
              <li>Data management tools requiring maximum visibility</li>
              <li>Enterprise applications with extensive features</li>
              <li>Developer tools and IDEs adapted to web</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompactLayout;
