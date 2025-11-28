import React from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';

// Stats Card Component
interface StatsCardProps {
  title: string;
  value: string;
  subtitle: string;
  chart?: React.ReactNode;
  badge?: { text: string; variant: string; icon: string };
  progress?: { value: number; variant: string };
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, subtitle, chart, badge, progress }) => (
  <div className="card">
    <div className="d-flex card-header justify-content-between align-items-center">
      <div>
        <h4 className="header-title">{title}</h4>
      </div>
      <div className="dropdown">
        <a href="#" className="dropdown-toggle drop-arrow-none card-drop" data-bs-toggle="dropdown">
          <i className="ri-more-2-fill fs-18"></i>
        </a>
        <div className="dropdown-menu dropdown-menu-end">
          <a href="#" className="dropdown-item">Sales Report</a>
          <a href="#" className="dropdown-item">Export Report</a>
          <a href="#" className="dropdown-item">Profit</a>
          <a href="#" className="dropdown-item">Action</a>
        </div>
      </div>
    </div>
    <div className="card-body pt-0">
      <div className="d-flex align-items-end gap-2 justify-content-between">
        {chart && <div className="text-end flex-shrink-0">{chart}</div>}
        {badge && (
          <span className={`badge bg-${badge.variant} rounded-pill fs-13`}>
            {badge.text} <i className={badge.icon}></i>
          </span>
        )}
        <div className="text-end">
          <h3 className="fw-semibold">{value}</h3>
          <p className="text-muted mb-0">{subtitle}</p>
        </div>
      </div>
      {progress && (
        <div className="progress progress-soft progress-sm mt-3">
          <div
            className={`progress-bar bg-${progress.variant}`}
            role="progressbar"
            style={{ width: `${progress.value}%` }}
          ></div>
        </div>
      )}
    </div>
  </div>
);

// Team Member Card
interface TeamMemberProps {
  name: string;
  role: string;
  avatar: string;
  feedbacks: string;
}

const TeamMemberCard: React.FC<TeamMemberProps> = ({ name, role, avatar, feedbacks }) => (
  <div className="card">
    <div className="card-body d-flex align-items-center gap-2">
      <img src={avatar} alt={name} className="me-1 avatar-xl img-thumbnail rounded-circle" />
      <div>
        <h5>{name}</h5>
        <p className="text-muted">{role}</p>
        <p className="m-0 fs-14">
          {feedbacks}
          <a href="#" className="link-reset fw-medium">
            <i className="ti ti-arrow-right"></i>
          </a>
        </p>
      </div>
    </div>
  </div>
);

// Brand Row Component
interface BrandRowProps {
  logo: string;
  name: string;
  country: string;
  category: string;
  established: string;
  stores: number;
  products: string;
  status: 'Active' | 'Pending' | 'Inactive';
  bgColor: string;
}

const BrandRow: React.FC<BrandRowProps> = ({
  logo, name, country, category, established, stores, products, status, bgColor
}) => {
  const statusColors = {
    Active: 'success',
    Pending: 'warning',
    Inactive: 'danger'
  };

  return (
    <tr>
      <td>
        <div className="d-flex align-items-center">
          <div className="avatar-md flex-shrink-0 me-2">
            <span className={`avatar-title bg-${bgColor}-subtle rounded-circle`}>
              <img src={logo} alt="" height="22" />
            </span>
          </div>
          <div>
            <span className="text-muted fs-12">{category}</span> <br />
            <h5 className="fs-14 mt-1">{name} - {country}</h5>
          </div>
        </div>
      </td>
      <td>
        <span className="text-muted fs-12">Established</span>
        <h5 className="fs-14 mt-1 fw-normal">{established}</h5>
      </td>
      <td>
        <span className="text-muted fs-12">Stores</span> <br />
        <h5 className="fs-14 mt-1 fw-normal">{stores.toLocaleString()}</h5>
      </td>
      <td>
        <span className="text-muted fs-12">Products</span>
        <h5 className="fs-14 mt-1 fw-normal">{products}</h5>
      </td>
      <td>
        <span className="text-muted fs-12">Status</span>
        <h5 className="fs-14 mt-1 fw-normal">
          <i className={`ti ti-circle-filled fs-12 text-${statusColors[status]}`}></i> {status}
        </h5>
      </td>
      <td style={{ width: 30 }}>
        <div className="dropdown">
          <a href="#" className="dropdown-toggle text-muted drop-arrow-none card-drop p-0" data-bs-toggle="dropdown">
            <i className="ti ti-dots-vertical"></i>
          </a>
          <div className="dropdown-menu dropdown-menu-end">
            <a href="#" className="dropdown-item">Refresh Report</a>
            <a href="#" className="dropdown-item">Export Report</a>
          </div>
        </div>
      </td>
    </tr>
  );
};

