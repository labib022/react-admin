import React from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';

const BarChart: React.FC = () => {
  // Basic Bar Chart
  const basicBarOptions: ApexOptions = {
    chart: {
      type: 'bar',
      height: 380,
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
      bar: {
        horizontal: true,
      },
    },
    dataLabels: {
      enabled: false,
    },
    colors: ['#5b69bc'],
    xaxis: {
      categories: ['South Korea', 'Canada', 'United Kingdom', 'Netherlands', 'Italy', 'France', 'Japan', 'United States', 'China', 'Germany'],
    },
    grid: {
      borderColor: '#f1f3fa',
    },
  };

  const basicBarSeries = [
    {
      data: [400, 430, 448, 470, 540, 580, 690, 1100, 1200, 1380],
    },
  ];

  // Grouped Bar Chart
  const groupedBarOptions: ApexOptions = {
    chart: {
      type: 'bar',
      height: 380,
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
      bar: {
        horizontal: true,
        dataLabels: {
          position: 'top',
        },
      },
    },
    dataLabels: {
      enabled: true,
      offsetX: -6,
      style: {
        fontSize: '12px',
        colors: ['#fff'],
      },
    },
    stroke: {
      show: true,
      width: 1,
      colors: ['#fff'],
    },
    tooltip: {
      shared: true,
      intersect: false,
    },
    colors: ['#5b69bc', '#10c469'],
    xaxis: {
      categories: [2001, 2002, 2003, 2004, 2005, 2006, 2007],
    },
  };

  const groupedBarSeries = [
    {
      name: 'Series 1',
      data: [44, 55, 41, 64, 22, 43, 21],
    },
    {
      name: 'Series 2',
      data: [53, 32, 33, 52, 13, 44, 32],
    },
  ];

  // Stacked Bar Chart
  const stackedBarOptions: ApexOptions = {
    chart: {
      type: 'bar',
      height: 380,
      stacked: true,
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
      bar: {
        horizontal: true,
        barHeight: '80%',
      },
    },
    stroke: {
      width: 1,
      colors: ['#fff'],
    },
    colors: ['#5b69bc', '#10c469', '#35b8e0', '#ff5b5b', '#f9c851'],
    xaxis: {
      categories: ['Q1', 'Q2', 'Q3', 'Q4'],
    },
    tooltip: {
      y: {
        formatter: (val) => val + 'K',
      },
    },
    fill: {
      opacity: 1,
    },
    legend: {
      position: 'top',
      horizontalAlign: 'left',
    },
  };

  const stackedBarSeries = [
    {
      name: 'Marine Sprite',
      data: [44, 55, 41, 37],
    },
    {
      name: 'Striking Calf',
      data: [53, 32, 33, 52],
    },
    {
      name: 'Tank Picture',
      data: [12, 17, 11, 9],
    },
    {
      name: 'Bucket Slope',
      data: [9, 7, 5, 8],
    },
    {
      name: 'Reborn Kid',
      data: [25, 12, 19, 32],
    },
  ];

  // Stacked 100% Bar Chart
  const stacked100BarOptions: ApexOptions = {
    chart: {
      type: 'bar',
      height: 380,
      stacked: true,
      stackType: '100%',
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
      bar: {
        horizontal: true,
      },
    },
    stroke: {
      width: 1,
      colors: ['#fff'],
    },
    colors: ['#5b69bc', '#10c469', '#35b8e0', '#ff5b5b', '#f9c851'],
    xaxis: {
      categories: ['Q1', 'Q2', 'Q3', 'Q4'],
    },
    tooltip: {
      y: {
        formatter: (val) => val + 'K',
      },
    },
    fill: {
      opacity: 1,
    },
    legend: {
      position: 'top',
      horizontalAlign: 'left',
    },
  };

  const stacked100BarSeries = [
    {
      name: 'Marine Sprite',
      data: [44, 55, 41, 37],
    },
    {
      name: 'Striking Calf',
      data: [53, 32, 33, 52],
    },
    {
      name: 'Tank Picture',
      data: [12, 17, 11, 9],
    },
    {
      name: 'Bucket Slope',
      data: [9, 7, 5, 8],
    },
    {
      name: 'Reborn Kid',
      data: [25, 12, 19, 32],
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
                <li className="breadcrumb-item active">Bar Charts</li>
              </ol>
            </div>
            <h4 className="page-title">Bar Charts</h4>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-4">Basic Bar Chart</h4>
              <Chart options={basicBarOptions} series={basicBarSeries} type="bar" height={380} />
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-4">Grouped Bar Chart</h4>
              <Chart options={groupedBarOptions} series={groupedBarSeries} type="bar" height={380} />
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-4">Stacked Bar Chart</h4>
              <Chart options={stackedBarOptions} series={stackedBarSeries} type="bar" height={380} />
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-4">100% Stacked Bar Chart</h4>
              <Chart options={stacked100BarOptions} series={stacked100BarSeries} type="bar" height={380} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BarChart;
