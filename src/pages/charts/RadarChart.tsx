import React from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';

const RadarChart: React.FC = () => {
  // Basic Radar Chart
  const basicRadarOptions: ApexOptions = {
    chart: {
      height: 350,
      type: 'radar',
      toolbar: {
        show: false,
      },
    },
    colors: ['#5b69bc'],
    xaxis: {
      categories: ['January', 'February', 'March', 'April', 'May', 'June'],
    },
  };

  const basicRadarSeries = [
    {
      name: 'Series 1',
      data: [80, 50, 30, 40, 100, 20],
    },
  ];

  // Multiple Series Radar
  const multipleRadarOptions: ApexOptions = {
    chart: {
      height: 350,
      type: 'radar',
      toolbar: {
        show: false,
      },
    },
    colors: ['#5b69bc', '#10c469', '#ff5b5b'],
    stroke: {
      width: 2,
    },
    fill: {
      opacity: 0.1,
    },
    markers: {
      size: 4,
    },
    xaxis: {
      categories: ['2020', '2021', '2022', '2023', '2024'],
    },
    legend: {
      position: 'bottom',
    },
  };

  const multipleRadarSeries = [
    {
      name: 'Series 1',
      data: [80, 50, 30, 40, 100],
    },
    {
      name: 'Series 2',
      data: [20, 30, 40, 80, 20],
    },
    {
      name: 'Series 3',
      data: [44, 76, 78, 13, 43],
    },
  ];

  // Polygon Fill Radar
  const polygonRadarOptions: ApexOptions = {
    chart: {
      height: 350,
      type: 'radar',
      toolbar: {
        show: false,
      },
    },
    colors: ['#35b8e0'],
    stroke: {
      width: 2,
    },
    fill: {
      opacity: 0.4,
    },
    markers: {
      size: 5,
      colors: ['#35b8e0'],
      strokeColors: '#35b8e0',
      strokeWidth: 2,
    },
    xaxis: {
      categories: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    },
    yaxis: {
      tickAmount: 7,
    },
    plotOptions: {
      radar: {
        polygons: {
          fill: {
            colors: ['#f5f6f8', '#fff'],
          },
        },
      },
    },
  };

  const polygonRadarSeries = [
    {
      name: 'Series 1',
      data: [20, 100, 40, 30, 50, 80, 33],
    },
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
                  <a href="/charts">Charts</a>
                </li>
                <li className="breadcrumb-item active">Radar Charts</li>
              </ol>
            </div>
            <h4 className="page-title">Radar Charts</h4>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-4">Basic Radar Chart</h4>
              <Chart options={basicRadarOptions} series={basicRadarSeries} type="radar" height={350} />
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-4">Multiple Series Radar</h4>
              <Chart options={multipleRadarOptions} series={multipleRadarSeries} type="radar" height={350} />
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-4">Polygon Fill Radar</h4>
              <Chart options={polygonRadarOptions} series={polygonRadarSeries} type="radar" height={350} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RadarChart;
