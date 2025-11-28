import React, { useEffect } from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';

const Widgets: React.FC = () => {
  useEffect(() => {
    // Initialize counter up plugin if available
    const counters = document.querySelectorAll('[data-plugin="counterup"]');
    counters.forEach((counter) => {
      const target = parseInt(counter.getAttribute('data-plugin') || '0');
      // Simple counter animation
      let current = 0;
      const increment = target / 100;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          counter.textContent = target.toString();
          clearInterval(timer);
        } else {
          counter.textContent = Math.floor(current).toString();
        }
      }, 10);
    });
  }, []);

  // Chart options for radial charts
  const getRadialChartOptions = (value: number, colors: string[]): ApexOptions => ({
    series: [value],
    chart: {
      type: 'radialBar',
      height: 81,
      width: 81,
      sparkline: {
        enabled: false
      }
    },
    plotOptions: {
      radialBar: {
        offsetY: 0,
        hollow: {
          margin: 0,
          size: '50%'
        },
        dataLabels: {
          name: {
            show: false
          },
          value: {
            offsetY: 5,
            fontSize: '14px',
            fontWeight: '600',
            formatter: function (val: number) {
              return val + 'k';
            }
          }
        }
      }
    },
    grid: {
      padding: {
        top: -18,
        bottom: -20,
        left: -20,
        right: -20
      }
    },
    colors: colors
  });

  return (
    <>
      <div className="row row-cols-xxl-4 row-cols-md-2 row-cols-1">
        <div className="col">
          <div className="card">
            <div className="d-flex card-header justify-content-between align-items-center">
              <div>
                <h4 className="header-title">Total Orders</h4>
              </div>
              <div className="dropdown">
                <a href="#" className="dropdown-toggle drop-arrow-none card-drop" data-bs-toggle="dropdown" aria-expanded="false">
                  <i className="ri-more-2-fill fs-18"></i>
                </a>
                <div className="dropdown-menu dropdown-menu-end">
                  <a href="javascript:void(0);" className="dropdown-item">Sales Report</a>
                  <a href="javascript:void(0);" className="dropdown-item">Export Report</a>
                  <a href="javascript:void(0);" className="dropdown-item">Profit</a>
                  <a href="javascript:void(0);" className="dropdown-item">Action</a>
                </div>
              </div>
            </div>

            <div className="card-body pt-0">
              <div className="d-flex align-items-end gap-2 justify-content-between">
                <div className="text-end flex-shrink-0">
                  <Chart
                    options={getRadialChartOptions(65, ['#ff5b5b', '#F6F7FB'])}
                    series={[65]}
                    type="radialBar"
                    height={81}
                    width={81}
                  />
                </div>
                <div className="text-end">
                  <h3 className="fw-semibold">687.3k</h3>
                  <p className="text-muted mb-0">Since last month</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card">
            <div className="d-flex card-header justify-content-between align-items-center">
              <div>
                <h4 className="header-title">New Users</h4>
              </div>
              <div className="dropdown">
                <a href="#" className="dropdown-toggle drop-arrow-none card-drop" data-bs-toggle="dropdown" aria-expanded="false">
                  <i className="ri-more-2-fill fs-18"></i>
                </a>
                <div className="dropdown-menu dropdown-menu-end">
                  <a href="javascript:void(0);" className="dropdown-item">Sales Report</a>
                  <a href="javascript:void(0);" className="dropdown-item">Export Report</a>
                  <a href="javascript:void(0);" className="dropdown-item">Profit</a>
                  <a href="javascript:void(0);" className="dropdown-item">Action</a>
                </div>
              </div>
            </div>

            <div className="card-body pt-0">
              <div className="d-flex align-items-end gap-2 justify-content-between">
                <div className="text-end flex-shrink-0">
                  <Chart
                    options={getRadialChartOptions(75, ['#f9c851', '#F6F7FB'])}
                    series={[75]}
                    type="radialBar"
                    height={81}
                    width={81}
                  />
                </div>
                <div className="text-end">
                  <h3 className="fw-semibold">45.3k</h3>
                  <p className="text-muted mb-0">Since last month</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card">
            <div className="d-flex card-header justify-content-between align-items-center">
              <div>
                <h4 className="header-title">Total Orders</h4>
              </div>
              <div className="dropdown">
                <a href="#" className="dropdown-toggle drop-arrow-none card-drop" data-bs-toggle="dropdown" aria-expanded="false">
                  <i className="ri-more-2-fill fs-18"></i>
                </a>
                <div className="dropdown-menu dropdown-menu-end">
                  <a href="javascript:void(0);" className="dropdown-item">Sales Report</a>
                  <a href="javascript:void(0);" className="dropdown-item">Export Report</a>
                  <a href="javascript:void(0);" className="dropdown-item">Profit</a>
                  <a href="javascript:void(0);" className="dropdown-item">Action</a>
                </div>
              </div>
            </div>

            <div className="card-body pt-0">
              <div className="d-flex align-items-end gap-2 justify-content-between">
                <div className="text-end flex-shrink-0">
                  <Chart
                    options={getRadialChartOptions(75, ['#ff5b5b', '#F6F7FB'])}
                    series={[75]}
                    type="radialBar"
                    height={81}
                    width={81}
                  />
                </div>
                <div className="text-end">
                  <h3 className="fw-semibold">687.3k</h3>
                  <p className="text-muted mb-0">Since last month</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card">
            <div className="d-flex card-header justify-content-between align-items-center">
              <div>
                <h4 className="header-title">New Users</h4>
              </div>
              <div className="dropdown">
                <a href="#" className="dropdown-toggle drop-arrow-none card-drop" data-bs-toggle="dropdown" aria-expanded="false">
                  <i className="ri-more-2-fill fs-18"></i>
                </a>
                <div className="dropdown-menu dropdown-menu-end">
                  <a href="javascript:void(0);" className="dropdown-item">Sales Report</a>
                  <a href="javascript:void(0);" className="dropdown-item">Export Report</a>
                  <a href="javascript:void(0);" className="dropdown-item">Profit</a>
                  <a href="javascript:void(0);" className="dropdown-item">Action</a>
                </div>
              </div>
            </div>

            <div className="card-body pt-0">
              <div className="d-flex align-items-end gap-2 justify-content-between">
                <div className="text-end flex-shrink-0">
                  <Chart
                    options={getRadialChartOptions(75, ['#f9c851', '#F6F7FB'])}
                    series={[75]}
                    type="radialBar"
                    height={81}
                    width={81}
                  />
                </div>
                <div className="text-end">
                  <h3 className="fw-semibold">45.3k</h3>
                  <p className="text-muted mb-0">Since last month</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row row-cols-xxl-4 row-cols-md-2 row-cols-1">
        <div className="col">
          <div className="card">
            <div className="d-flex card-header justify-content-between align-items-center">
              <div>
                <h4 className="header-title">Total Revenue</h4>
              </div>
              <div className="dropdown">
                <a href="#" className="dropdown-toggle drop-arrow-none card-drop" data-bs-toggle="dropdown" aria-expanded="false">
                  <i className="ri-more-2-fill fs-18"></i>
                </a>
                <div className="dropdown-menu dropdown-menu-end">
                  <a href="javascript:void(0);" className="dropdown-item">Sales Report</a>
                  <a href="javascript:void(0);" className="dropdown-item">Export Report</a>
                  <a href="javascript:void(0);" className="dropdown-item">Profit</a>
                  <a href="javascript:void(0);" className="dropdown-item">Action</a>
                </div>
              </div>
            </div>

            <div className="card-body pt-0">
              <div className="d-flex align-items-center gap-2 justify-content-between">
                <span className="badge bg-success rounded-pill fs-13">32% <i className="ti ti-trending-up"></i> </span>
                <div className="text-end">
                  <h3 className="fw-semibold">$5.42M</h3>
                  <p className="text-muted mb-0">Since last month</p>
                </div>
              </div>

              <div className="progress progress-soft progress-sm mt-3">
                <div className="progress-bar bg-success" role="progressbar" style={{ width: '25%' }} aria-valuenow={25} aria-valuemin={0} aria-valuemax={100}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card">
            <div className="d-flex card-header justify-content-between align-items-center">
              <div>
                <h4 className="header-title">Customer Satisfaction</h4>
              </div>
              <div className="dropdown">
                <a href="#" className="dropdown-toggle drop-arrow-none card-drop" data-bs-toggle="dropdown" aria-expanded="false">
                  <i className="ri-more-2-fill fs-18"></i>
                </a>
                <div className="dropdown-menu dropdown-menu-end">
                  <a href="javascript:void(0);" className="dropdown-item">Sales Report</a>
                  <a href="javascript:void(0);" className="dropdown-item">Export Report</a>
                  <a href="javascript:void(0);" className="dropdown-item">Profit</a>
                  <a href="javascript:void(0);" className="dropdown-item">Action</a>
                </div>
              </div>
            </div>

            <div className="card-body pt-0">
              <div className="d-flex align-items-center gap-2 justify-content-between">
                <span className="badge bg-info rounded-pill fs-13">5.7% <i className="ti ti-trending-down"></i> </span>
                <div className="text-end">
                  <h3 className="fw-semibold">94.3%</h3>
                  <p className="text-muted mb-0">Since last month</p>
                </div>
              </div>

              <div className="progress progress-soft progress-sm mt-3">
                <div className="progress-bar bg-info" role="progressbar" style={{ width: '94.3%' }} aria-valuenow={94.3} aria-valuemin={0} aria-valuemax={100}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card">
            <div className="d-flex card-header justify-content-between align-items-center">
              <div>
                <h4 className="header-title">Total Revenue</h4>
              </div>
              <div className="dropdown">
                <a href="#" className="dropdown-toggle drop-arrow-none card-drop" data-bs-toggle="dropdown" aria-expanded="false">
                  <i className="ri-more-2-fill fs-18"></i>
                </a>
                <div className="dropdown-menu dropdown-menu-end">
                  <a href="javascript:void(0);" className="dropdown-item">Sales Report</a>
                  <a href="javascript:void(0);" className="dropdown-item">Export Report</a>
                  <a href="javascript:void(0);" className="dropdown-item">Profit</a>
                  <a href="javascript:void(0);" className="dropdown-item">Action</a>
                </div>
              </div>
            </div>

            <div className="card-body pt-0">
              <div className="d-flex align-items-center gap-2 justify-content-between">
                <span className="badge bg-success rounded-pill fs-13">32% <i className="ti ti-trending-up"></i> </span>
                <div className="text-end">
                  <h3 className="fw-semibold">$5.42M</h3>
                  <p className="text-muted mb-0">Since last month</p>
                </div>
              </div>

              <div className="progress progress-soft progress-sm mt-3">
                <div className="progress-bar bg-success" role="progressbar" style={{ width: '25%' }} aria-valuenow={25} aria-valuemin={0} aria-valuemax={100}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card">
            <div className="d-flex card-header justify-content-between align-items-center">
              <div>
                <h4 className="header-title">Customer Satisfaction</h4>
              </div>
              <div className="dropdown">
                <a href="#" className="dropdown-toggle drop-arrow-none card-drop" data-bs-toggle="dropdown" aria-expanded="false">
                  <i className="ri-more-2-fill fs-18"></i>
                </a>
                <div className="dropdown-menu dropdown-menu-end">
                  <a href="javascript:void(0);" className="dropdown-item">Sales Report</a>
                  <a href="javascript:void(0);" className="dropdown-item">Export Report</a>
                  <a href="javascript:void(0);" className="dropdown-item">Profit</a>
                  <a href="javascript:void(0);" className="dropdown-item">Action</a>
                </div>
              </div>
            </div>

            <div className="card-body pt-0">
              <div className="d-flex align-items-center gap-2 justify-content-between">
                <span className="badge bg-info rounded-pill fs-13">5.7% <i className="ti ti-trending-down"></i> </span>
                <div className="text-end">
                  <h3 className="fw-semibold">94.3%</h3>
                  <p className="text-muted mb-0">Since last month</p>
                </div>
              </div>

              <div className="progress progress-soft progress-sm mt-3">
                <div className="progress-bar bg-info" role="progressbar" style={{ width: '94.3%' }} aria-valuenow={94.3} aria-valuemin={0} aria-valuemax={100}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row row-cols-xxl-4 row-cols-md-2 row-cols-1">
        <div className="col">
          <div className="card">
            <div className="card-body d-flex align-items-center gap-2">
              <img src="/images/users/avatar-4.jpg" alt="team-member-image" className="me-1 avatar-xl img-thumbnail rounded-circle" />
              <div>
                <h5>Jane Doe</h5>
                <p className="text-muted">UI/UX Designer</p>
                <p className="m-0 fs-14">90+ Feedbacks <a href="#!" className="link-reset fw-medium"><i className="ti ti-arrow-right"></i></a></p>
              </div>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card">
            <div className="card-body d-flex align-items-center gap-2">
              <img src="/images/users/avatar-5.jpg" alt="team-member-image" className="me-1 avatar-xl img-thumbnail rounded-circle" />
              <div>
                <h5>Emily Brown</h5>
                <p className="text-muted">Software Engineer</p>
                <p className="m-0 fs-14">100+ Feedbacks <a href="#!" className="link-reset fw-medium"><i className="ti ti-arrow-right"></i></a></p>
              </div>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card">
            <div className="card-body d-flex align-items-center gap-2">
              <img src="/images/users/avatar-6.jpg" alt="team-member-image" className="me-1 avatar-xl img-thumbnail rounded-circle" />
              <div>
                <h5>Mark Wilson</h5>
                <p className="text-muted">Marketing Specialist</p>
                <p className="m-0 fs-14">70+ Feedbacks <a href="#!" className="link-reset fw-medium"><i className="ti ti-arrow-right"></i></a></p>
              </div>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card">
            <div className="card-body d-flex align-items-center gap-2">
              <img src="/images/users/avatar-3.jpg" alt="team-member-image" className="me-1 avatar-xl img-thumbnail rounded-circle" />
              <div>
                <h5>Sara Johnson</h5>
                <p className="text-muted">Data Analyst</p>
                <p className="m-0 fs-14">50+ Feedbacks <a href="#!" className="link-reset fw-medium"><i className="ti ti-arrow-right"></i></a></p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-3 col-md-6">
          <div className="card">
            <div className="card-body widget-user">
              <div className="text-center">
                <h2 className="fw-normal text-primary" data-plugin="counterup">6599</h2>
                <p className="mb-0 fw-semibold">Statistics</p>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-md-6">
          <div className="card">
            <div className="card-body widget-user">
              <div className="text-center">
                <h2 className="text-danger" data-plugin="counterup">5894</h2>
                <p className="mb-0 fw-semibold">Total Revenue</p>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-md-6">
          <div className="card">
            <div className="card-body widget-user">
              <div className="text-center">
                <h2 className="fw-semibold text-warning" data-plugin="counterup">452</h2>
                <p className="mb-0 fw-semibold">Sales Analytics</p>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-md-6">
          <div className="card">
            <div className="card-body widget-user">
              <div className="text-center">
                <h2 className="fw-bold text-info" data-plugin="counterup">1254</h2>
                <p className="mb-0 fw-semibold">Daily Sales</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-3 col-md-6">
          <div className="card overflow-hidden">
            <div className="card-header d-flex justify-content-between align-items-center border-bottom border-dashed">
              <h4 className="header-title mb-0">My Team Members</h4>

              <div className="dropdown">
                <a href="#" className="dropdown-toggle drop-arrow-none card-drop" data-bs-toggle="dropdown" aria-expanded="false">
                  <i className="ri-more-2-fill fs-18"></i>
                </a>
                <div className="dropdown-menu dropdown-menu-end">
                  <a href="javascript:void(0);" className="dropdown-item">Sales Report</a>
                  <a href="javascript:void(0);" className="dropdown-item">Export Report</a>
                  <a href="javascript:void(0);" className="dropdown-item">Profit</a>
                  <a href="javascript:void(0);" className="dropdown-item">Action</a>
                </div>
              </div>
            </div>

            <ul className="list-group mb-0 list-group-flush">
              <li className="list-group-item border-light">
                <div className="d-flex align-items-center gap-2">
                  <div className="avatar-sm">
                    <img src="/images/users/avatar-2.jpg" alt="" className="img-fluid rounded-circle" />
                  </div>
                  <div>
                    <h5 className="mb-0 lh-base"><a href="#!" className="text-reset">Michael Zenaty</a></h5>
                    <p className="text-muted mb-0 fs-13">CEO</p>
                  </div>
                  <div className="ms-auto">
                    <a href="#" className="btn btn-sm btn-soft-primary">Contact</a>
                  </div>
                </div>
              </li>

              <li className="list-group-item border-light">
                <div className="d-flex align-items-center gap-2">
                  <div className="avatar-sm">
                    <img src="/images/users/avatar-3.jpg" alt="" className="img-fluid rounded-circle" />
                  </div>
                  <div>
                    <h5 className="mb-0 lh-base"><a href="#!" className="text-reset">Sarah Johnson</a></h5>
                    <p className="text-muted mb-0 fs-13">Marketing Manager</p>
                  </div>
                  <div className="ms-auto">
                    <a href="#" className="btn btn-sm btn-soft-primary">Contact</a>
                  </div>
                </div>
              </li>

              <li className="list-group-item border-light">
                <div className="d-flex align-items-center gap-2">
                  <div className="avatar-sm">
                    <img src="/images/users/avatar-4.jpg" alt="" className="img-fluid rounded-circle" />
                  </div>
                  <div>
                    <h5 className="mb-0 lh-base"><a href="#!" className="text-reset">David Lee</a></h5>
                    <p className="text-muted mb-0 fs-13">Software Developer</p>
                  </div>
                  <div className="ms-auto">
                    <a href="#" className="btn btn-sm btn-soft-primary">Contact</a>
                  </div>
                </div>
              </li>

              <li className="list-group-item border-light">
                <div className="d-flex align-items-center gap-2">
                  <div className="avatar-sm">
                    <img src="/images/users/avatar-6.jpg" alt="" className="img-fluid rounded-circle" />
                  </div>
                  <div>
                    <h5 className="mb-0 lh-base"><a href="#!" className="text-reset">Chris Brown</a></h5>
                    <p className="text-muted mb-0 fs-13">UI/UX Specialist</p>
                  </div>
                  <div className="ms-auto">
                    <a href="#" className="btn btn-sm btn-soft-primary">Contact</a>
                  </div>
                </div>
              </li>

              <li className="list-group-item border-light">
                <div className="d-flex align-items-center gap-2">
                  <div className="avatar-sm">
                    <img src="/images/users/avatar-7.jpg" alt="" className="img-fluid rounded-circle" />
                  </div>
                  <div>
                    <h5 className="mb-0 lh-base"><a href="#!" className="text-reset">Sophia Martinez</a></h5>
                    <p className="text-muted mb-0 fs-13">Content Strategist</p>
                  </div>
                  <div className="ms-auto">
                    <a href="#" className="btn btn-sm btn-soft-primary">Contact</a>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="col-xl-3 col-md-6">
          <div className="card">
            <div className="text-center card-body">
              <div className="dropdown float-end">
                <a href="#" className="dropdown-toggle drop-arrow-none card-drop" data-bs-toggle="dropdown" aria-expanded="false">
                  <i className="ri-more-2-fill fs-18"></i>
                </a>
                <div className="dropdown-menu dropdown-menu-end">
                  <a href="javascript:void(0);" className="dropdown-item">Sales Report</a>
                  <a href="javascript:void(0);" className="dropdown-item">Export Report</a>
                  <a href="javascript:void(0);" className="dropdown-item">Profit</a>
                  <a href="javascript:void(0);" className="dropdown-item">Action</a>
                </div>
              </div>
              <div>
                <img src="/images/users/avatar-9.jpg" className="rounded-circle avatar-xl img-thumbnail mb-3" alt="profile-image" />

                <p className="text-muted fs-13 mb-4">
                  Hi, I'm a passionate and creative web designer with a keen eye for aesthetics and functionality.
                </p>

                <div className="text-start">
                  <p className="text-muted fs-13"><strong>Full Name :</strong> <span className="ms-2">Johnathan Deo</span></p>
                  <p className="text-muted fs-13"><strong>Mobile :</strong><span className="ms-2">(123) 123 1234</span></p>
                  <p className="text-muted fs-13"><strong>Email :</strong> <span className="ms-2">coderthemes@gmail.com</span></p>
                  <p className="text-muted fs-13"><strong>Location :</strong> <span className="ms-2">USA</span></p>
                </div>

                <ul className="list-inline mt-2 mb-0">
                  <li className="list-inline-item">
                    <a href="javascript: void(0);" className="border border-primary text-primary rounded-circle p-1 fs-16 d-flex justify-content-center align-items-center"><i className="ti ti-brand-facebook"></i></a>
                  </li>
                  <li className="list-inline-item">
                    <a href="javascript: void(0);" className="border border-danger text-danger rounded-circle p-1 fs-16 d-flex justify-content-center align-items-center"><i className="ti ti-brand-google"></i></a>
                  </li>
                  <li className="list-inline-item">
                    <a href="javascript: void(0);" className="border border-info text-info rounded-circle p-1 fs-16 d-flex justify-content-center align-items-center"><i className="ti ti-brand-twitter"></i></a>
                  </li>
                  <li className="list-inline-item">
                    <a href="javascript: void(0);" className="border border-secondary text-secondary rounded-circle p-1 fs-16 d-flex justify-content-center align-items-center"><i className="ti ti-brand-github"></i></a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-md-6">
          <div className="card">
            <div className="card-header d-flex justify-content-between align-items-center border-bottom border-dashed">
              <h4 className="header-title mb-0">Progress Bars</h4>

              <div className="dropdown">
                <a href="#" className="dropdown-toggle drop-arrow-none card-drop" data-bs-toggle="dropdown" aria-expanded="false">
                  <i className="ri-more-2-fill fs-18"></i>
                </a>
                <div className="dropdown-menu dropdown-menu-end">
                  <a href="javascript:void(0);" className="dropdown-item">Sales Report</a>
                  <a href="javascript:void(0);" className="dropdown-item">Export Report</a>
                  <a href="javascript:void(0);" className="dropdown-item">Profit</a>
                  <a href="javascript:void(0);" className="dropdown-item">Action</a>
                </div>
              </div>
            </div>

            <div className="card-body">
              <h5 className="mt-0">iMacs <span className="text-primary float-end">80%</span></h5>
              <div className="progress progress-soft progress-sm mt-0 mb-3">
                <div className="progress-bar bg-primary" role="progressbar" aria-valuenow={80} aria-valuemin={0} aria-valuemax={100} style={{ width: '80%' }}></div>
              </div>

              <h5 className="mt-0">iBooks <span className="text-secondary float-end">50%</span></h5>
              <div className="progress progress-soft progress-sm mt-0 mb-3">
                <div className="progress-bar bg-secondary" role="progressbar" aria-valuenow={50} aria-valuemin={0} aria-valuemax={100} style={{ width: '50%' }}></div>
              </div>

              <h5 className="mt-0">iPhone 5s <span className="text-info float-end">70%</span></h5>
              <div className="progress progress-soft progress-sm mt-0 mb-3">
                <div className="progress-bar bg-info" role="progressbar" aria-valuenow={70} aria-valuemin={0} aria-valuemax={100} style={{ width: '70%' }}></div>
              </div>

              <h5 className="mt-0">iPhone 6 <span className="text-warning float-end">65%</span></h5>
              <div className="progress progress-soft progress-sm mt-0 mb-3">
                <div className="progress-bar bg-warning" role="progressbar" aria-valuenow={65} aria-valuemin={0} aria-valuemax={100} style={{ width: '65%' }}></div>
              </div>

              <h5 className="mt-0">iPhone 4 <span className="text-danger float-end">65%</span></h5>
              <div className="progress progress-soft progress-sm mt-0 mb-3">
                <div className="progress-bar bg-danger" role="progressbar" aria-valuenow={65} aria-valuemin={0} aria-valuemax={100} style={{ width: '65%' }}></div>
              </div>

              <h5 className="mt-0">iPhone 6s <span className="text-success float-end">40%</span></h5>
              <div className="progress progress-soft progress-sm mt-0">
                <div className="progress-bar bg-success" role="progressbar" aria-valuenow={40} aria-valuemin={0} aria-valuemax={100} style={{ width: '40%' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-md-6">
          <div className="card overflow-hidden">
            <div className="card-header d-flex justify-content-between align-items-center border-bottom border-dashed">
              <h4 className="header-title mb-0">Upcoming Reminders</h4>

              <div className="dropdown">
                <a href="#" className="dropdown-toggle drop-arrow-none card-drop" data-bs-toggle="dropdown" aria-expanded="false">
                  <i className="ri-more-2-fill fs-18"></i>
                </a>
                <div className="dropdown-menu dropdown-menu-end">
                  <a href="javascript:void(0);" className="dropdown-item">Sales Report</a>
                  <a href="javascript:void(0);" className="dropdown-item">Export Report</a>
                  <a href="javascript:void(0);" className="dropdown-item">Profit</a>
                  <a href="javascript:void(0);" className="dropdown-item">Action</a>
                </div>
              </div>
            </div>

            <ul className="list-group mb-0 list-group-flush">
              <li className="list-group-item border-light">
                <div className="d-flex align-items-center gap-2">
                  <div className="me-1">
                    <i className="ri-circle-fill text-primary"></i>
                  </div>
                  <div>
                    <h5 className="mb-1">Meet Manager</h5>
                    <span className="text-muted fs-12 text-truncate d-block">February 24, 2025 - 10:30am to 12:45pm</span>
                  </div>
                  <div className="ms-auto">
                    <a href="#" className="text-decoration-underline fw-semibold ms-auto link-offset-2">View <i className="ti ti-arrow"></i></a>
                  </div>
                </div>
              </li>

              <li className="list-group-item border-light">
                <div className="d-flex align-items-center gap-2">
                  <div className="me-1">
                    <i className="ri-circle-fill text-success"></i>
                  </div>
                  <div>
                    <h5 className="mb-1">Team Stand-Up</h5>
                    <span className="text-muted fs-12 text-truncate d-block">February 25, 2025 - 9:00am to 9:30am</span>
                  </div>
                  <div className="ms-auto">
                    <a href="#" className="text-decoration-underline fw-semibold ms-auto link-offset-2">View <i className="ti ti-arrow"></i></a>
                  </div>
                </div>
              </li>

              <li className="list-group-item border-light">
                <div className="d-flex align-items-center gap-2">
                  <div className="me-1">
                    <i className="ri-circle-fill text-danger"></i>
                  </div>
                  <div>
                    <h5 className="mb-1">Client Presentation</h5>
                    <span className="text-muted fs-12 text-truncate d-block">February 26, 2025 - 2:00pm to 4:00pm</span>
                  </div>
                  <div className="ms-auto">
                    <a href="#" className="text-decoration-underline fw-semibold ms-auto link-offset-2">View <i className="ti ti-arrow"></i></a>
                  </div>
                </div>
              </li>

              <li className="list-group-item border-light">
                <div className="d-flex align-items-center gap-2">
                  <div className="me-1">
                    <i className="ri-circle-fill text-warning"></i>
                  </div>
                  <div>
                    <h5 className="mb-1">Project Kickoff</h5>
                    <span className="text-muted fs-12 text-truncate d-block">February 27, 2025 - 11:00am to 1:00pm</span>
                  </div>
                  <div className="ms-auto">
                    <a href="#" className="text-decoration-underline fw-semibold ms-auto link-offset-2">View <i className="ti ti-arrow"></i></a>
                  </div>
                </div>
              </li>

              <li className="list-group-item border-light">
                <div className="d-flex align-items-center gap-2">
                  <div className="me-1">
                    <i className="ri-circle-fill text-info"></i>
                  </div>
                  <div>
                    <h5 className="mb-1">Monthly Review</h5>
                    <span className="text-muted fs-12 text-truncate d-block">February 28, 2025 - 3:00pm to 5:00pm</span>
                  </div>
                  <div className="ms-auto">
                    <a href="#" className="text-decoration-underline fw-semibold ms-auto link-offset-2">View <i className="ti ti-arrow"></i></a>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default Widgets;
