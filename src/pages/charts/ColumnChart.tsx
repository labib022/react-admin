import React from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';

const ColumnChart: React.FC = () => {
  // Basic Column Chart
  const basicColumnOptions: ApexOptions = {
    chart: {
      height: 350,
      type: 'bar',
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '55%',
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: true,
      width: 2,
      colors: ['transparent'],
    },
    colors: ['#5b69bc', '#10c469', '#35b8e0'],
    xaxis: {
      categories: ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
    },
    yaxis: {
      title: {
        text: '$ (thousands)',
      },
    },
    fill: {
      opacity: 1,
    },
    tooltip: {
      y: {
        formatter: (val) => '$ ' + val + ' thousands',
      },
    },
    legend: {
      position: 'top',
    },
  };

  const basicColumnSeries = [
    {
      name: 'Net Profit',
      data: [44, 55, 57, 56, 61, 58, 63, 60, 66],
    },
    {
      name: 'Revenue',
      data: [76, 85, 101, 98, 87, 105, 91, 114, 94],
    },
    {
      name: 'Free Cash Flow',
      data: [35, 41, 36, 26, 45, 48, 52, 53, 41],
    },
  ];

  // Stacked Column Chart
  const stackedColumnOptions: ApexOptions = {
    chart: {
      height: 350,
      type: 'bar',
      stacked: true,
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '40%',
      },
    },
    colors: ['#5b69bc', '#10c469', '#35b8e0', '#f9c851'],
    xaxis: {
      categories: ['Q1', 'Q2', 'Q3', 'Q4'],
    },
    legend: {
      position: 'top',
    },
    fill: {
      opacity: 1,
    },
  };

  const stackedColumnSeries = [
    {
      name: 'Product A',
      data: [44, 55, 41, 67],
    },
    {
      name: 'Product B',
      data: [13, 23, 20, 8],
    },
    {
      name: 'Product C',
      data: [11, 17, 15, 15],
    },
    {
      name: 'Product D',
      data: [21, 7, 25, 13],
    },
  ];

  // 100% Stacked Column Chart
  const stacked100ColumnOptions: ApexOptions = {
    chart: {
      height: 350,
      type: 'bar',
      stacked: true,
      stackType: '100%',
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '40%',
      },
    },
    colors: ['#5b69bc', '#10c469', '#35b8e0', '#f9c851'],
    xaxis: {
      categories: ['Q1', 'Q2', 'Q3', 'Q4'],
    },
    legend: {
      position: 'top',
    },
    fill: {
      opacity: 1,
    },
  };

  const stacked100ColumnSeries = [
    {
      name: 'Product A',
      data: [44, 55, 41, 67],
    },
    {
      name: 'Product B',
      data: [13, 23, 20, 8],
    },
    {
      name: 'Product C',
      data: [11, 17, 15, 15],
    },
    {
      name: 'Product D',
      data: [21, 7, 25, 13],
    },
  ];

  // Column with Negative Values
  const negativeColumnOptions: ApexOptions = {
    chart: {
      height: 350,
      type: 'bar',
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '55%',
        colors: {
          ranges: [
            {
              from: -100,
              to: -46,
              color: '#ff5b5b',
            },
            {
              from: -45,
              to: 0,
              color: '#f9c851',
            },
          ],
        },
      },
    },
    dataLabels: {
      enabled: false,
    },
    colors: ['#5b69bc'],
    xaxis: {
      categories: ['2014', '2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023'],
    },
    yaxis: {
      title: {
        text: 'Growth',
      },
    },
  };

  const negativeColumnSeries = [
    {
      name: 'Cash Flow',
      data: [1.45, 5.42, -5.9, -0.42, -12.6, -18.1, -18.2, -14.16, 11.1, 2.4],
    },
  ];

  // Column with Rotated Labels
  const rotatedColumnOptions: ApexOptions = {
    chart: {
      height: 350,
      type: 'bar',
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
      bar: {
        columnWidth: '45%',
        distributed: true,
      },
    },
    dataLabels: {
      enabled: false,
    },
    colors: ['#5b69bc', '#10c469', '#35b8e0', '#f9c851', '#ff5b5b', '#6c757d', '#5b69bc', '#10c469', '#35b8e0', '#f9c851', '#ff5b5b', '#6c757d'],
    legend: {
      show: false,
    },
    xaxis: {
      categories: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
      labels: {
        rotate: -45,
      },
    },
  };

  const rotatedColumnSeries = [
    {
      data: [21, 22, 10, 28, 16, 21, 13, 30, 25, 18, 14, 20],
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
                <li className="breadcrumb-item active">Column Charts</li>
              </ol>
            </div>
            <h4 className="page-title">Column Charts</h4>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-4">Basic Column Chart</h4>
              <Chart options={basicColumnOptions} series={basicColumnSeries} type="bar" height={350} />
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-4">Stacked Column Chart</h4>
              <Chart options={stackedColumnOptions} series={stackedColumnSeries} type="bar" height={350} />
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-4">100% Stacked Column Chart</h4>
              <Chart options={stacked100ColumnOptions} series={stacked100ColumnSeries} type="bar" height={350} />
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-4">Column with Negative Values</h4>
              <Chart options={negativeColumnOptions} series={negativeColumnSeries} type="bar" height={350} />
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-4">Column with Rotated Labels</h4>
              <Chart options={rotatedColumnOptions} series={rotatedColumnSeries} type="bar" height={350} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ColumnChart;
