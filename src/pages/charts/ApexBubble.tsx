import React from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';

const ApexBubble: React.FC = () => {
  function generateData(baseval: number, count: number, yrange: { min: number; max: number }) {
    let i = 0;
    const series = [];
    while (i < count) {
      const x = Math.floor(Math.random() * 750) + 1;
      const y = Math.floor(Math.random() * (yrange.max - yrange.min + 1)) + yrange.min;
      const z = Math.floor(Math.random() * 61) + 15;
      series.push([x, y, z]);
      i++;
    }
    return series;
  }

  function generateData1(baseval: number, count: number, yrange: { min: number; max: number }) {
    let i = 0;
    const series = [];
    while (i < count) {
      const y = Math.floor(Math.random() * (yrange.max - yrange.min + 1)) + yrange.min;
      const z = Math.floor(Math.random() * 61) + 15;
      series.push([baseval, y, z]);
      baseval += 86400000;
      i++;
    }
    return series;
  }

  const simpleBubbleOptions: ApexOptions = {
    chart: {
      height: 380,
      type: 'bubble',
      toolbar: {
        show: false
      }
    },
    dataLabels: {
      enabled: false
    },
    fill: {
      opacity: 0.8
    },
    colors: ['#5b69bc', '#f9c851', '#fa5c7c'],
    xaxis: {
      tickAmount: 12,
      type: 'category'
    },
    yaxis: {
      max: 70
    },
    grid: {
      borderColor: '#f1f3fa',
      padding: {
        bottom: 5
      }
    },
    legend: {
      offsetY: 7
    }
  };

  const simpleBubbleSeries = [
    {
      name: 'Bubble 1',
      data: generateData(new Date('11 Feb 2017 GMT').getTime(), 20, { min: 10, max: 60 })
    },
    {
      name: 'Bubble 2',
      data: generateData(new Date('11 Feb 2017 GMT').getTime(), 20, { min: 10, max: 60 })
    },
    {
      name: 'Bubble 3',
      data: generateData(new Date('11 Feb 2017 GMT').getTime(), 20, { min: 10, max: 60 })
    }
  ];

  const secondBubbleOptions: ApexOptions = {
    chart: {
      height: 380,
      type: 'bubble',
      toolbar: {
        show: false
      }
    },
    dataLabels: {
      enabled: false
    },
    fill: {
      type: 'gradient'
    },
    colors: ['#5b69bc', '#10c469', '#fa5c7c', '#39afd1'],
    xaxis: {
      tickAmount: 12,
      type: 'datetime',
      labels: {
        rotate: 0
      }
    },
    yaxis: {
      max: 70
    },
    legend: {
      offsetY: 7
    },
    grid: {
      borderColor: '#f1f3fa',
      padding: {
        bottom: 5
      }
    }
  };

  const secondBubbleSeries = [
    {
      name: 'Product 1',
      data: generateData1(new Date('11 Feb 2017 GMT').getTime(), 20, { min: 10, max: 60 })
    },
    {
      name: 'Product 2',
      data: generateData1(new Date('11 Feb 2017 GMT').getTime(), 20, { min: 10, max: 60 })
    },
    {
      name: 'Product 3',
      data: generateData1(new Date('11 Feb 2017 GMT').getTime(), 20, { min: 10, max: 60 })
    },
    {
      name: 'Product 4',
      data: generateData1(new Date('11 Feb 2017 GMT').getTime(), 20, { min: 10, max: 60 })
    }
  ];

  return (
    <div className="row">
      <div className="col-xl-6">
        <div className="card">
          <div className="card-body">
            <h4 className="header-title">Simple Bubble Chart</h4>
            <div dir="ltr">
              <div id="simple-bubble" className="apex-charts" data-colors="#5b69bc,#f9c851,#fa5c7c">
                <Chart
                  options={simpleBubbleOptions}
                  series={simpleBubbleSeries}
                  type="bubble"
                  height={380}
                />
              </div>
            </div>
          </div>
          {/* end card body */}
        </div>
        {/* end card */}
      </div>
      {/* end col */}

      <div className="col-xl-6">
        <div className="card">
          <div className="card-body">
            <h4 className="header-title">3D Bubble Chart</h4>
            <div dir="ltr">
              <div
                id="second-bubble"
                className="apex-charts"
                data-colors="#5b69bc,#10c469,#fa5c7c,#39afd1"
              >
                <Chart
                  options={secondBubbleOptions}
                  series={secondBubbleSeries}
                  type="bubble"
                  height={380}
                />
              </div>
            </div>
          </div>
          {/* end card body */}
        </div>
        {/* end card */}
      </div>
      {/* end col */}
    </div>
    /* end row */
  );
};

export default ApexBubble;
