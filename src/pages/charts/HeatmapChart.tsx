import React from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';

const HeatmapChart: React.FC = () => {
  const generateData = (count: number, yRange: { min: number; max: number }) => {
    const series = [];
    for (let i = 0; i < count; i++) {
      const x = (i + 1).toString();
      const y = Math.floor(Math.random() * (yRange.max - yRange.min + 1)) + yRange.min;
      series.push({ x, y });
    }
    return series;
  };

  // Basic Heatmap
  const basicHeatmapOptions: ApexOptions = {
    chart: {
      height: 350,
      type: 'heatmap',
      toolbar: {
        show: false,
      },
    },
    dataLabels: {
      enabled: false,
    },
    colors: ['#5b69bc'],
    title: {
      text: 'HeatMap Chart (Single Color)',
    },
  };

  const basicHeatmapSeries = [
    { name: 'Metric1', data: generateData(18, { min: 0, max: 90 }) },
    { name: 'Metric2', data: generateData(18, { min: 0, max: 90 }) },
    { name: 'Metric3', data: generateData(18, { min: 0, max: 90 }) },
    { name: 'Metric4', data: generateData(18, { min: 0, max: 90 }) },
    { name: 'Metric5', data: generateData(18, { min: 0, max: 90 }) },
    { name: 'Metric6', data: generateData(18, { min: 0, max: 90 }) },
    { name: 'Metric7', data: generateData(18, { min: 0, max: 90 }) },
    { name: 'Metric8', data: generateData(18, { min: 0, max: 90 }) },
    { name: 'Metric9', data: generateData(18, { min: 0, max: 90 }) },
  ];

  // Multiple Color Heatmap
  const multiColorHeatmapOptions: ApexOptions = {
    chart: {
      height: 350,
      type: 'heatmap',
      toolbar: {
        show: false,
      },
    },
    dataLabels: {
      enabled: false,
    },
    colors: ['#5b69bc', '#10c469', '#35b8e0', '#f9c851', '#ff5b5b', '#6c757d', '#3b4a59', '#8b75d7', '#f672a7'],
    xaxis: {
      type: 'category',
      categories: ['10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '01:00', '01:30'],
    },
    title: {
      text: 'HeatMap Chart (Multiple Colors)',
    },
  };

  const multiColorHeatmapSeries = [
    {
      name: 'Jan',
      data: generateData(8, { min: 0, max: 90 }),
    },
    {
      name: 'Feb',
      data: generateData(8, { min: 0, max: 90 }),
    },
    {
      name: 'Mar',
      data: generateData(8, { min: 0, max: 90 }),
    },
    {
      name: 'Apr',
      data: generateData(8, { min: 0, max: 90 }),
    },
    {
      name: 'May',
      data: generateData(8, { min: 0, max: 90 }),
    },
    {
      name: 'Jun',
      data: generateData(8, { min: 0, max: 90 }),
    },
    {
      name: 'Jul',
      data: generateData(8, { min: 0, max: 90 }),
    },
    {
      name: 'Aug',
      data: generateData(8, { min: 0, max: 90 }),
    },
    {
      name: 'Sep',
      data: generateData(8, { min: 0, max: 90 }),
    },
  ];

  // Color Range Heatmap
  const colorRangeHeatmapOptions: ApexOptions = {
    chart: {
      height: 350,
      type: 'heatmap',
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
      heatmap: {
        shadeIntensity: 0.5,
        colorScale: {
          ranges: [
            {
              from: -30,
              to: 5,
              name: 'Low',
              color: '#5b69bc',
            },
            {
              from: 6,
              to: 20,
              name: 'Medium',
              color: '#35b8e0',
            },
            {
              from: 21,
              to: 45,
              name: 'High',
              color: '#10c469',
            },
            {
              from: 46,
              to: 55,
              name: 'Extreme',
              color: '#ff5b5b',
            },
          ],
        },
      },
    },
    dataLabels: {
      enabled: false,
    },
    title: {
      text: 'HeatMap Chart with Color Range',
    },
  };

  const colorRangeHeatmapSeries = [
    {
      name: 'Jan',
      data: generateData(20, { min: -30, max: 55 }),
    },
    {
      name: 'Feb',
      data: generateData(20, { min: -30, max: 55 }),
    },
    {
      name: 'Mar',
      data: generateData(20, { min: -30, max: 55 }),
    },
    {
      name: 'Apr',
      data: generateData(20, { min: -30, max: 55 }),
    },
    {
      name: 'May',
      data: generateData(20, { min: -30, max: 55 }),
    },
    {
      name: 'Jun',
      data: generateData(20, { min: -30, max: 55 }),
    },
    {
      name: 'Jul',
      data: generateData(20, { min: -30, max: 55 }),
    },
    {
      name: 'Aug',
      data: generateData(20, { min: -30, max: 55 }),
    },
    {
      name: 'Sep',
      data: generateData(20, { min: -30, max: 55 }),
    },
  ];

  // Rounded Heatmap
  const roundedHeatmapOptions: ApexOptions = {
    chart: {
      height: 350,
      type: 'heatmap',
      toolbar: {
        show: false,
      },
    },
    stroke: {
      width: 0,
    },
    plotOptions: {
      heatmap: {
        radius: 30,
        enableShades: false,
        colorScale: {
          ranges: [
            {
              from: 0,
              to: 50,
              color: '#10c469',
            },
            {
              from: 51,
              to: 100,
              color: '#35b8e0',
            },
          ],
        },
      },
    },
    dataLabels: {
      enabled: true,
      style: {
        colors: ['#fff'],
      },
    },
    xaxis: {
      type: 'category',
    },
    title: {
      text: 'Rounded HeatMap (Pill Shape)',
    },
  };

  const roundedHeatmapSeries = [
    {
      name: 'Metric1',
      data: [
        { x: 'W1', y: 22 },
        { x: 'W2', y: 29 },
        { x: 'W3', y: 13 },
        { x: 'W4', y: 32 },
      ],
    },
    {
      name: 'Metric2',
      data: [
        { x: 'W1', y: 43 },
        { x: 'W2', y: 43 },
        { x: 'W3', y: 43 },
        { x: 'W4', y: 43 },
      ],
    },
    {
      name: 'Metric3',
      data: [
        { x: 'W1', y: 87 },
        { x: 'W2', y: 57 },
        { x: 'W3', y: 50 },
        { x: 'W4', y: 65 },
      ],
    },
    {
      name: 'Metric4',
      data: [
        { x: 'W1', y: 72 },
        { x: 'W2', y: 53 },
        { x: 'W3', y: 80 },
        { x: 'W4', y: 91 },
      ],
    },
    {
      name: 'Metric5',
      data: [
        { x: 'W1', y: 32 },
        { x: 'W2', y: 44 },
        { x: 'W3', y: 68 },
        { x: 'W4', y: 49 },
      ],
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
                <li className="breadcrumb-item active">Heatmap Charts</li>
              </ol>
            </div>
            <h4 className="page-title">Heatmap Charts</h4>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <Chart options={basicHeatmapOptions} series={basicHeatmapSeries} type="heatmap" height={350} />
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <Chart options={multiColorHeatmapOptions} series={multiColorHeatmapSeries} type="heatmap" height={350} />
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <Chart options={colorRangeHeatmapOptions} series={colorRangeHeatmapSeries} type="heatmap" height={350} />
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-body">
              <Chart options={roundedHeatmapOptions} series={roundedHeatmapSeries} type="heatmap" height={350} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeatmapChart;
