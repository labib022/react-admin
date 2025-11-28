import React from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';

const ApexBoxplot: React.FC = () => {
  const basicBoxplotOptions: ApexOptions = {
    chart: {
      type: 'boxPlot',
      height: 350,
      toolbar: {
        show: false
      }
    },
    plotOptions: {
      boxPlot: {
        colors: {
          upper: '#5b69bc',
          lower: '#10c469'
        }
      }
    },
    stroke: {
      colors: ['#a1a9b1']
    }
  };

  const basicBoxplotSeries = [
    {
      type: 'boxPlot' as const,
      data: [
        { x: 'Jan 2015', y: [54, 66, 69, 75, 88] },
        { x: 'Jan 2016', y: [43, 65, 69, 76, 81] },
        { x: 'Jan 2017', y: [31, 39, 45, 51, 59] },
        { x: 'Jan 2018', y: [39, 46, 55, 65, 71] },
        { x: 'Jan 2019', y: [29, 31, 35, 39, 44] },
        { x: 'Jan 2020', y: [41, 49, 58, 61, 67] },
        { x: 'Jan 2021', y: [54, 59, 66, 71, 88] }
      ]
    }
  ];

  const scatterBoxplotOptions: ApexOptions = {
    chart: {
      type: 'boxPlot',
      height: 350
    },
    colors: ['#fa5c7c', '#35b8e0'],
    stroke: {
      colors: ['#a1a9b1']
    },
    legend: {
      offsetY: 10
    },
    xaxis: {
      type: 'datetime',
      tooltip: {
        formatter: function (val) {
          return new Date(val).getFullYear().toString();
        }
      }
    },
    grid: {
      padding: {
        bottom: 5
      }
    },
    tooltip: {
      shared: false,
      intersect: true
    },
    plotOptions: {
      boxPlot: {
        colors: {
          upper: '#fa5c7c',
          lower: '#35b8e0'
        }
      }
    }
  };

  const scatterBoxplotSeries = [
    {
      name: 'Box',
      type: 'boxPlot' as const,
      data: [
        { x: new Date('2017-01-01').getTime(), y: [54, 66, 69, 75, 88] },
        { x: new Date('2018-01-01').getTime(), y: [43, 65, 69, 76, 81] },
        { x: new Date('2019-01-01').getTime(), y: [31, 39, 45, 51, 59] },
        { x: new Date('2020-01-01').getTime(), y: [39, 46, 55, 65, 71] },
        { x: new Date('2021-01-01').getTime(), y: [29, 31, 35, 39, 44] }
      ]
    },
    {
      name: 'Outliers',
      type: 'scatter' as const,
      data: [
        { x: new Date('2017-01-01').getTime(), y: 32 },
        { x: new Date('2018-01-01').getTime(), y: 25 },
        { x: new Date('2019-01-01').getTime(), y: 64 },
        { x: new Date('2020-01-01').getTime(), y: 27 },
        { x: new Date('2020-01-01').getTime(), y: 78 },
        { x: new Date('2021-01-01').getTime(), y: 15 }
      ]
    }
  ];

  const horizontalBoxplotOptions: ApexOptions = {
    chart: {
      type: 'boxPlot',
      height: 350
    },
    plotOptions: {
      bar: {
        horizontal: true,
        barHeight: '50%'
      },
      boxPlot: {
        colors: {
          upper: '#5b69bc',
          lower: '#10c469'
        }
      }
    },
    xaxis: {
      axisBorder: {
        show: false
      }
    },
    stroke: {
      colors: ['#a1a9b1']
    }
  };

  const horizontalBoxplotSeries = [
    {
      data: [
        { x: 'Category A', y: [54, 66, 69, 75, 88] },
        { x: 'Category B', y: [43, 65, 69, 76, 81] },
        { x: 'Category C', y: [31, 39, 45, 51, 59] },
        { x: 'Category D', y: [39, 46, 55, 65, 71] },
        { x: 'Category E', y: [29, 31, 35, 39, 44] },
        { x: 'Category F', y: [41, 49, 58, 61, 67] },
        { x: 'Category G', y: [54, 59, 66, 71, 88] }
      ]
    }
  ];

  return (
    <>
      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="header-title mb-4">Basic Boxplot</h4>
              <div dir="ltr">
                <div id="basic-boxplot" className="apex-charts" data-colors="#5b69bc,#10c469">
                  <Chart
                    options={basicBoxplotOptions}
                    series={basicBoxplotSeries}
                    type="boxPlot"
                    height={350}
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
              <h4 className="header-title mb-4">Scatter Boxplot </h4>
              <div dir="ltr">
                <div id="scatter-boxplot" className="apex-charts" data-colors="#fa5c7c,#35b8e0">
                  <Chart
                    options={scatterBoxplotOptions}
                    series={scatterBoxplotSeries}
                    type="boxPlot"
                    height={350}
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
              <h4 className="header-title mb-4">Horizontal BoxPlot</h4>
              <div dir="ltr">
                <div
                  id="horizontal-boxplot"
                  className="apex-charts"
                  data-colors="#5b69bc,#10c469,#e3eaef"
                >
                  <Chart
                    options={horizontalBoxplotOptions}
                    series={horizontalBoxplotSeries}
                    type="boxPlot"
                    height={350}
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

export default ApexBoxplot;
