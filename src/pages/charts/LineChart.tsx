import React from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';

const LineChart: React.FC = () => {
  // Basic Line Chart
  const basicLineOptions: ApexOptions = {
    chart: {
      height: 350,
      type: 'line',
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
    },
    colors: ['#5b69bc'],
    dataLabels: {
      enabled: false,
    },
    stroke: {
      curve: 'straight',
      width: 3,
    },
    grid: {
      row: {
        colors: ['transparent', 'transparent'],
        opacity: 0.2,
      },
      borderColor: '#f1f3fa',
    },
    xaxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
    },
  };

  const basicLineSeries = [
    {
      name: 'Desktops',
      data: [10, 41, 35, 51, 49, 62, 69, 91, 148],
    },
  ];

  // Line with Data Labels
  const dataLabelsLineOptions: ApexOptions = {
    chart: {
      height: 350,
      type: 'line',
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
    },
    colors: ['#5b69bc', '#10c469'],
    dataLabels: {
      enabled: true,
    },
    stroke: {
      curve: 'smooth',
      width: 3,
    },
    grid: {
      borderColor: '#f1f3fa',
    },
    xaxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    },
    legend: {
      position: 'top',
    },
  };

  const dataLabelsLineSeries = [
    {
      name: 'High - 2024',
      data: [28, 29, 33, 36, 32, 32, 33, 34, 35, 37, 38, 40],
    },
    {
      name: 'Low - 2024',
      data: [12, 11, 14, 18, 17, 13, 13, 12, 14, 15, 18, 20],
    },
  ];

  // Zoomable Line Chart
  const zoomableLineOptions: ApexOptions = {
    chart: {
      height: 350,
      type: 'line',
      toolbar: {
        show: true,
        tools: {
          download: true,
          selection: true,
          zoom: true,
          zoomin: true,
          zoomout: true,
          pan: true,
          reset: true,
        },
      },
    },
    colors: ['#5b69bc'],
    dataLabels: {
      enabled: false,
    },
    stroke: {
      curve: 'straight',
      width: 2,
    },
    grid: {
      borderColor: '#f1f3fa',
    },
    xaxis: {
      type: 'datetime',
    },
  };

  const zoomableLineSeries = [
    {
      name: 'Stock Price',
      data: [
        [1609459200000, 32],
        [1612137600000, 34],
        [1614556800000, 37],
        [1617235200000, 35],
        [1619827200000, 42],
        [1622505600000, 48],
        [1625097600000, 52],
        [1627776000000, 49],
        [1630454400000, 55],
        [1633046400000, 60],
        [1635724800000, 58],
        [1638316800000, 62],
      ],
    },
  ];

  // Dashed Line Chart
  const dashedLineOptions: ApexOptions = {
    chart: {
      height: 350,
      type: 'line',
      toolbar: {
        show: false,
      },
    },
    colors: ['#5b69bc', '#10c469', '#f9c851'],
    dataLabels: {
      enabled: false,
    },
    stroke: {
      width: [3, 3, 3],
      curve: 'smooth',
      dashArray: [0, 8, 5],
    },
    legend: {
      position: 'top',
    },
    grid: {
      borderColor: '#f1f3fa',
    },
    xaxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    },
    tooltip: {
      y: [
        {
          title: {
            formatter: (seriesName) => seriesName + ' (Solid)',
          },
        },
        {
          title: {
            formatter: (seriesName) => seriesName + ' (Dashed 8px)',
          },
        },
        {
          title: {
            formatter: (seriesName) => seriesName + ' (Dashed 5px)',
          },
        },
      ],
    },
  };

  const dashedLineSeries = [
    {
      name: 'Session Duration',
      data: [45, 52, 38, 24, 33, 26, 21, 20, 6, 8, 15, 10],
    },
    {
      name: 'Page Views',
      data: [35, 41, 62, 42, 13, 18, 29, 37, 36, 51, 32, 35],
    },
    {
      name: 'Total Visits',
      data: [87, 57, 74, 99, 75, 38, 62, 47, 82, 56, 45, 47],
    },
  ];

  // Step Line Chart
  const stepLineOptions: ApexOptions = {
    chart: {
      height: 350,
      type: 'line',
      toolbar: {
        show: false,
      },
    },
    colors: ['#5b69bc'],
    stroke: {
      curve: 'stepline',
      width: 3,
    },
    dataLabels: {
      enabled: false,
    },
    grid: {
      borderColor: '#f1f3fa',
    },
    xaxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
    },
  };

  const stepLineSeries = [
    {
      name: 'Steps',
      data: [34, 44, 54, 21, 12, 43, 33, 23, 66],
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
                <li className="breadcrumb-item active">Line Charts</li>
              </ol>
            </div>
            <h4 className="page-title">Line Charts</h4>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-4">Basic Line Chart</h4>
              <Chart options={basicLineOptions} series={basicLineSeries} type="line" height={350} />
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-4">Line with Data Labels</h4>
              <Chart options={dataLabelsLineOptions} series={dataLabelsLineSeries} type="line" height={350} />
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-4">Zoomable Line Chart</h4>
              <Chart options={zoomableLineOptions} series={zoomableLineSeries} type="line" height={350} />
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-4">Dashed Line Chart</h4>
              <Chart options={dashedLineOptions} series={dashedLineSeries} type="line" height={350} />
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-4">Stepline Chart</h4>
              <Chart options={stepLineOptions} series={stepLineSeries} type="line" height={350} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LineChart;
