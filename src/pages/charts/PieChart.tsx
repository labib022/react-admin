import React from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';

const PieChart: React.FC = () => {
  // Simple Pie Chart
  const simplePieOptions: ApexOptions = {
    chart: {
      type: 'pie',
      height: 320,
    },
    labels: ['Team A', 'Team B', 'Team C', 'Team D', 'Team E'],
    colors: ['#5b69bc', '#10c469', '#35b8e0', '#f9c851', '#ff5b5b'],
    legend: {
      show: true,
      position: 'bottom',
    },
    dataLabels: {
      enabled: true,
      dropShadow: {
        enabled: false,
      },
    },
    responsive: [
      {
        breakpoint: 480,
        options: {
          chart: {
            width: 200,
          },
          legend: {
            position: 'bottom',
          },
        },
      },
    ],
  };

  const simplePieSeries = [44, 55, 13, 43, 22];

  // Simple Donut Chart
  const simpleDonutOptions: ApexOptions = {
    chart: {
      type: 'donut',
      height: 320,
    },
    labels: ['Team A', 'Team B', 'Team C', 'Team D', 'Team E'],
    colors: ['#5b69bc', '#10c469', '#35b8e0', '#f9c851', '#ff5b5b'],
    legend: {
      show: true,
      position: 'bottom',
    },
    dataLabels: {
      enabled: true,
      dropShadow: {
        enabled: false,
      },
    },
    responsive: [
      {
        breakpoint: 480,
        options: {
          chart: {
            width: 200,
          },
          legend: {
            position: 'bottom',
          },
        },
      },
    ],
  };

  const simpleDonutSeries = [44, 55, 41, 17, 15];

  // Monochrome Pie
  const monochromePieOptions: ApexOptions = {
    chart: {
      type: 'pie',
      height: 320,
    },
    labels: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    theme: {
      monochrome: {
        enabled: true,
        color: '#5b69bc',
      },
    },
    legend: {
      show: true,
      position: 'bottom',
    },
    dataLabels: {
      enabled: true,
      dropShadow: {
        enabled: false,
      },
    },
    responsive: [
      {
        breakpoint: 480,
        options: {
          chart: {
            width: 200,
          },
          legend: {
            position: 'bottom',
          },
        },
      },
    ],
  };

  const monochromePieSeries = [25, 15, 44, 55, 41];

  // Gradient Donut
  const gradientDonutOptions: ApexOptions = {
    chart: {
      type: 'donut',
      height: 320,
    },
    labels: ['Download Sales', 'In-Store Sales', 'Mail Sales'],
    colors: ['#5b69bc', '#10c469', '#35b8e0'],
    legend: {
      show: true,
      position: 'bottom',
    },
    plotOptions: {
      pie: {
        startAngle: -90,
        endAngle: 270,
      },
    },
    dataLabels: {
      enabled: true,
      dropShadow: {
        enabled: false,
      },
    },
    fill: {
      type: 'gradient',
    },
    responsive: [
      {
        breakpoint: 480,
        options: {
          chart: {
            width: 200,
          },
          legend: {
            position: 'bottom',
          },
        },
      },
    ],
  };

  const gradientDonutSeries = [70, 40, 60];

  // Patterned Donut
  const patternedDonutOptions: ApexOptions = {
    chart: {
      type: 'donut',
      height: 320,
    },
    labels: ['Vine', 'Apple', 'Orange', 'Mango'],
    colors: ['#5b69bc', '#10c469', '#f9c851', '#ff5b5b'],
    legend: {
      show: true,
      position: 'bottom',
    },
    dataLabels: {
      enabled: true,
      dropShadow: {
        enabled: false,
      },
    },
    fill: {
      type: 'pattern',
      opacity: 1,
      pattern: {
        style: ['verticalLines', 'squares', 'horizontalLines', 'circles'],
      },
    },
    responsive: [
      {
        breakpoint: 480,
        options: {
          chart: {
            width: 200,
          },
          legend: {
            position: 'bottom',
          },
        },
      },
    ],
  };

  const patternedDonutSeries = [44, 55, 41, 67];

  // Semi Donut
  const semiDonutOptions: ApexOptions = {
    chart: {
      type: 'donut',
      height: 320,
    },
    labels: ['Vine', 'Apple', 'Orange', 'Mango'],
    colors: ['#5b69bc', '#10c469', '#f9c851', '#ff5b5b'],
    legend: {
      show: true,
      position: 'bottom',
    },
    plotOptions: {
      pie: {
        startAngle: -90,
        endAngle: 90,
        offsetY: 10,
      },
    },
    grid: {
      padding: {
        bottom: -80,
      },
    },
    dataLabels: {
      enabled: true,
      dropShadow: {
        enabled: false,
      },
    },
    responsive: [
      {
        breakpoint: 480,
        options: {
          chart: {
            width: 200,
          },
          legend: {
            position: 'bottom',
          },
        },
      },
    ],
  };

  const semiDonutSeries = [44, 55, 41, 17];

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
                <li className="breadcrumb-item active">Pie Charts</li>
              </ol>
            </div>
            <h4 className="page-title">Pie Charts</h4>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-4">Simple Pie Chart</h4>
              <Chart options={simplePieOptions} series={simplePieSeries} type="pie" height={320} />
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-4">Simple Donut Chart</h4>
              <Chart options={simpleDonutOptions} series={simpleDonutSeries} type="donut" height={320} />
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-4">Monochrome Pie Chart</h4>
              <Chart options={monochromePieOptions} series={monochromePieSeries} type="pie" height={320} />
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-4">Gradient Donut Chart</h4>
              <Chart options={gradientDonutOptions} series={gradientDonutSeries} type="donut" height={320} />
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-4">Patterned Donut Chart</h4>
              <Chart options={patternedDonutOptions} series={patternedDonutSeries} type="donut" height={320} />
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-4">Semi Donut Chart</h4>
              <Chart options={semiDonutOptions} series={semiDonutSeries} type="donut" height={320} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PieChart;