// Product Row Component
interface ProductRowProps {
  image: string;
  name: string;
  date: string;
  price: string;
  quantity: number;
  amount: string;
}

const ProductRow: React.FC<ProductRowProps> = ({ image, name, date, price, quantity, amount }) => (
  <tr>
    <td style={{ width: 85 }}>
      <div className="avatar-lg border rounded">
        <img src={image} alt={name} className="img-fluid rounded-2" />
      </div>
    </td>
    <td className="ps-0">
      <h5 className="fs-14 my-1">
        <a href="#" className="link-reset">{name}</a>
      </h5>
      <span className="text-muted fs-12">{date}</span>
    </td>
    <td>
      <h5 className="fs-14 my-1">{price}</h5>
      <span className="text-muted fs-12">Price</span>
    </td>
    <td>
      <h5 className="fs-14 my-1">{quantity}</h5>
      <span className="text-muted fs-12">Quantity</span>
    </td>
    <td>
      <div className="d-flex align-items-center justify-content-end">
        <div className="me-2">
          <h5 className="fs-14 my-1">{amount}</h5>
          <span className="text-muted fs-12">Amount</span>
        </div>
      </div>
    </td>
  </tr>
);

const Dashboard: React.FC = () => {
  // Radial Chart Options for Total Orders
  const totalOrdersOptions: ApexOptions = {
    series: [65],
    chart: { type: 'radialBar', height: 81, width: 81, sparkline: { enabled: false } },
    plotOptions: {
      radialBar: {
        offsetY: 0,
        hollow: { margin: 0, size: '50%' },
        dataLabels: {
          name: { show: false },
          value: { offsetY: 5, fontSize: '14px', fontWeight: '600', formatter: (val) => `${val}k` }
        }
      }
    },
    grid: { padding: { top: -18, bottom: -20, left: -20, right: -20 } },
    colors: ['#ff5b5b']
  };

  // Radial Chart Options for New Users
  const newUsersOptions: ApexOptions = {
    series: [75],
    chart: { type: 'radialBar', height: 81, width: 81, sparkline: { enabled: false } },
    plotOptions: {
      radialBar: {
        offsetY: 0,
        hollow: { margin: 0, size: '50%' },
        dataLabels: {
          name: { show: false },
          value: { offsetY: 5, fontSize: '14px', fontWeight: '600', formatter: (val) => `${val}k` }
        }
      }
    },
    grid: { padding: { top: -18, bottom: -20, left: -20, right: -20 } },
    colors: ['#f9c851']
  };

  // Donut Chart Options
  const donutOptions: ApexOptions = {
    series: [65, 14, 10, 45],
    chart: { height: 277, type: 'donut' },
    legend: { show: true, position: 'bottom', horizontalAlign: 'center', floating: false, fontSize: '14px' },
    labels: ['Direct', 'Social', 'Marketing', 'Affiliates'],
    colors: ['#5b69bc', '#ff8acc', '#10c469', '#35b8e0'],
    stroke: { show: false }
  };

  // Bar Chart Options
  const barChartOptions: ApexOptions = {
    series: [{ name: 'Open Campaign', type: 'bar', data: [89.25, 98.58, 68.74, 108.87, 77.54, 84.03, 51.24] }],
    chart: { height: 301, type: 'line', toolbar: { show: false } },
    stroke: { width: 0, curve: 'smooth' },
    plotOptions: { bar: { columnWidth: '20%', borderRadius: 5 } },
    xaxis: { categories: ['2019', '2020', '2021', '2022', '2023', '2024', '2025'] },
    colors: ['#188ae2']
  };

  // Line Chart Options
  const lineChartOptions: ApexOptions = {
    series: [
      { name: 'Total Income', data: [82, 85, 70, 90, 75, 78, 65, 50, 72, 60, 80, 70] },
      { name: 'Total Expenses', data: [30, 32, 40, 35, 30, 36, 37, 28, 34, 42, 38, 30] }
    ],
    stroke: { width: 3, curve: 'straight' },
    chart: { height: 299, type: 'line', zoom: { enabled: false }, toolbar: { show: false } },
    dataLabels: { enabled: false },
    xaxis: { categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] },
    colors: ['#10c469', '#35b8e0'],
    tooltip: {
      shared: true,
      y: [
        { formatter: (val) => `$${val?.toFixed(2)}k` },
        { formatter: (val) => `$${val?.toFixed(2)}k` }
      ]
    }
  };

  const teamMembers = [
    { name: 'John Smith', role: 'Project Manager', avatar: '/images/users/avatar-7.svg', feedbacks: '80+ Feedbacks' },
    { name: 'Jane Doe', role: 'UI/UX Designer', avatar: '/images/users/avatar-4.svg', feedbacks: '90+ Feedbacks' },
    { name: 'Emily Brown', role: 'Software Engineer', avatar: '/images/users/avatar-5.svg', feedbacks: '100+ Feedbacks' },
    { name: 'Mark Wilson', role: 'Marketing Specialist', avatar: '/images/users/avatar-6.svg', feedbacks: '70+ Feedbacks' },
    { name: 'Sara Johnson', role: 'Data Analyst', avatar: '/images/users/avatar-3.svg', feedbacks: '50+ Feedbacks' }
  ];

  const brands = [
    { logo: '/images/products/logo/logo-1.svg', name: 'TechNova', country: 'Germany', category: 'Electronics', established: 'Since 2015', stores: 1200, products: '15,320', status: 'Active' as const, bgColor: 'primary' },
    { logo: '/images/products/logo/logo-2.svg', name: 'DecoLux', country: 'France', category: 'Home Decor', established: 'Since 2000', stores: 450, products: '6,800', status: 'Pending' as const, bgColor: 'info' },
    { logo: '/images/products/logo/logo-3.svg', name: 'InnovTech', country: 'Japan', category: 'Technology', established: 'Since 2012', stores: 850, products: '12,500', status: 'Active' as const, bgColor: 'primary' },
    { logo: '/images/products/logo/logo-4.svg', name: 'WellCare', country: 'UK', category: 'Health', established: 'Since 2008', stores: 300, products: '4,200', status: 'Active' as const, bgColor: 'secondary' },
    { logo: '/images/products/logo/logo-5.svg', name: 'AutoDrive', country: 'USA', category: 'Automotive', established: 'Since 1999', stores: 600, products: '8,900', status: 'Inactive' as const, bgColor: 'danger' }
  ];

  const products = [
    { image: '/images/products/p-1.svg', name: 'Modern Desk Lamp', date: '15 April 2024', price: '$45.99', quantity: 120, amount: '$5,518.80' },
    { image: '/images/products/p-2.svg', name: 'Vintage Wooden Chair', date: '10 April 2024', price: '$99.00', quantity: 80, amount: '$7,920.00' },
    { image: '/images/products/p-3.svg', name: 'Wireless Keyboard', date: '05 April 2024', price: '$29.99', quantity: 150, amount: '$4,498.50' },
    { image: '/images/products/p-4.svg', name: 'Bluetooth Speaker', date: '02 April 2024', price: '$65.00', quantity: 90, amount: '$5,850.00' },
    { image: '/images/products/p-5.svg', name: 'Classic Table Lamp', date: '29 March 2024', price: '$42.50', quantity: 110, amount: '$4,675.00' }
  ];

  return (
    <>
      {/* Stats Cards */}
      <div className="row row-cols-xxl-4 row-cols-md-2 row-cols-1">
        <div className="col">
          <StatsCard
            title="Total Orders"
            value="687.3k"
            subtitle="Since last month"
            chart={<Chart options={totalOrdersOptions} series={totalOrdersOptions.series} type="radialBar" height={81} width={81} />}
          />
        </div>
        <div className="col">
          <StatsCard
            title="Total Revenue"
            value="$5.42M"
            subtitle="Since last month"
            badge={{ text: '32%', variant: 'success', icon: 'ti ti-trending-up' }}
            progress={{ value: 25, variant: 'success' }}
          />
        </div>
        <div className="col">
          <StatsCard
            title="New Users"
            value="45.3k"
            subtitle="Since last month"
            chart={<Chart options={newUsersOptions} series={newUsersOptions.series} type="radialBar" height={81} width={81} />}
          />
        </div>
        <div className="col">
          <StatsCard
            title="Customer Satisfaction"
            value="94.3%"
            subtitle="Since last month"
            badge={{ text: '5.7%', variant: 'info', icon: 'ti ti-trending-down' }}
            progress={{ value: 94.3, variant: 'info' }}
          />
        </div>
      </div>

      {/* Charts Row */}
      <div className="row">
        <div className="col-xxl-4 col-xl-6">
          <div className="card">
            <div className="card-header d-flex flex-wrap align-items-center justify-content-between gap-2">
              <h4 className="header-title">Orders Statistics</h4>
              <div className="d-flex gap-2 justify-content-end text-end">
                <a href="#" className="btn btn-sm btn-light">Refresh <i className="ri-refresh-line ms-1"></i></a>
              </div>
            </div>
            <div className="card-body pt-2">
              <Chart options={donutOptions} series={donutOptions.series} type="donut" height={277} />
              <div className="row mt-3">
                <div className="col">
                  <div className="d-flex justify-content-between align-items-center p-1">
                    <div>
                      <i className="ri-circle-fill fs-12 align-middle me-1 text-primary"></i>
                      <span className="align-middle fw-semibold">Direct</span>
                    </div>
                    <span className="fw-semibold text-muted float-end">
                      <i className="ri-arrow-down-s-fill text-danger"></i> 965
                    </span>
                  </div>
                  <div className="d-flex justify-content-between align-items-center p-1">
                    <div>
                      <i className="ri-circle-fill fs-12 text-secondary align-middle me-1"></i>
                      <span className="align-middle fw-semibold">Social</span>
                    </div>
                    <span className="fw-semibold text-muted float-end">
                      <i className="ri-arrow-up-s-fill text-success"></i> 75
                    </span>
                  </div>
                </div>
                <div className="col">
                  <div className="d-flex justify-content-between align-items-center p-1">
                    <div>
                      <i className="ri-circle-fill fs-12 text-success align-middle me-1"></i>
                      <span className="align-middle fw-semibold">Marketing</span>
                    </div>
                    <span className="fw-semibold text-muted float-end">
                      <i className="ri-arrow-up-s-fill text-success"></i> 102
                    </span>
                  </div>
                  <div className="d-flex justify-content-between align-items-center p-1">
                    <div>
                      <i className="ri-circle-fill fs-12 text-info align-middle me-1"></i>
                      <span className="align-middle fw-semibold">Affiliates</span>
                    </div>
                    <span className="fw-semibold text-muted float-end">
                      <i className="ri-arrow-down-s-fill text-danger"></i> 96
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xxl-4 col-xl-6">
          <div className="card">
            <div className="d-flex card-header justify-content-between align-items-center">
              <h4 className="header-title">Statistics</h4>
              <div className="dropdown">
                <a href="#" className="dropdown-toggle drop-arrow-none card-drop" data-bs-toggle="dropdown">
                  <i className="ri-more-2-fill fs-18"></i>
                </a>
                <div className="dropdown-menu dropdown-menu-end">
                  <a href="#" className="dropdown-item">Sales Report</a>
                  <a href="#" className="dropdown-item">Export Report</a>
                  <a href="#" className="dropdown-item">Profit</a>
                  <a href="#" className="dropdown-item">Action</a>
                </div>
              </div>
            </div>
            <div className="card-body p-0 pt-1">
              <div className="px-1">
                <Chart options={barChartOptions} series={barChartOptions.series} type="bar" height={301} />
              </div>
              <div className="border-top mt-2">
                <div className="row text-center align-items-center g-0">
                  <div className="col-md-4 col-6">
                    <p className="text-muted mt-3 mb-1">Revenue</p>
                    <h4 className="mb-3">
                      <span className="ri-arrow-left-down-box-line text-success me-1"></span>
                      <span>$29.5k</span>
                    </h4>
                  </div>
                  <div className="col-md-4 col-6 border-start border-end">
                    <p className="text-muted mt-3 mb-1">Expenses</p>
                    <h4 className="mb-3">
                      <span className="ri-arrow-left-up-box-line text-danger me-1"></span>
                      <span>$15.07k</span>
                    </h4>
                  </div>
                  <div className="col-md-4 col">
                    <p className="text-muted mt-3 mb-1">Revenue</p>
                    <h4 className="mb-3">
                      <span className="ri-arrow-left-down-box-line text-success me-1"></span>
                      <span>$71.5k</span>
                    </h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xxl-4 col-xl-12">
          <div className="card">
            <div className="d-flex card-header justify-content-between align-items-center">
              <h4 className="header-title">Total Revenue</h4>
              <div className="dropdown">
                <a href="#" className="dropdown-toggle drop-arrow-none card-drop" data-bs-toggle="dropdown">
                  <i className="ri-more-2-fill fs-18"></i>
                </a>
                <div className="dropdown-menu dropdown-menu-end">
                  <a href="#" className="dropdown-item">Sales Report</a>
                  <a href="#" className="dropdown-item">Export Report</a>
                  <a href="#" className="dropdown-item">Profit</a>
                  <a href="#" className="dropdown-item">Action</a>
                </div>
              </div>
            </div>
            <div className="card-body p-0 pt-1">
              <div className="px-2">
                <Chart options={lineChartOptions} series={lineChartOptions.series} type="line" height={299} />
              </div>
              <div className="border-top mt-2">
                <div className="row text-center align-items-center g-0">
                  <div className="col-md-4 col-12">
                    <p className="text-muted mt-3 mb-1">Payments</p>
                    <h4 className="mb-3">
                      <i className="ri-visa-line fs-24 me-2"></i>
                      <i className="ri-mastercard-line fs-24 me-2"></i>
                      <i className="ri-paypal-line fs-24"></i>
                    </h4>
                  </div>
                  <div className="col-md-4 col-6 border-start border-end">
                    <p className="text-muted mt-3 mb-1">Expenses</p>
                    <h4 className="mb-3">
                      <span className="ri-arrow-left-up-box-line text-danger me-1"></span>
                      <span>$15.07k</span>
                    </h4>
                  </div>
                  <div className="col-md-4 col">
                    <p className="text-muted mt-3 mb-1">Revenue</p>
                    <h4 className="mb-3">
                      <span className="ri-arrow-left-down-box-line text-success me-1"></span>
                      <span>$45.5k</span>
                    </h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Team Members */}
      <div className="row row-cols-xxl-5 row-cols-md-2 row-cols-1">
        {teamMembers.map((member, index) => (
          <div className="col" key={index}>
            <TeamMemberCard {...member} />
          </div>
        ))}
      </div>

      {/* Tables Row */}
      <div className="row">
        <div className="col-xxl-6">
          <div className="card">
            <div className="d-flex card-header justify-content-between align-items-center">
              <h4 className="header-title">Brands Listing</h4>
              <a href="#" className="btn btn-sm btn-light">Add Brand <i className="ti ti-plus ms-1"></i></a>
            </div>
            <div className="card-body p-0">
              <div className="bg-light bg-opacity-50 py-1 text-center">
                <p className="m-0"><b>75</b> Active brands out of <span className="fw-medium">120</span></p>
              </div>
              <div className="table-responsive">
                <table className="table table-custom table-centered table-sm table-nowrap table-hover mb-0">
                  <tbody>
                    {brands.map((brand, index) => (
                      <BrandRow key={index} {...brand} />
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="card-footer">
              <div className="align-items-center justify-content-between row text-center text-sm-start">
                <div className="col-sm">
                  <div className="text-muted">
                    Showing <span className="fw-semibold">5</span> of <span className="fw-semibold">20</span> Results
                  </div>
                </div>
                <div className="col-sm-auto mt-3 mt-sm-0">
                  <ul className="pagination pagination-boxed pagination-sm mb-0 justify-content-center">
                    <li className="page-item disabled">
                      <a href="#" className="page-link"><i className="ti ti-chevron-left"></i></a>
                    </li>
                    <li className="page-item active"><a href="#" className="page-link">1</a></li>
                    <li className="page-item"><a href="#" className="page-link">2</a></li>
                    <li className="page-item"><a href="#" className="page-link">3</a></li>
                    <li className="page-item">
                      <a href="#" className="page-link"><i className="ti ti-chevron-right"></i></a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xxl-6">
          <div className="card card-h-100">
            <div className="card-header d-flex flex-wrap align-items-center gap-2">
              <h4 className="header-title me-auto">Top Selling Products</h4>
              <div className="d-flex gap-2 justify-content-end text-end">
                <a href="#" className="btn btn-sm btn-light">Import <i className="ti ti-download ms-1"></i></a>
                <a href="#" className="btn btn-sm btn-primary">Export <i className="ti ti-file-export ms-1"></i></a>
              </div>
            </div>
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-custom align-middle table-nowrap table-hover mb-0">
                  <tbody>
                    {products.map((product, index) => (
                      <ProductRow key={index} {...product} />
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="card-footer">
              <div className="align-items-center justify-content-between row text-center text-sm-start">
                <div className="col-sm">
                  <div className="text-muted">
                    Showing <span className="fw-semibold">5</span> of <span className="fw-semibold">10</span> Results
                  </div>
                </div>
                <div className="col-sm-auto mt-3 mt-sm-0">
                  <ul className="pagination pagination-boxed pagination-sm mb-0 justify-content-center">
                    <li className="page-item disabled">
                      <a href="#" className="page-link"><i className="ti ti-chevron-left"></i></a>
                    </li>
                    <li className="page-item active"><a href="#" className="page-link">1</a></li>
                    <li className="page-item"><a href="#" className="page-link">2</a></li>
                    <li className="page-item">
                      <a href="#" className="page-link"><i className="ti ti-chevron-right"></i></a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
