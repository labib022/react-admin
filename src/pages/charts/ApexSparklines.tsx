import React from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';

const ApexSparklines: React.FC = () => {
  const randomizeArray = (arg: number[]) => {
    const array = arg.slice();
    let currentIndex = array.length;
    let temporaryValue, randomIndex;

    while (currentIndex !== 0) {
      randomIndex = Math.floor(Math.random() * currentIndex);
      currentIndex -= 1;
      temporaryValue = array[currentIndex];
      array[currentIndex] = array[randomIndex];
      array[randomIndex] = temporaryValue;
    }

    return array;
  };

  const sparklineData = [47, 45, 54, 38, 56, 24, 65, 31, 37, 39, 62, 51, 35, 41, 35, 27, 93, 53, 61, 27, 54, 43, 19, 46];

  const spark1Options: ApexOptions = {
    chart: {
      type: 'area',
      height: 160,
      sparkline: {
        enabled: true
      }
    },
    stroke: {
      width: 2,
      curve: 'straight'
    },
    fill: {
      opacity: 0.2
    },
    series: [
      {
        name: 'Paces Sales ',
        data: randomizeArray(sparklineData)
      }
    ],
    yaxis: {
      min: 0
    },
    colors: ['#5b69bc'],
    title: {
      text: '$424,652',
      offsetX: 20,
      style: {
        fontSize: '24px'
      }
    },
    subtitle: {
      text: 'Sales',
      offsetX: 20,
      style: {
        fontSize: '14px'
      }
    }
  };

  const spark2Options: ApexOptions = {
    chart: {
      type: 'area',
      height: 160,
      sparkline: {
        enabled: true
      }
    },
    stroke: {
      width: 2,
      curve: 'straight'
    },
    fill: {
      opacity: 0.2
    },
    series: [
      {
        name: 'Paces Expenses ',
        data: randomizeArray(sparklineData)
      }
    ],
    yaxis: {
      min: 0
    },
    colors: ['#f9c851'],
    title: {
      text: '$235,312',
      offsetX: 20,
      style: {
        fontSize: '24px'
      }
    },
    subtitle: {
      text: 'Expenses',
      offsetX: 20,
      style: {
        fontSize: '14px'
      }
    }
  };

  const spark3Options: ApexOptions = {
    chart: {
      type: 'area',
      height: 160,
      sparkline: {
        enabled: true
      }
    },
    stroke: {
      width: 2,
      curve: 'straight'
    },
    fill: {
      opacity: 0.2
    },
    series: [
      {
        name: 'Net Profits ',
        data: randomizeArray(sparklineData)
      }
    ],
    xaxis: {
      crosshairs: {
        width: 1
      }
    },
    yaxis: {
      min: 0
    },
    colors: ['#10c469'],
    title: {
      text: '$135,965',
      offsetX: 20,
      style: {
        fontSize: '24px'
      }
    },
    subtitle: {
      text: 'Profits',
      offsetX: 20,
      style: {
        fontSize: '14px'
      }
    }
  };

  const chart1Options: ApexOptions = {
    chart: {
      type: 'line',
      width: 140,
      height: 60,
      sparkline: {
        enabled: true
      }
    },
    series: [
      {
        data: [25, 66, 41, 89, 63, 25, 44, 12, 36, 9, 54]
      }
    ],
    stroke: {
      width: 2,
      curve: 'smooth'
    },
    markers: {
      size: 0
    },
    colors: ['#5b69bc'],
    tooltip: {
      fixed: {
        enabled: false
      },
      x: {
        show: false
      },
      y: {
        title: {
          formatter: function () {
            return '';
          }
        }
      },
      marker: {
        show: false
      }
    }
  };

  const chart2Options: ApexOptions = {
    ...chart1Options,
    series: [
      {
        data: [12, 14, 2, 47, 42, 15, 47, 75, 65, 19, 14]
      }
    ],
    colors: ['#10c469']
  };

  const chart3Options: ApexOptions = {
    ...chart1Options,
    series: [
      {
        data: [47, 45, 74, 14, 56, 74, 14, 11, 7, 39, 82]
      }
    ],
    colors: ['#f9c851']
  };

  const chart4Options: ApexOptions = {
    ...chart1Options,
    series: [
      {
        data: [15, 75, 47, 65, 14, 2, 41, 54, 4, 27, 15]
      }
    ],
    colors: ['#fa5c7c']
  };

  const chart5Options: ApexOptions = {
    chart: {
      type: 'bar',
      width: 100,
      height: 60,
      sparkline: {
        enabled: true
      }
    },
    plotOptions: {
      bar: {
        columnWidth: '80%'
      }
    },
    colors: ['#5b69bc'],
    series: [
      {
        data: [25, 66, 41, 89, 63, 25, 44, 12, 36, 9, 54]
      }
    ],
    labels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    xaxis: {
      crosshairs: {
        width: 1
      }
    },
    tooltip: {
      fixed: {
        enabled: false
      },
      x: {
        show: false
      },
      y: {
        title: {
          formatter: function () {
            return '';
          }
        }
      },
      marker: {
        show: false
      }
    }
  };

  const chart6Options: ApexOptions = {
    ...chart5Options,
    series: [
      {
        data: [12, 14, 2, 47, 42, 15, 47, 75, 65, 19, 14]
      }
    ],
    colors: ['#10c469']
  };

  const chart7Options: ApexOptions = {
    ...chart5Options,
    series: [
      {
        data: [47, 45, 74, 14, 56, 74, 14, 11, 7, 39, 82]
      }
    ],
    colors: ['#f9c851']
  };

  const chart8Options: ApexOptions = {
    ...chart5Options,
    series: [
      {
        data: [25, 66, 41, 89, 63, 25, 44, 12, 36, 9, 54]
      }
    ],
    colors: ['#fa5c7c']
  };

  return (
    <div className="row">
      <div className="col-12">
        <div className="card">
          <div className="card-body">
            <div className="row" dir="ltr">
              <div className="col-md-4">
                <div id="spark1" className="apex-charts" data-colors="#5b69bc">
                  <Chart
                    options={spark1Options}
                    series={spark1Options.series}
                    type="area"
                    height={160}
                  />
                </div>
              </div>
              <div className="col-md-4">
                <div id="spark2" className="apex-charts" data-colors="#f9c851">
                  <Chart
                    options={spark2Options}
                    series={spark2Options.series}
                    type="area"
                    height={160}
                  />
                </div>
              </div>
              <div className="col-md-4">
                <div id="spark3" className="apex-charts" data-colors="#10c469">
                  <Chart
                    options={spark3Options}
                    series={spark3Options.series}
                    type="area"
                    height={160}
                  />
                </div>
              </div>
            </div>
            {/* end row */}
          </div>
          {/* end card body */}

          <div className="row">
            <div className="col-12">
              <div className="table-responsive">
                <table className="table mb-0">
                  <thead className="table-light">
                    <tr>
                      <th className="ps-3">Total Value</th>
                      <th>Percentage of Portfolio</th>
                      <th>Last 10 days</th>
                      <th>Volume</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="ps-3">$32,554</td>
                      <td>15%</td>
                      <td>
                        <div id="chart1" data-colors="#5b69bc">
                          <Chart
                            options={chart1Options}
                            series={chart1Options.series}
                            type="line"
                            height={60}
                            width={140}
                          />
                        </div>
                      </td>
                      <td>
                        <div id="chart5" data-colors="#5b69bc">
                          <Chart
                            options={chart5Options}
                            series={chart5Options.series}
                            type="bar"
                            height={60}
                            width={100}
                          />
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td className="ps-3">$23,533</td>
                      <td>7%</td>
                      <td>
                        <div id="chart2" data-colors="#10c469">
                          <Chart
                            options={chart2Options}
                            series={chart2Options.series}
                            type="line"
                            height={60}
                            width={140}
                          />
                        </div>
                      </td>
                      <td>
                        <div id="chart6" data-colors="#10c469">
                          <Chart
                            options={chart6Options}
                            series={chart6Options.series}
                            type="bar"
                            height={60}
                            width={100}
                          />
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td className="ps-3">$54,276</td>
                      <td>9%</td>
                      <td>
                        <div id="chart3" data-colors="#f9c851">
                          <Chart
                            options={chart3Options}
                            series={chart3Options.series}
                            type="line"
                            height={60}
                            width={140}
                          />
                        </div>
                      </td>
                      <td>
                        <div id="chart7" data-colors="#f9c851">
                          <Chart
                            options={chart7Options}
                            series={chart7Options.series}
                            type="bar"
                            height={60}
                            width={100}
                          />
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td className="ps-3">$11,533</td>
                      <td>2%</td>
                      <td>
                        <div id="chart4" data-colors="#fa5c7c">
                          <Chart
                            options={chart4Options}
                            series={chart4Options.series}
                            type="line"
                            height={60}
                            width={140}
                          />
                        </div>
                      </td>
                      <td>
                        <div id="chart8" data-colors="#fa5c7c">
                          <Chart
                            options={chart8Options}
                            series={chart8Options.series}
                            type="bar"
                            height={60}
                            width={100}
                          />
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              {/* end table-responsive */}
            </div>
            {/* end col */}
          </div>
          {/* end row */}
        </div>
        {/* end card */}
      </div>
      {/* end col */}
    </div>
    /* end row */
  );
};

export default ApexSparklines;
