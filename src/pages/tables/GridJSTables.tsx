import React, { useEffect } from 'react';

const GridJSTables = () => {
  useEffect(() => {
    // Load GridJS CSS
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = '/vendor/gridjs/theme/mermaid.min.css';
    document.head.appendChild(link);

    // Load GridJS script
    const gridjsScript = document.createElement('script');
    gridjsScript.src = '/vendor/gridjs/gridjs.umd.js';
    gridjsScript.async = true;
    document.body.appendChild(gridjsScript);

    // Load table initialization script after GridJS loads
    gridjsScript.onload = () => {
      const tableScript = document.createElement('script');
      tableScript.src = '/js/components/table-gridjs.js';
      tableScript.async = true;
      document.body.appendChild(tableScript);
    };

    return () => {
      if (document.head.contains(link)) {
        document.head.removeChild(link);
      }
      if (document.body.contains(gridjsScript)) {
        document.body.removeChild(gridjsScript);
      }
    };
  }, []);

  return (
    <>
      <div className="row">
        <div className="col-lg-12">
          <div className="card">
            <div className="card-header border-bottom border-dashed">
              <h4 className="card-title mb-0 flex-grow-1">Base Example</h4>
            </div>
            {/* end card header */}

            <div className="card-body">
              <div id="table-gridjs"></div>
            </div>
            {/* end card-body */}
          </div>
          {/* end card */}
        </div>
        {/* end col */}
      </div>
      {/* end row */}

      <div className="row">
        <div className="col-lg-12">
          <div className="card">
            <div className="card-header border-bottom border-dashed">
              <h4 className="card-title mb-0">Pagination</h4>
            </div>
            {/* end card header */}

            <div className="card-body">
              <div id="table-pagination"></div>
            </div>
            {/* end card-body */}
          </div>
          {/* end card */}
        </div>
        {/* end col */}
      </div>
      {/* end row */}

      <div className="row">
        <div className="col-lg-12">
          <div className="card">
            <div className="card-header border-bottom border-dashed">
              <h4 className="card-title mb-0">Search</h4>
            </div>
            {/* end card header */}

            <div className="card-body">
              <div id="table-search"></div>
            </div>
            {/* end card-body */}
          </div>
          {/* end card */}
        </div>
        {/* end col */}
      </div>
      {/* end row */}

      <div className="row">
        <div className="col-lg-12">
          <div className="card">
            <div className="card-header border-bottom border-dashed">
              <h4 className="card-title mb-0">Sorting</h4>
            </div>
            {/* end card header */}

            <div className="card-body">
              <div id="table-sorting"></div>
            </div>
            {/* end card-body */}
          </div>
          {/* end card */}
        </div>
        {/* end col */}
      </div>
      {/* end row */}

      <div className="row">
        <div className="col-lg-12">
          <div className="card">
            <div className="card-header border-bottom border-dashed">
              <h4 className="card-title mb-0">Loading State</h4>
            </div>
            {/* end card header */}

            <div className="card-body">
              <div id="table-loading-state"></div>
            </div>
            {/* end card-body */}
          </div>
          {/* end card */}
        </div>
        {/* end col */}
      </div>
      {/* end row */}

      <div className="row">
        <div className="col-lg-12">
          <div className="card">
            <div className="card-header border-bottom border-dashed">
              <h4 className="card-title mb-0">Fixed Header</h4>
            </div>
            {/* end card header */}

            <div className="card-body">
              <div id="table-fixed-header"></div>
            </div>
            {/* end card-body */}
          </div>
          {/* end card */}
        </div>
        {/* end col */}
      </div>
      {/* end row */}

      <div className="row">
        <div className="col-lg-12">
          <div className="card">
            <div className="card-header border-bottom border-dashed">
              <h4 className="card-title mb-0">Hidden Columns</h4>
            </div>
            {/* end card header */}

            <div className="card-body">
              <div id="table-hidden-column"></div>
            </div>
            {/* end card-body */}
          </div>
          {/* end card */}
        </div>
        {/* end col */}
      </div>
      {/* end row */}
    </>
  );
};

export default GridJSTables;
