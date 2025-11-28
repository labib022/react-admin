const FullLayout = () => {
  return (
    <div className="row">
      <div className="col-12">
        <div className="card">
          <div className="card-body">
            <h4 className="header-title mb-3">Full Width Layout</h4>
            <p className="text-muted">Layout that uses the full width of the screen without margins or padding constraints. This layout maximizes the available content area by removing sidebar spacing and utilizing the entire viewport width for displaying information.</p>

            <div className="alert alert-info mt-4" role="alert">
              <h5 className="alert-heading">Implementation Note</h5>
              <p className="mb-0">This layout typically removes the fixed sidebar and expands the main content container to use the full available width. It's commonly implemented by toggling a CSS class or using a flex layout with full width on the main content area.</p>
            </div>

            <h5 className="mt-4">Key Features:</h5>
            <ul>
              <li>Maximum content area without sidebar constraints</li>
              <li>No fixed sidebar spacing</li>
              <li>Full viewport width utilization</li>
              <li>Ideal for data-heavy interfaces with wide content needs</li>
              <li>Can still include header and footer elements</li>
              <li>Responsive scaling to screen size</li>
            </ul>

            <h5 className="mt-4">Use Cases:</h5>
            <ul>
              <li>Dashboards with multiple charts and visualizations</li>
              <li>Data tables with many columns</li>
              <li>Analytics platforms requiring wide data displays</li>
              <li>Project management boards with extensive information</li>
              <li>Complex spreadsheet-like interfaces</li>
              <li>Real-time monitoring dashboards</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FullLayout;
