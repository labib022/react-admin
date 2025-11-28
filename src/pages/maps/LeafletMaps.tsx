import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, Polygon, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icon in Leaflet with bundlers
const fixLeafletMarkerIcon = () => {
  // @ts-ignore
  delete L.Icon.Default.prototype._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  });
};

const LeafletMaps: React.FC = () => {
  useEffect(() => {
    fixLeafletMarkerIcon();
  }, []);

  const center: [number, number] = [51.505, -0.09];
  const newYork: [number, number] = [40.7128, -74.006];
  const sanFrancisco: [number, number] = [37.7749, -122.4194];

  const polygonPositions: [number, number][] = [
    [51.509, -0.08],
    [51.503, -0.06],
    [51.51, -0.047],
  ];

  const polylinePositions: [number, number][] = [
    [51.505, -0.09],
    [51.51, -0.1],
    [51.51, -0.12],
  ];

  const locations = [
    { position: [51.505, -0.09] as [number, number], name: 'Location 1', description: 'This is the first location' },
    { position: [51.51, -0.1] as [number, number], name: 'Location 2', description: 'This is the second location' },
    { position: [51.49, -0.08] as [number, number], name: 'Location 3', description: 'This is the third location' },
  ];

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <div className="page-title-box">
            <div className="page-title-right">
              <ol className="breadcrumb m-0">
                <li className="breadcrumb-item">
                  <a href="/">Adminto</a>
                </li>
                <li className="breadcrumb-item">
                  <a href="/maps">Maps</a>
                </li>
                <li className="breadcrumb-item active">Leaflet Maps</li>
              </ol>
            </div>
            <h4 className="page-title">Leaflet Maps</h4>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-lg-6">
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Basic Map</h4>
            </div>
            <div className="card-body">
              <div style={{ height: '400px' }}>
                <MapContainer center={center} zoom={13} style={{ height: '100%', width: '100%' }}>
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  <Marker position={center}>
                    <Popup>
                      London, UK <br /> Welcome to Leaflet Maps!
                    </Popup>
                  </Marker>
                </MapContainer>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Multiple Markers</h4>
            </div>
            <div className="card-body">
              <div style={{ height: '400px' }}>
                <MapContainer center={center} zoom={13} style={{ height: '100%', width: '100%' }}>
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  {locations.map((loc, index) => (
                    <Marker key={index} position={loc.position}>
                      <Popup>
                        <strong>{loc.name}</strong>
                        <br />
                        {loc.description}
                      </Popup>
                    </Marker>
                  ))}
                </MapContainer>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-lg-6">
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Circle Overlay</h4>
            </div>
            <div className="card-body">
              <div style={{ height: '400px' }}>
                <MapContainer center={center} zoom={13} style={{ height: '100%', width: '100%' }}>
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  <Circle
                    center={center}
                    radius={500}
                    pathOptions={{ fillColor: 'blue', fillOpacity: 0.3, color: 'blue' }}
                  >
                    <Popup>500m radius circle</Popup>
                  </Circle>
                  <Circle
                    center={[51.51, -0.1]}
                    radius={300}
                    pathOptions={{ fillColor: 'red', fillOpacity: 0.3, color: 'red' }}
                  >
                    <Popup>300m radius circle</Popup>
                  </Circle>
                  <Circle
                    center={[51.49, -0.08]}
                    radius={400}
                    pathOptions={{ fillColor: 'green', fillOpacity: 0.3, color: 'green' }}
                  >
                    <Popup>400m radius circle</Popup>
                  </Circle>
                </MapContainer>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Polygon & Polyline</h4>
            </div>
            <div className="card-body">
              <div style={{ height: '400px' }}>
                <MapContainer center={center} zoom={14} style={{ height: '100%', width: '100%' }}>
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  <Polygon
                    positions={polygonPositions}
                    pathOptions={{ color: 'purple', fillColor: 'purple', fillOpacity: 0.4 }}
                  >
                    <Popup>This is a polygon</Popup>
                  </Polygon>
                  <Polyline positions={polylinePositions} pathOptions={{ color: 'red', weight: 4 }}>
                    <Popup>This is a polyline</Popup>
                  </Polyline>
                </MapContainer>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-lg-6">
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">New York City</h4>
            </div>
            <div className="card-body">
              <div style={{ height: '400px' }}>
                <MapContainer center={newYork} zoom={12} style={{ height: '100%', width: '100%' }}>
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  <Marker position={newYork}>
                    <Popup>
                      <strong>New York City</strong>
                      <br />
                      The city that never sleeps!
                    </Popup>
                  </Marker>
                </MapContainer>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">San Francisco</h4>
            </div>
            <div className="card-body">
              <div style={{ height: '400px' }}>
                <MapContainer center={sanFrancisco} zoom={12} style={{ height: '100%', width: '100%' }}>
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  <Marker position={sanFrancisco}>
                    <Popup>
                      <strong>San Francisco</strong>
                      <br />
                      The Golden City!
                    </Popup>
                  </Marker>
                </MapContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeafletMaps;
