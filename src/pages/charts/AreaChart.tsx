import React from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';

const AreaChart: React.FC = () => {
  // Basic Area Chart
  const basicAreaOptions: ApexOptions = {
    chart: {
      height: 350,
      type: 'area',
      toolbar: {
        show: false,
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      curve: 'smooth',
      width: 2,
    },
    colors: ['#5b69bc'],
    xaxis: {
      type: 'datetime',
      categories: [
        '2024-01-01',
        '2024-01-02',
        '2024-01-03',
        '2024-01-04',
        '2024-01-05',
        '2024-01-06',
        '2024-01-07',
      ],
    },
    tooltip: {
      x: {
        format: 'dd/MM/yy',
      },
    },
  };

  const basicAreaSeries = [
    {
      name: 'Series 1',
      data: [31, 40, 28, 51, 42, 109, 100],
    },
  ];

  // Spline Area Chart
  const splineAreaOptions: ApexOptions = {
    chart: {
      height: 350,
      type: 'area',
      toolbar: {
        show: false,
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      curve: 'smooth',
      width: 2,
    },
    colors: ['#5b69bc', '#10c469'],
    xaxis: {
      type: 'datetime',
      categories: [
        '2024-01-01',
        '2024-01-02',
        '2024-01-03',
        '2024-01-04',
        '2024-01-05',
        '2024-01-06',
        '2024-01-07',
      ],
    },
    tooltip: {
      x: {
        format: 'dd/MM/yy',
      },
    },
  };

  const splineAreaSeries = [
    {
      name: 'Series 1',
      data: [31, 40, 28, 51, 42, 109, 100],
    },
    {
      name: 'Series 2',
      data: [11, 32, 45, 32, 34, 52, 41],
    },
  ];

  // Stacked Area Chart
  const stackedAreaOptions: ApexOptions = {
    chart: {
      height: 350,
      type: 'area',
      stacked: true,
      toolbar: {
        show: false,
      },
    },
    colors: ['#5b69bc', '#10c469', '#35b8e0'],
    dataLabels: {
      enabled: false,
    },
    stroke: {
      curve: 'smooth',
      width: 2,
    },
    fill: {
      type: 'gradient',
      gradient: {
        opacityFrom: 0.6,
        opacityTo: 0.8,
      },
    },
    legend: {
      position: 'top',
      horizontalAlign: 'left',
    },
    xaxis: {
      type: 'datetime',
      categories: [
        '2024-01-01',
        '2024-01-02',
        '2024-01-03',
        '2024-01-04',
        '2024-01-05',
        '2024-01-06',
        '2024-01-07',
      ],
    },
  };

  const stackedAreaSeries = [
    {
      name: 'South',
      data: [31, 40, 28, 51, 42, 109, 100],
    },
    {
      name: 'North',
      data: [11, 32, 45, 32, 34, 52, 41],
    },
    {
      name: 'Central',
      data: [15, 11, 32, 18, 9, 24, 11],
    },
  ];

  // Negative Area Chart
  const negativeAreaOptions: ApexOptions = {
    chart: {
      height: 350,
      type: 'area',
      toolbar: {
        show: false,
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      curve: 'straight',
      width: 2,
    },
    colors: ['#5b69bc', '#ff5b5b'],
    xaxis: {
      type: 'datetime',
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
    },
    yaxis: {
      tickAmount: 4,
      floating: false,
    },
    fill: {
      opacity: 0.5,
    },
  };

  const negativeAreaSeries = [
    {
      name: 'North',
      data: [
        { x: '2024-01-01', y: 300 },
        { x: '2024-01-02', y: 240 },
        { x: '2024-01-03', y: 350 },
        { x: '2024-01-04', y: 300 },
        { x: '2024-01-05', y: 250 },
        { x: '2024-01-06', y: 280 },
      ],
    },
    {
      name: 'South',
      data: [
        { x: '2024-01-01', y: -150 },
        { x: '2024-01-02', y: -180 },
        { x: '2024-01-03', y: -125 },
        { x: '2024-01-04', y: -200 },
        { x: '2024-01-05', y: -175 },
        { x: '2024-01-06', y: -130 },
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
                <li className="breadcrumb-item active">Area Charts</li>
              </ol>
            </div>
            <h4 className="page-title">Area Charts</h4>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-4">Basic Area Chart</h4>
              <Chart options={basicAreaOptions} series={basicAreaSeries} type="area" height={350} />
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-4">Spline Area Chart</h4>
              <Chart options={splineAreaOptions} series={splineAreaSeries} type="area" height={350} />
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-4">Stacked Area Chart</h4>
              <Chart options={stackedAreaOptions} series={stackedAreaSeries} type="area" height={350} />
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-4">Area with Negative Values</h4>
              <Chart options={negativeAreaOptions} series={negativeAreaSeries} type="area" height={350} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AreaChart;
