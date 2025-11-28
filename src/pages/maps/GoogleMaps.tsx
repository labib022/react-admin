import { useEffect } from 'react';

const GoogleMaps = () => {
  useEffect(() => {
    const script1 = document.createElement('script');
    script1.src = 'https://maps.google.com/maps/api/js';
    script1.async = true;
    document.body.appendChild(script1);

    const script2 = document.createElement('script');
    script2.src = '/vendor/gmaps/gmaps.min.js';
    script2.async = true;
    document.body.appendChild(script2);

    const script3 = document.createElement('script');
    script3.src = '/js/components/maps-google.js';
    script3.async = true;
    document.body.appendChild(script3);

    return () => {
      document.body.removeChild(script1);
      document.body.removeChild(script2);
      document.body.removeChild(script3);
    };
  }, []);

  return (
    <>
      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="header-title mb-3">Basic Google Map</h4>
              <div id="gmaps-basic" className="gmaps"></div>
            </div>
            {/* end card-body*/}
          </div>
          {/* end card*/}
        </div>
        {/* end col*/}
        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="header-title mb-3">Markers Google Map</h4>
              <div id="gmaps-markers" className="gmaps"></div>
            </div>
            {/* end card-body*/}
          </div>
          {/* end card*/}
        </div>
        {/* end col*/}
      </div>
      {/* end row*/}

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="header-title mb-3">Street View Panoramas Google Map</h4>
              <div id="panorama" className="gmaps"></div>
            </div>
            {/* end card-body*/}
          </div>
          {/* end card*/}
        </div>
        {/* end col*/}
        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="header-title mb-3">Google Map Types</h4>
              <div id="gmaps-types" className="gmaps"></div>
            </div>
            {/* end card-body*/}
          </div>
          {/* end card*/}
        </div>
        {/* end col*/}
      </div>
      {/* end row*/}

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="header-title mb-3">Ultra Light with Labels</h4>
              <div id="ultra-light" className="gmaps"></div>
            </div>
            {/* end card-body*/}
          </div>
          {/* end card*/}
        </div>
        {/* end col*/}
        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="header-title mb-3">Dark</h4>
              <div id="dark" className="gmaps"></div>
            </div>
            {/* end card-body*/}
          </div>
          {/* end card*/}
        </div>
        {/* end col*/}
      </div>
      {/* end row*/}
    </>
  );
};

export default GoogleMaps;
