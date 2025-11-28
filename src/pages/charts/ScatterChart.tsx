import React from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';

const ScatterChart: React.FC = () => {
  // Basic Scatter Chart
  const basicScatterOptions: ApexOptions = {
    chart: {
      height: 350,
      type: 'scatter',
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: true,
        type: 'xy',
      },
    },
    colors: ['#5b69bc', '#10c469', '#35b8e0'],
    xaxis: {
      tickAmount: 10,
    },
    yaxis: {
      tickAmount: 7,
    },
    legend: {
      position: 'top',
    },
  };

  const basicScatterSeries = [
    {
      name: 'Team A',
      data: [
        [16.4, 5.4],
        [21.7, 2],
        [25.4, 3],
        [19, 2],
        [10.9, 1],
        [13.6, 3.2],
        [10.9, 7.4],
        [10.9, 0],
        [10.9, 8.2],
        [16.4, 0],
        [16.4, 1.8],
        [13.6, 0.3],
        [13.6, 0],
        [29.9, 0],
        [27.1, 2.3],
        [16.4, 0],
        [13.6, 3.7],
        [10.9, 5.2],
        [16.4, 6.5],
        [10.9, 0],
        [24.5, 7.1],
        [10.9, 0],
        [8.1, 4.7],
      ],
    },
    {
      name: 'Team B',
      data: [
        [36.4, 13.4],
        [1.7, 11],
        [5.4, 8],
        [9, 17],
        [1.9, 4],
        [3.6, 12.2],
        [1.9, 14.4],
        [1.9, 9],
        [1.9, 13.2],
        [1.4, 7],
        [6.4, 8.8],
        [3.6, 4.3],
        [1.6, 10],
        [9.9, 2],
        [7.1, 15],
        [1.4, 0],
        [3.6, 13.7],
        [1.9, 15.2],
        [6.4, 16.5],
        [0.9, 10],
        [4.5, 17.1],
        [10.9, 10],
        [0.1, 14.7],
      ],
    },
    {
      name: 'Team C',
      data: [
        [21.7, 3],
        [23.6, 3.5],
        [24.6, 3],
        [29.9, 3],
        [21.7, 20],
        [23, 2],
        [10.9, 3],
        [28, 4],
        [27.1, 0.3],
        [16.4, 4],
        [13.6, 0],
        [19, 5],
        [22.4, 3],
        [24.5, 3],
        [32.6, 3],
        [27.1, 4],
        [29.6, 6],
        [31.6, 8],
        [21.6, 5],
        [20.9, 4],
        [22.4, 0],
        [32.6, 10.3],
        [29.7, 20.8],
      ],
    },
  ];

  // Scatter - DateTime
  const dateTimeScatterOptions: ApexOptions = {
    chart: {
      height: 350,
      type: 'scatter',
      toolbar: {
        show: false,
      },
      zoom: {
        type: 'xy',
      },
    },
    colors: ['#5b69bc', '#10c469'],
    dataLabels: {
      enabled: false,
    },
    grid: {
      xaxis: {
        lines: {
          show: true,
        },
      },
      yaxis: {
        lines: {
          show: true,
        },
      },
    },
    xaxis: {
      type: 'datetime',
    },
    yaxis: {
      max: 70,
    },
    legend: {
      position: 'top',
    },
  };

  const dateTimeScatterSeries = [
    {
      name: 'Team 1',
      data: [
        [new Date('2024-01-01').getTime(), 34],
        [new Date('2024-01-15').getTime(), 42],
        [new Date('2024-02-01').getTime(), 28],
        [new Date('2024-02-15').getTime(), 35],
        [new Date('2024-03-01').getTime(), 45],
        [new Date('2024-03-15').getTime(), 52],
        [new Date('2024-04-01').getTime(), 38],
        [new Date('2024-04-15').getTime(), 48],
        [new Date('2024-05-01').getTime(), 55],
        [new Date('2024-05-15').getTime(), 62],
      ],
    },
    {
      name: 'Team 2',
      data: [
        [new Date('2024-01-01').getTime(), 20],
        [new Date('2024-01-15').getTime(), 28],
        [new Date('2024-02-01').getTime(), 22],
        [new Date('2024-02-15').getTime(), 32],
        [new Date('2024-03-01').getTime(), 25],
        [new Date('2024-03-15').getTime(), 40],
        [new Date('2024-04-01').getTime(), 30],
        [new Date('2024-04-15').getTime(), 38],
        [new Date('2024-05-01').getTime(), 42],
        [new Date('2024-05-15').getTime(), 50],
      ],
    },
  ];

  // Scatter with Images
  const scatterImagesOptions: ApexOptions = {
    chart: {
      height: 350,
      type: 'scatter',
      toolbar: {
        show: false,
      },
      animations: {
        enabled: false,
      },
      zoom: {
        enabled: false,
      },
    },
    colors: ['#ff5b5b'],
    xaxis: {
      tickAmount: 10,
      min: 0,
      max: 40,
    },
    yaxis: {
      tickAmount: 7,
    },
    markers: {
      size: 20,
    },
  };

  const scatterImagesSeries = [
    {
      name: 'Points',
      data: [
        [10, 40],
        [15, 55],
        [25, 35],
        [30, 45],
        [35, 25],
        [8, 32],
        [20, 50],
        [28, 60],
        [12, 42],
        [5, 28],
      ],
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
                <li className="breadcrumb-item active">Scatter Charts</li>
              </ol>
            </div>
            <h4 className="page-title">Scatter Charts</h4>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-4">Basic Scatter Chart</h4>
              <Chart options={basicScatterOptions} series={basicScatterSeries} type="scatter" height={350} />
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-4">Scatter - DateTime</h4>
              <Chart options={dateTimeScatterOptions} series={dateTimeScatterSeries} type="scatter" height={350} />
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-4">Scatter with Large Markers</h4>
              <Chart options={scatterImagesOptions} series={scatterImagesSeries} type="scatter" height={350} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScatterChart;
