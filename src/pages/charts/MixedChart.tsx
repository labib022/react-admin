import React from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';

const MixedChart: React.FC = () => {
  // Line & Column Chart
  const lineColumnOptions: ApexOptions = {
    chart: {
      height: 350,
      type: 'line',
      toolbar: {
        show: false,
      },
    },
    stroke: {
      width: [0, 4],
    },
    colors: ['#5b69bc', '#10c469'],
    dataLabels: {
      enabled: true,
      enabledOnSeries: [1],
    },
    labels: ['01 Jan', '02 Jan', '03 Jan', '04 Jan', '05 Jan', '06 Jan', '07 Jan', '08 Jan', '09 Jan', '10 Jan', '11 Jan', '12 Jan'],
    xaxis: {
      type: 'datetime',
    },
    yaxis: [
      {
        title: {
          text: 'Website Blog',
        },
      },
      {
        opposite: true,
        title: {
          text: 'Social Media',
        },
      },
    ],
    legend: {
      position: 'top',
    },
  };

  const lineColumnSeries = [
    {
      name: 'Website Blog',
      type: 'column',
      data: [440, 505, 414, 671, 227, 413, 201, 352, 752, 320, 257, 160],
    },
    {
      name: 'Social Media',
      type: 'line',
      data: [23, 42, 35, 27, 43, 22, 17, 31, 22, 22, 12, 16],
    },
  ];

  // Line & Area Chart
  const lineAreaOptions: ApexOptions = {
    chart: {
      height: 350,
      type: 'line',
      toolbar: {
        show: false,
      },
    },
    stroke: {
      curve: 'smooth',
      width: [3, 3],
    },
    fill: {
      type: ['solid', 'gradient'],
      opacity: [0.35, 1],
      gradient: {
        inverseColors: false,
        shade: 'light',
        type: 'vertical',
        opacityFrom: 0.85,
        opacityTo: 0.55,
      },
    },
    colors: ['#5b69bc', '#35b8e0'],
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    markers: {
      size: 0,
    },
    legend: {
      position: 'top',
    },
    xaxis: {
      type: 'category',
    },
    tooltip: {
      shared: true,
      intersect: false,
    },
  };

  const lineAreaSeries = [
    {
      name: 'Team A',
      type: 'area',
      data: [44, 55, 31, 47, 31, 43, 26, 41, 31, 47, 33, 40],
    },
    {
      name: 'Team B',
      type: 'line',
      data: [55, 69, 45, 61, 43, 54, 37, 52, 44, 61, 43, 50],
    },
  ];

  // Line, Column & Area Chart
  const allMixedOptions: ApexOptions = {
    chart: {
      height: 350,
      type: 'line',
      stacked: false,
      toolbar: {
        show: false,
      },
    },
    stroke: {
      width: [0, 2, 5],
      curve: 'smooth',
    },
    plotOptions: {
      bar: {
        columnWidth: '50%',
      },
    },
    fill: {
      opacity: [0.85, 0.25, 1],
      gradient: {
        inverseColors: false,
        shade: 'light',
        type: 'vertical',
        opacityFrom: 0.85,
        opacityTo: 0.55,
      },
    },
    colors: ['#5b69bc', '#10c469', '#ff5b5b'],
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    markers: {
      size: 0,
    },
    xaxis: {
      type: 'category',
    },
    yaxis: {
      title: {
        text: 'Points',
      },
      min: 0,
    },
    legend: {
      position: 'top',
    },
    tooltip: {
      shared: true,
      intersect: false,
    },
  };

  const allMixedSeries = [
    {
      name: 'Column',
      type: 'column',
      data: [23, 11, 22, 27, 13, 22, 37, 21, 44, 22, 30, 25],
    },
    {
      name: 'Area',
      type: 'area',
      data: [44, 55, 41, 67, 22, 43, 21, 41, 56, 27, 43, 45],
    },
    {
      name: 'Line',
      type: 'line',
      data: [30, 25, 36, 30, 45, 35, 64, 52, 59, 36, 39, 51],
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
                <li className="breadcrumb-item active">Mixed Charts</li>
              </ol>
            </div>
            <h4 className="page-title">Mixed Charts</h4>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-4">Line & Column Chart</h4>
              <Chart options={lineColumnOptions} series={lineColumnSeries} type="line" height={350} />
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-4">Line & Area Chart</h4>
              <Chart options={lineAreaOptions} series={lineAreaSeries} type="line" height={350} />
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-4">All Mixed Chart</h4>
              <Chart options={allMixedOptions} series={allMixedSeries} type="line" height={350} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MixedChart;
