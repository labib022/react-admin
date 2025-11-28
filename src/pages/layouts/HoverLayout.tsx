const HoverLayout = () => {
  return (
    <div className="row">
      <div className="col-12">
        <div className="card">
          <div className="card-body">
            <h4 className="header-title mb-3">Hover Menu Layout</h4>
            <p className="text-muted">Sidebar that expands on hover to show labels and menu text, collapsed by default to save horizontal space. This layout combines the benefits of icon-only navigation with the clarity of text labels, revealing them when users interact with the sidebar.</p>

            <div className="alert alert-info mt-4" role="alert">
              <h5 className="alert-heading">Implementation Note</h5>
              <p className="mb-0">The hover layout is implemented using CSS transitions and hover states. The sidebar starts in a collapsed state showing only icons. On hover, it expands to reveal the full menu item labels. This can be achieved using CSS width transitions or by leveraging a CSS-in-JS solution with state-based styling.</p>
            </div>

            <h5 className="mt-4">Key Features:</h5>
            <ul>
              <li>Collapsed sidebar with icons by default</li>
              <li>Expands on hover to show labels</li>
              <li>Saves horizontal space in default state</li>
              <li>Icon-based navigation for quick identification</li>
              <li>Smooth transition animations</li>
              <li>Familiar to users of many modern applications</li>
            </ul>

            <h5 className="mt-4">Use Cases:</h5>
            <ul>
              <li>Apps needing more content space without sacrificing usability</li>
              <li>Familiar menu structures similar to VS Code and IDEs</li>
              <li>Power user interfaces with many navigation options</li>
              <li>Desktop applications converted to web platforms</li>
              <li>Dashboard applications requiring balanced layouts</li>
              <li>Tools with icon-recognizable menu items</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HoverLayout;
