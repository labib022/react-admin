const IconViewLayout = () => {
  return (
    <div className="row">
      <div className="col-12">
        <div className="card">
          <div className="card-body">
            <h4 className="header-title mb-3">Icon View Layout</h4>
            <p className="text-muted">Minimalist sidebar showing only icons without text labels, providing maximum content space while maintaining intuitive navigation. This layout is perfect for modern, minimal designs where users can quickly learn icon meanings through tooltips and repeated interactions.</p>

            <div className="alert alert-info mt-4" role="alert">
              <h5 className="alert-heading">Implementation Note</h5>
              <p className="mb-0">The icon view layout hides text labels by default and uses CSS to hide label elements or reduces sidebar width to icon size only. Tooltips are implemented on hover to provide context. State management can track whether a menu item is active or hovered to apply appropriate styling.</p>
            </div>

            <h5 className="mt-4">Key Features:</h5>
            <ul>
              <li>Icon-only navigation without text labels</li>
              <li>Maximum content space on the main area</li>
              <li>Minimal sidebar width footprint</li>
              <li>Tooltip labels appearing on hover</li>
              <li>Clean and modern visual appearance</li>
              <li>Requires minimal design assets for navigation</li>
            </ul>

            <h5 className="mt-4">Use Cases:</h5>
            <ul>
              <li>Applications with simple and intuitive navigation structures</li>
              <li>Maximizing content area for large displays</li>
              <li>Modern minimal design systems and interfaces</li>
              <li>Mobile-responsive applications requiring vertical space</li>
              <li>Professional design tools with large canvases</li>
              <li>Single-page applications with well-known navigation patterns</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IconViewLayout;
