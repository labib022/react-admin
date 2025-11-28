const HorizontalLayout = () => {
  return (
    <div className="row">
      <div className="col-12">
        <div className="card">
          <div className="card-body">
            <h4 className="header-title mb-3">Horizontal Layout</h4>
            <p className="text-muted">
              The Horizontal Layout provides a top navigation menu instead of a sidebar. This layout is ideal for applications with fewer menu items or when you want to maximize horizontal screen space.
            </p>

            <div className="alert alert-info mt-4" role="alert">
              <h5 className="alert-heading">Implementation Note</h5>
              <p className="mb-0">
                To implement the horizontal layout in React, you would need to create a separate layout component
                with a horizontal navigation bar instead of the vertical sidebar. This would involve restructuring
                the menu component to render horizontally with dropdown menus for nested items.
              </p>
            </div>

            <h5 className="mt-4">Key Features:</h5>
            <ul>
              <li>Top navigation bar with horizontal menu items</li>
              <li>Dropdown menus for nested navigation</li>
              <li>More vertical space for content</li>
              <li>Better suited for wide screens</li>
              <li>Mega menu support for complex hierarchies</li>
            </ul>

            <h5 className="mt-4">Use Cases:</h5>
            <ul>
              <li>E-commerce platforms</li>
              <li>Content management systems</li>
              <li>Marketing websites</li>
              <li>Applications with flat menu structures</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HorizontalLayout;
