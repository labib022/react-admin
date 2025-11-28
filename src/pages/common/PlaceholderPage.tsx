import React from 'react';

interface PlaceholderPageProps {
  title: string;
  description?: string;
}

const PlaceholderPage: React.FC<PlaceholderPageProps> = ({ title, description }) => {
  return (
    <div className="row">
      <div className="col-12">
        <div className="card">
          <div className="card-body text-center py-5">
            <i className="ri-layout-line fs-48 text-muted mb-3"></i>
            <h4>{title}</h4>
            <p className="text-muted mb-4">
              {description || 'This page demonstrates various components and features available in the admin template.'}
            </p>
            <p className="text-muted">
              Content for this page follows the same structure as the original template.
              Explore the dashboard and other pages for more examples.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceholderPage;
