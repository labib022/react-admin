import React from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';

const ApexFunnel: React.FC = () => {
  const funnelChartOptions: ApexOptions = {
    series: [
      {
        name: 'Funnel Series',
        data: [1380, 1100, 990, 880, 740, 548, 330, 200]
      }
    ],
    chart: {
      type: 'bar',
      height: 350,
      dropShadow: {
        enabled: true
      },
      toolbar: {
        show: false
      }
    },
    plotOptions: {
      bar: {
        borderRadius: 0,
        horizontal: true,
        barHeight: '80%',
        isFunnel: true
      }
    },
    colors: ['#39afd1'],
    dataLabels: {
      enabled: true,
      formatter: function (val, opt) {
        return opt.w.globals.labels[opt.dataPointIndex] + ':  ' + val;
      },
      dropShadow: {
        enabled: true
      }
    },
    title: {
      text: 'Recruitment Funnel',
      align: 'middle'
    },
    xaxis: {
      categories: [
        'Sourced',
        'Screened',
        'Assessed',
        'HR Interview',
        'Technical',
        'Verify',
        'Offered',
        'Hired'
      ]
    },
    legend: {
      show: false
    }
  };

  const pyramidChartOptions: ApexOptions = {
    series: [
      {
        name: '',
        data: [200, 330, 548, 740, 880, 990, 1100, 1380]
      }
    ],
    chart: {
      type: 'bar',
      height: 350,
      dropShadow: {
        enabled: true
      },
      toolbar: {
        show: false
      }
    },
    colors: ['#F44F5E', '#E55A89', '#D863B1', '#CA6CD8', '#B57BED', '#8D95EB', '#62ACEA', '#4BC3E6'],
    plotOptions: {
      bar: {
        borderRadius: 0,
        horizontal: true,
        distributed: true,
        barHeight: '80%',
        isFunnel: true
      }
    },
    dataLabels: {
      enabled: true,
      formatter: function (val, opt) {
        return opt.w.globals.labels[opt.dataPointIndex];
      },
      dropShadow: {
        enabled: true
      }
    },
    title: {
      text: 'Pyramid Chart',
      align: 'middle'
    },
    xaxis: {
      categories: [
        'Sweets',
        'Processed Foods',
        'Healthy Fats',
        'Meat',
        'Beans & Legumes',
        'Dairy',
        'Fruits & Vegetables',
        'Grains'
      ]
    },
    legend: {
      show: false
    }
  };

  return (
    <div className="row">
      <div className="col-xl-6">
        <div className="card">
          <div className="card-body">
            <h4 className="header-title mb-4">Funnel Chart</h4>
            <div dir="ltr">
              <div id="funnel-chart" className="apex-charts" data-colors="#39afd1">
                <Chart
                  options={funnelChartOptions}
                  series={funnelChartOptions.series}
                  type="bar"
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
            <h4 className="header-title mb-4">Pyramid Chart</h4>
            <div dir="ltr">
              <div
                id="pyramid-chart"
                className="apex-charts"
                data-colors="#45bbe0,#f9bc0b,#777edd,#0acf97"
              >
                <Chart
                  options={pyramidChartOptions}
                  series={pyramidChartOptions.series}
                  type="bar"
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
    /* end row */
  );
};

export default ApexFunnel;
