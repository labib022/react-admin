import React from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';

const ApexTreemap: React.FC = () => {
  const basicTreemapOptions: ApexOptions = {
    series: [
      {
        data: [
          { x: 'New Delhi', y: 218 },
          { x: 'Kolkata', y: 149 },
          { x: 'Mumbai', y: 184 },
          { x: 'Ahmedabad', y: 55 },
          { x: 'Bangaluru', y: 84 },
          { x: 'Pune', y: 31 },
          { x: 'Chennai', y: 70 },
          { x: 'Jaipur', y: 30 },
          { x: 'Surat', y: 44 },
          { x: 'Hyderabad', y: 68 },
          { x: 'Lucknow', y: 28 },
          { x: 'Indore', y: 19 },
          { x: 'Kanpur', y: 29 }
        ]
      }
    ],
    colors: ['#39afd1'],
    legend: {
      show: false
    },
    chart: {
      height: 350,
      type: 'treemap'
    },
    title: {
      text: 'Basic Treemap',
      align: 'center'
    }
  };

  const multipleTreemapOptions: ApexOptions = {
    series: [
      {
        name: 'Desktops',
        data: [
          { x: 'ABC', y: 10 },
          { x: 'DEF', y: 60 },
          { x: 'XYZ', y: 41 }
        ]
      },
      {
        name: 'Mobile',
        data: [
          { x: 'ABCD', y: 10 },
          { x: 'DEFG', y: 20 },
          { x: 'WXYZ', y: 51 },
          { x: 'PQR', y: 30 },
          { x: 'MNO', y: 20 },
          { x: 'CDE', y: 30 }
        ]
      }
    ],
    legend: {
      show: false
    },
    chart: {
      height: 350,
      type: 'treemap'
    },
    colors: ['#fa5c7c', '#35b8e0'],
    title: {
      text: 'Multi-dimensional Treemap',
      align: 'center'
    }
  };

  const distributedTreemapOptions: ApexOptions = {
    series: [
      {
        data: [
          { x: 'New Delhi', y: 218 },
          { x: 'Kolkata', y: 149 },
          { x: 'Mumbai', y: 184 },
          { x: 'Ahmedabad', y: 55 },
          { x: 'Bangaluru', y: 84 },
          { x: 'Pune', y: 31 },
          { x: 'Chennai', y: 70 },
          { x: 'Jaipur', y: 30 },
          { x: 'Surat', y: 44 },
          { x: 'Hyderabad', y: 68 },
          { x: 'Lucknow', y: 28 },
          { x: 'Indore', y: 19 },
          { x: 'Kanpur', y: 29 }
        ]
      }
    ],
    legend: {
      show: false
    },
    chart: {
      height: 350,
      type: 'treemap'
    },
    title: {
      text: 'Distibuted Treemap (different color for each cell)',
      align: 'center'
    },
    colors: [
      '#5b69bc',
      '#10c469',
      '#fa5c7c',
      '#35b8e0',
      '#39afd1',
      '#ffc35a',
      '#eef2f7',
      '#313a46'
    ],
    plotOptions: {
      treemap: {
        distributed: true,
        enableShades: false
      }
    }
  };

  const colorRangeTreemapOptions: ApexOptions = {
    series: [
      {
        data: [
          { x: 'INTC', y: 1.2 },
          { x: 'GS', y: 0.4 },
          { x: 'CVX', y: -1.4 },
          { x: 'GE', y: 2.7 },
          { x: 'CAT', y: -0.3 },
          { x: 'RTX', y: 5.1 },
          { x: 'CSCO', y: -2.3 },
          { x: 'JNJ', y: 2.1 },
          { x: 'PG', y: 0.3 },
          { x: 'TRV', y: 0.12 },
          { x: 'MMM', y: -2.31 },
          { x: 'NKE', y: 3.98 },
          { x: 'IYT', y: 1.67 }
        ]
      }
    ],
    legend: {
      show: false
    },
    chart: {
      height: 350,
      type: 'treemap'
    },
    title: {
      text: 'Treemap with Color scale',
      align: 'center'
    },
    dataLabels: {
      enabled: true,
      style: {
        fontSize: '12px'
      },
      formatter: function (text, op) {
        return [text, op.value];
      },
      offsetY: -4
    },
    plotOptions: {
      treemap: {
        enableShades: true,
        shadeIntensity: 0.5,
        reverseNegativeShade: true,
        colorScale: {
          ranges: [
            {
              from: -6,
              to: 0,
              color: '#5b69bc'
            },
            {
              from: 0.001,
              to: 6,
              color: '#39afd1'
            }
          ]
        }
      }
    }
  };

  return (
    <>
      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <h4 className="header-title">Basic Treemap</h4>
              <div dir="ltr">
                <div id="basic-treemap" className="apex-charts" data-colors="#39afd1">
                  <Chart
                    options={basicTreemapOptions}
                    series={basicTreemapOptions.series}
                    type="treemap"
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
              <h4 className="header-title">Treemap Multiple Series</h4>
              <div dir="ltr">
                <div id="multiple-treemap" className="apex-charts" data-colors="#fa5c7c,#35b8e0">
                  <Chart
                    options={multipleTreemapOptions}
                    series={multipleTreemapOptions.series}
                    type="treemap"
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
              <h4 className="header-title">Distributed Treemap</h4>
              <div dir="ltr">
                <div
                  id="distributed-treemap"
                  className="apex-charts"
                  data-colors="#5b69bc,#10c469,#fa5c7c,#35b8e0,#39afd1,#ffc35a, #eef2f7, #313a46"
                >
                  <Chart
                    options={distributedTreemapOptions}
                    series={distributedTreemapOptions.series}
                    type="treemap"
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
              <h4 className="header-title">Color Range Treemap</h4>
              <div dir="ltr">
                <div id="color-range-treemap" className="apex-charts" data-colors="#5b69bc,#39afd1">
                  <Chart
                    options={colorRangeTreemapOptions}
                    series={colorRangeTreemapOptions.series}
                    type="treemap"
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

export default ApexTreemap;
