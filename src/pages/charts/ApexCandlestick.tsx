import React from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';

const ApexCandlestick: React.FC = () => {
  // Sample OHLC data
  const seriesData = [
    { x: new Date(1538778600000), y: [6629.81, 6650.5, 6623.04, 6633.33] },
    { x: new Date(1538780400000), y: [6632.01, 6643.59, 6620, 6630.11] },
    { x: new Date(1538782200000), y: [6630.71, 6648.95, 6623.34, 6635.65] },
    { x: new Date(1538784000000), y: [6635.65, 6651, 6629.67, 6638.24] },
    { x: new Date(1538785800000), y: [6638.24, 6640, 6620, 6624.47] },
    { x: new Date(1538787600000), y: [6624.53, 6636.03, 6621.68, 6624.31] },
    { x: new Date(1538789400000), y: [6624.61, 6632.2, 6617, 6626.02] },
    { x: new Date(1538791200000), y: [6627, 6627.62, 6584.22, 6603.02] },
    { x: new Date(1538793000000), y: [6605, 6608.03, 6598.95, 6604.01] },
    { x: new Date(1538794800000), y: [6604.5, 6614.4, 6602.26, 6608.02] },
    { x: new Date(1538796600000), y: [6608.02, 6610.68, 6601.99, 6608.91] },
    { x: new Date(1538798400000), y: [6608.91, 6618.99, 6608.01, 6612] },
    { x: new Date(1538800200000), y: [6612, 6615.13, 6605.09, 6612] },
    { x: new Date(1538802000000), y: [6612, 6624.12, 6608.43, 6622.95] },
    { x: new Date(1538803800000), y: [6623.91, 6623.91, 6615, 6615.67] },
    { x: new Date(1538805600000), y: [6618.69, 6618.74, 6610, 6610.4] },
    { x: new Date(1538807400000), y: [6611, 6622.78, 6610.4, 6614.9] },
    { x: new Date(1538809200000), y: [6614.9, 6626.2, 6613.33, 6623.45] },
    { x: new Date(1538811000000), y: [6623.48, 6627, 6618.38, 6620.35] },
    { x: new Date(1538812800000), y: [6619.43, 6620.35, 6610.05, 6615.53] }
  ];

  const seriesDataLinear = [
    { x: new Date(1538778600000), y: 10000000 },
    { x: new Date(1538780400000), y: 11000000 },
    { x: new Date(1538782200000), y: 12000000 },
    { x: new Date(1538784000000), y: 13000000 },
    { x: new Date(1538785800000), y: 12500000 },
    { x: new Date(1538787600000), y: 11500000 },
    { x: new Date(1538789400000), y: 10500000 },
    { x: new Date(1538791200000), y: 11200000 },
    { x: new Date(1538793000000), y: 10800000 },
    { x: new Date(1538794800000), y: 11400000 },
    { x: new Date(1538796600000), y: 10900000 },
    { x: new Date(1538798400000), y: 12100000 },
    { x: new Date(1538800200000), y: 11800000 },
    { x: new Date(1538802000000), y: 12300000 },
    { x: new Date(1538803800000), y: 11600000 },
    { x: new Date(1538805600000), y: 10700000 },
    { x: new Date(1538807400000), y: 11300000 },
    { x: new Date(1538809200000), y: 12000000 },
    { x: new Date(1538811000000), y: 11700000 },
    { x: new Date(1538812800000), y: 10900000 }
  ];

  const simpleCandlestickOptions: ApexOptions = {
    chart: {
      height: 400,
      type: 'candlestick'
    },
    plotOptions: {
      candlestick: {
        colors: {
          upward: '#10c469',
          downward: '#fa5c7c'
        }
      }
    },
    stroke: {
      show: true,
      colors: ['#f1f3fa'],
      width: 1
    },
    xaxis: {
      type: 'datetime'
    },
    grid: {
      borderColor: '#f1f3fa'
    }
  };

  const simpleCandlestickSeries = [
    {
      data: seriesData
    }
  ];

  const comboCandlestickOptions: ApexOptions = {
    chart: {
      height: 240,
      type: 'candlestick',
      toolbar: {
        show: false
      },
      zoom: {
        enabled: false
      }
    },
    series: [
      {
        data: seriesData
      }
    ],
    plotOptions: {
      candlestick: {
        colors: {
          upward: '#10c469',
          downward: '#fa5c7c'
        }
      }
    },
    xaxis: {
      type: 'datetime'
    },
    grid: {
      borderColor: '#f1f3fa'
    }
  };

  const comboBarOptions: ApexOptions = {
    chart: {
      height: 160,
      type: 'bar',
      toolbar: {
        show: false,
        autoSelected: 'selection'
      },
      selection: {
        xaxis: {
          min: new Date('20 Jan 2017').getTime(),
          max: new Date('10 Dec 2017').getTime()
        },
        fill: {
          color: '#35b8e0',
          opacity: 0.4
        },
        stroke: {
          color: '#35b8e0'
        }
      }
    },
    dataLabels: {
      enabled: false
    },
    plotOptions: {
      bar: {
        columnWidth: '80%',
        colors: {
          ranges: [
            {
              from: -1000,
              to: 0,
              color: '#5b69bc'
            },
            {
              from: 1,
              to: 10000,
              color: '#f9c851'
            }
          ]
        }
      }
    },
    xaxis: {
      type: 'datetime',
      axisBorder: {
        offsetX: 13
      }
    },
    yaxis: {
      labels: {
        show: false
      }
    },
    grid: {
      borderColor: '#f1f3fa'
    }
  };

  const comboBarSeries = [
    {
      name: 'volume',
      data: seriesDataLinear
    }
  ];

  const xAxisCandlestickOptions: ApexOptions = {
    chart: {
      height: 380,
      type: 'candlestick'
    },
    title: {
      text: 'CandleStick Chart - Category X-axis',
      align: 'left'
    },
    grid: {
      padding: {
        top: 0,
        right: -2,
        bottom: -25,
        left: 0
      }
    },
    annotations: {
      xaxis: [
        {
          x: 'Oct 06 14:00',
          borderColor: '#5b69bc',
          label: {
            borderColor: '#5b69bc',
            style: {
              fontSize: '12px',
              color: '#fff',
              background: '#5b69bc'
            },
            orientation: 'horizontal',
            offsetY: 7,
            text: 'Annotation Test'
          }
        }
      ]
    },
    plotOptions: {
      candlestick: {
        colors: {
          upward: '#10c469',
          downward: '#fa5c7c'
        }
      }
    },
    tooltip: {
      enabled: true
    },
    colors: ['#5b69bc', '#10c469', '#fa5c7c'],
    xaxis: {
      type: 'category'
    },
    yaxis: {
      tooltip: {
        enabled: true
      }
    }
  };

  const xAxisCandlestickSeries = [
    {
      name: 'candle',
      data: seriesData.slice(0, 15)
    }
  ];

  const candlestickWithLineOptions: ApexOptions = {
    chart: {
      height: 380,
      type: 'line'
    },
    title: {
      text: 'CandleStick Chart',
      align: 'left'
    },
    stroke: {
      width: [3, 1]
    },
    legend: {
      show: true,
      horizontalAlign: 'center',
      offsetX: 0,
      offsetY: 5
    },
    grid: {
      padding: {
        top: 0,
        right: -2,
        bottom: 15,
        left: 10
      }
    },
    colors: ['#5b69bc', '#10c469', '#fa5c7c'],
    plotOptions: {
      candlestick: {
        colors: {
          upward: '#10c469',
          downward: '#fa5c7c'
        }
      }
    },
    tooltip: {
      shared: true
    },
    xaxis: {
      type: 'datetime'
    }
  };

  const candlestickWithLineSeries = [
    {
      name: 'Line',
      type: 'line' as const,
      data: [
        { x: new Date(1538778600000), y: 6604 },
        { x: new Date(1538782200000), y: 6602 },
        { x: new Date(1538814600000), y: 6607 },
        { x: new Date(1538884800000), y: 6620 }
      ]
    },
    {
      name: 'Candle',
      type: 'candlestick' as const,
      data: seriesData
    }
  ];

  return (
    <>
      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="header-title">Simple Candlestick Chart</h4>
              <div dir="ltr">
                <div id="simple-candlestick" className="apex-charts" data-colors="#10c469,#fa5c7c">
                  <Chart
                    options={simpleCandlestickOptions}
                    series={simpleCandlestickSeries}
                    type="candlestick"
                    height={400}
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
              <h4 className="header-title">Combo Candlestick Chart</h4>
              <div dir="ltr">
                <div id="combo-candlestick" className="apex-charts" data-colors="#10c469,#fa5c7c">
                  <Chart
                    options={comboCandlestickOptions}
                    series={comboCandlestickOptions.series}
                    type="candlestick"
                    height={240}
                  />
                </div>
                <div id="combo-bar-candlestick" className="apex-charts" data-colors="#5b69bc,#f9c851">
                  <Chart
                    options={comboBarOptions}
                    series={comboBarSeries}
                    type="bar"
                    height={160}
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
      {/* end row */}

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="header-title mb-3">Category X-Axis</h4>
              <div dir="ltr">
                <div
                  id="x-axis-candlestick"
                  className="apex-charts"
                  data-colors="#10c469,#fa5c7c,#5b69bc"
                >
                  <Chart
                    options={xAxisCandlestickOptions}
                    series={xAxisCandlestickSeries}
                    type="candlestick"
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
              <h4 className="header-title mb-3">Candlestick with Line</h4>
              <div dir="ltr">
                <div
                  id="candlestick-with-line"
                  className="apex-charts"
                  data-colors="#5b69bc,#10c469,#fa5c7c"
                >
                  <Chart
                    options={candlestickWithLineOptions}
                    series={candlestickWithLineSeries}
                    type="line"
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
      {/* end row */}
    </>
  );
};

export default ApexCandlestick;
