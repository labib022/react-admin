import { useEffect } from 'react';

const VectorMaps = () => {
  useEffect(() => {
    const link = document.createElement('link');
    link.href = '/vendor/jsvectormap/jsvectormap.min.css';
    link.rel = 'stylesheet';
    link.type = 'text/css';
    document.head.appendChild(link);

    const script1 = document.createElement('script');
    script1.src = '/vendor/jsvectormap/jsvectormap.min.js';
    script1.async = true;
    document.body.appendChild(script1);

    const script2 = document.createElement('script');
    script2.src = '/vendor/jsvectormap/maps/world-merc.js';
    script2.async = true;
    document.body.appendChild(script2);

    const script3 = document.createElement('script');
    script3.src = '/vendor/jsvectormap/maps/world.js';
    script3.async = true;
    document.body.appendChild(script3);

    const script4 = document.createElement('script');
    script4.src = '/js/maps/in-mill-en.js';
    script4.async = true;
    document.body.appendChild(script4);

    const script5 = document.createElement('script');
    script5.src = '/js/maps/canada.js';
    script5.async = true;
    document.body.appendChild(script5);

    const script6 = document.createElement('script');
    script6.src = '/js/maps/iraq.js';
    script6.async = true;
    document.body.appendChild(script6);

    const script7 = document.createElement('script');
    script7.src = '/js/maps/russia.js';
    script7.async = true;
    document.body.appendChild(script7);

    const script8 = document.createElement('script');
    script8.src = '/js/maps/spain.js';
    script8.async = true;
    document.body.appendChild(script8);

    const script9 = document.createElement('script');
    script9.src = '/js/maps/us-aea-en.js';
    script9.async = true;
    document.body.appendChild(script9);

    const script10 = document.createElement('script');
    script10.src = '/js/maps/us-lcc-en.js';
    script10.async = true;
    document.body.appendChild(script10);

    const script11 = document.createElement('script');
    script11.src = '/js/maps/us-mill-en.js';
    script11.async = true;
    document.body.appendChild(script11);

    const script12 = document.createElement('script');
    script12.src = '/js/components/maps-vector.js';
    script12.async = true;
    document.body.appendChild(script12);

    return () => {
      document.head.removeChild(link);
      document.body.removeChild(script1);
      document.body.removeChild(script2);
      document.body.removeChild(script3);
      document.body.removeChild(script4);
      document.body.removeChild(script5);
      document.body.removeChild(script6);
      document.body.removeChild(script7);
      document.body.removeChild(script8);
      document.body.removeChild(script9);
      document.body.removeChild(script10);
      document.body.removeChild(script11);
      document.body.removeChild(script12);
    };
  }, []);

  return (
    <div className="row">
      <div className="col-lg-6">
        <div className="card">
          <div className="card-header border-0 border-bottom border-dashed">
            <h4 className="header-title">World Vector Map</h4>
          </div>
          <div className="card-body">
            <div id="world-map-markers" style={{ height: '360px' }}></div>
          </div>
          {/* end card-body*/}
        </div>
        {/* card end */}
      </div>

      <div className="col-lg-6">
        <div className="card">
          <div className="card-header border-0 border-bottom border-dashed">
            <h4 className="header-title">World Vector Map</h4>
          </div>
          <div className="card-body">
            <div id="world-map-markers-line" style={{ height: '360px' }}></div>
          </div>
          {/* end card-body*/}
        </div>
        {/* card end */}
      </div>

      <div className="col-lg-6">
        <div className="card">
          <div className="card-header border-0 border-bottom border-dashed">
            <h4 className="header-title">India Vector Map</h4>
          </div>
          <div className="card-body">
            <div id="india-vector-map" style={{ height: '360px' }}></div>
          </div>
          {/* end card-body*/}
        </div>
        {/* card end */}
      </div>

      <div className="col-lg-6">
        <div className="card">
          <div className="card-header border-0 border-bottom border-dashed">
            <h4 className="header-title">Canada Vector Map</h4>
          </div>
          <div className="card-body">
            <div id="canada-vector-map" style={{ height: '360px' }}></div>
          </div>
          {/* end card-body*/}
        </div>
        {/* card end */}
      </div>

      <div className="col-lg-6">
        <div className="card">
          <div className="card-header border-0 border-bottom border-dashed">
            <h4 className="header-title">Russia Vector Map</h4>
          </div>
          <div className="card-body">
            <div id="russia-vector-map" style={{ height: '360px' }}></div>
          </div>
          {/* end card-body*/}
        </div>
        {/* card end */}
      </div>

      <div className="col-lg-6">
        <div className="card">
          <div className="card-header border-0 border-bottom border-dashed">
            <h4 className="header-title">US Vector Map</h4>
          </div>
          <div className="card-body">
            <div id="usa-vector-map" style={{ height: '360px' }}></div>
          </div>
          {/* end card-body*/}
        </div>
        {/* card end */}
      </div>

      <div className="col-lg-6">
        <div className="card">
          <div className="card-header border-0 border-bottom border-dashed">
            <h4 className="header-title">Iraq Vector Map</h4>
          </div>
          <div className="card-body">
            <div id="iraq-vector-map" style={{ height: '360px' }}></div>
          </div>
          {/* end card-body*/}
        </div>
        {/* card end */}
      </div>

      <div className="col-lg-6">
        <div className="card">
          <div className="card-header border-0 border-bottom border-dashed">
            <h4 className="header-title">Spain Vector Map</h4>
          </div>
          <div className="card-body">
            <div id="spain-vector-map" style={{ height: '360px' }}></div>
          </div>
          {/* end card-body*/}
        </div>
        {/* card end */}
      </div>
    </div>
  );
};

export default VectorMaps;
