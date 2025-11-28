import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSidebarContext } from '@/context/SidebarContext';
import { useTheme } from '@/context/ThemeContext';
import { useScrollHeader } from '@/hooks/useScrollHeader';

interface TopbarProps {
  title?: string;
}

const languages = [
  { code: 'en', name: 'English', flag: '/images/flags/us.svg' },
  { code: 'hi', name: 'Hindi', flag: '/images/flags/in.svg' },
  { code: 'de', name: 'German', flag: '/images/flags/de.svg' },
  { code: 'it', name: 'Italian', flag: '/images/flags/it.svg' },
  { code: 'es', name: 'Spanish', flag: '/images/flags/es.svg' },
  { code: 'ru', name: 'Russian', flag: '/images/flags/ru.svg' },
];

const notifications = [
  {
    id: '1',
    avatar: '/images/users/avatar-2.jpg',
    title: 'Glady Haid',
    description: 'commented on Adminto admin status',
    time: '25m ago',
    isRead: false,
  },
  {
    id: '2',
    avatar: '/images/users/avatar-4.jpg',
    title: 'Tommy Berry',
    description: 'donated $100.00 for Carbon removal program',
    time: '58m ago',
    isRead: true,
  },
  {
    id: '3',
    icon: 'solar:wallet-money-bold-duotone',
    iconBg: 'success',
    title: 'Withdrawal',
    description: 'You withdraw a $500 by New York ATM',
    time: '2h ago',
    isRead: true,
  },
  {
    id: '4',
    avatar: '/images/users/avatar-7.jpg',
    title: 'Richard Allen',
    description: 'followed you in Facebook',
    time: '3h ago',
    isRead: true,
  },
  {
    id: '5',
    avatar: '/images/users/avatar-10.jpg',
    title: 'Victor Collier',
    description: 'liked your recent photo in Instagram',
    time: '10h ago',
    isRead: true,
  },
];

const apps = [
  { name: 'Slack', icon: '/images/brands/slack.svg', url: '#' },
  { name: 'Gitlab', icon: '/images/brands/gitlab.svg', url: '#' },
  { name: 'Dribbble', icon: '/images/brands/dribbble.svg', url: '#' },
  { name: 'Bitbucket', icon: '/images/brands/bitbucket.svg', url: '#' },
  { name: 'Dropbox', icon: '/images/brands/dropbox.svg', url: '#' },
  { name: 'G Cloud', icon: '/images/brands/google-cloud.svg', url: '#' },
  { name: 'AWS', icon: '/images/brands/aws.svg', url: '#' },
  { name: 'Server', icon: '/images/brands/digital-ocean.svg', url: '#' },
  { name: 'Bootstrap', icon: '/images/brands/bootstrap.svg', url: '#' },
];

const Topbar: React.FC<TopbarProps> = ({ title = 'Welcome!' }) => {
  const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);
  const { toggleSidebar } = useSidebarContext();
  const { toggleTheme } = useTheme();

  // Enable scroll header effect
  useScrollHeader('header');

  return (
    <>
      {/* Topbar Start */}
      <header className="app-topbar" id="header">
        <div className="page-container topbar-menu">
          <div className="d-flex align-items-center gap-2">
            {/* Brand Logo */}
            <Link to="/" className="logo">
              <span className="logo-light">
                <span className="logo-lg">
                  <img src="/images/logo.png" alt="logo" />
                </span>
                <span className="logo-sm">
                  <img src="/images/logo-sm.png" alt="small logo" />
                </span>
              </span>
              <span className="logo-dark">
                <span className="logo-lg">
                  <img src="/images/logo-dark.png" alt="dark logo" />
                </span>
                <span className="logo-sm">
                  <img src="/images/logo-sm.png" alt="small logo" />
                </span>
              </span>
            </Link>

            {/* Sidebar Menu Toggle Button */}
            <button className="sidenav-toggle-button px-2" onClick={toggleSidebar}>
              <i className="ri-menu-5-line fs-24"></i>
            </button>

            {/* Horizontal Menu Toggle Button */}
            <button
              className="topnav-toggle-button px-2"
              data-bs-toggle="collapse"
              data-bs-target="#topnav-menu-content"
            >
              <i className="ri-menu-5-line fs-24"></i>
            </button>

            {/* Topbar Page Title */}
            <div className="topbar-item d-none d-md-flex px-2">
              <div>
                <h4 className="page-title fs-20 fw-semibold mb-0">{title}</h4>
              </div>
            </div>
          </div>

          <div className="d-flex align-items-center gap-2">
            {/* Search for small devices */}
            <div className="topbar-item d-flex d-xl-none">
              <button
                className="topbar-link"
                data-bs-toggle="modal"
                data-bs-target="#searchModal"
                type="button"
              >
                <i className="ri-search-line fs-22"></i>
              </button>
            </div>

            {/* Button Trigger Search Modal */}
            <div
              className="topbar-search text-muted d-none d-xl-flex gap-2 me-2 align-items-center"
              data-bs-toggle="modal"
              data-bs-target="#searchModal"
              style={{ cursor: 'pointer' }}
            >
              <i className="ri-search-line fs-18"></i>
              <span className="me-2">Search something..</span>
            </div>

            {/* Language Dropdown */}
            <div className="topbar-item">
              <div className="dropdown">
                <button
                  className="topbar-link"
                  data-bs-toggle="dropdown"
                  data-bs-offset="0,32"
                  type="button"
                  aria-haspopup="false"
                  aria-expanded="false"
                >
                  <img
                    src={selectedLanguage.flag}
                    alt="user-image"
                    className="w-100 rounded"
                    height="18"
                  />
                </button>
                <div className="dropdown-menu dropdown-menu-end">
                  {languages.map((lang) => (
                    <a
                      key={lang.code}
                      href="#"
                      className="dropdown-item"
                      onClick={(e) => {
                        e.preventDefault();
                        setSelectedLanguage(lang);
                      }}
                    >
                      <img
                        src={lang.flag}
                        alt={lang.name}
                        className="me-1 rounded"
                        height="18"
                      />
                      <span className="align-middle">{lang.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Notification Dropdown */}
            <div className="topbar-item">
              <div className="dropdown">
                <button
                  className="topbar-link dropdown-toggle drop-arrow-none"
                  data-bs-toggle="dropdown"
                  data-bs-offset="0,25"
                  type="button"
                  data-bs-auto-close="outside"
                  aria-haspopup="false"
                  aria-expanded="false"
                >
                  <i className="ri-notification-snooze-line animate-ring fs-22"></i>
                  <span className="noti-icon-badge"></span>
                </button>
                <div
                  className="dropdown-menu p-0 dropdown-menu-end dropdown-menu-lg"
                  style={{ minHeight: '300px' }}
                >
                  <div className="p-2 border-bottom position-relative border-dashed">
                    <div className="row align-items-center">
                      <div className="col">
                        <h6 className="m-0 fs-16 fw-semibold">Notifications</h6>
                      </div>
                      <div className="col-auto">
                        <div className="dropdown">
                          <a
                            href="#"
                            className="dropdown-toggle drop-arrow-none link-dark"
                            data-bs-toggle="dropdown"
                            data-bs-offset="0,15"
                            aria-expanded="false"
                          >
                            <i className="ri-settings-2-line fs-22 align-middle"></i>
                          </a>
                          <div className="dropdown-menu dropdown-menu-end">
                            <a href="#" className="dropdown-item">Mark as Read</a>
                            <a href="#" className="dropdown-item">Delete All</a>
                            <a href="#" className="dropdown-item">Do not Disturb</a>
                            <a href="#" className="dropdown-item">Other Settings</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="position-relative rounded-0" style={{ maxHeight: '300px', overflowY: 'auto' }}>
                    {notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className={`dropdown-item notification-item py-2 text-wrap ${!notif.isRead ? 'active' : ''}`}
                      >
                        <span className="d-flex align-items-center">
                          <span className="me-3 position-relative flex-shrink-0">
                            {notif.avatar ? (
                              <img
                                src={notif.avatar}
                                className="avatar-lg rounded-circle"
                                alt=""
                              />
                            ) : (
                              <div className="avatar-lg flex-shrink-0 me-3">
                                <span className={`avatar-title bg-${notif.iconBg}-subtle text-${notif.iconBg} rounded-circle fs-22`}>
                                  <i className={notif.icon}></i>
                                </span>
                              </div>
                            )}
                          </span>
                          <span className="flex-grow-1 text-muted">
                            <span className="fw-medium text-body">{notif.title}</span>
                            {' '}{notif.description}
                            <br />
                            <span className="fs-12">{notif.time}</span>
                          </span>
                          <span className="notification-item-close">
                            <button
                              type="button"
                              className="btn btn-ghost-danger rounded-circle btn-sm btn-icon"
                            >
                              <i className="ri-close-line fs-16"></i>
                            </button>
                          </span>
                        </span>
                      </div>
                    ))}
                  </div>
                  <a
                    href="#"
                    className="dropdown-item notification-item text-center text-reset text-decoration-underline fw-bold notify-item border-top border-light py-2"
                  >
                    View All
                  </a>
                </div>
              </div>
            </div>

            {/* Apps Dropdown */}
            <div className="topbar-item d-none d-sm-flex">
              <div className="dropdown">
                <button
                  className="topbar-link dropdown-toggle drop-arrow-none"
                  data-bs-toggle="dropdown"
                  data-bs-offset="0,25"
                  type="button"
                  aria-haspopup="false"
                  aria-expanded="false"
                >
                  <i className="ri-apps-2-add-line fs-22"></i>
                </button>
                <div className="dropdown-menu dropdown-menu-end dropdown-menu-lg p-0">
                  <div className="p-2">
                    <div className="row g-0">
                      {apps.slice(0, 3).map((app) => (
                        <div key={app.name} className="col">
                          <a className="dropdown-icon-item" href={app.url}>
                            <img src={app.icon} alt={app.name} />
                            <span>{app.name}</span>
                          </a>
                        </div>
                      ))}
                    </div>
                    <div className="row g-0">
                      {apps.slice(3, 6).map((app) => (
                        <div key={app.name} className="col">
                          <a className="dropdown-icon-item" href={app.url}>
                            <img src={app.icon} alt={app.name} />
                            <span>{app.name}</span>
                          </a>
                        </div>
                      ))}
                    </div>
                    <div className="row g-0">
                      {apps.slice(6, 9).map((app) => (
                        <div key={app.name} className="col">
                          <a className="dropdown-icon-item" href={app.url}>
                            <img src={app.icon} alt={app.name} />
                            <span>{app.name}</span>
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Button Trigger Customizer Offcanvas */}
            <div className="topbar-item d-none d-sm-flex">
              <button
                className="topbar-link"
                data-bs-toggle="offcanvas"
                data-bs-target="#theme-settings-offcanvas"
                type="button"
              >
                <i className="ri-settings-4-line fs-22"></i>
              </button>
            </div>

            {/* Light/Dark Mode Button */}
            <div className="topbar-item d-none d-sm-flex">
              <button className="topbar-link" id="light-dark-mode" type="button" onClick={toggleTheme}>
                <i className="ri-moon-line light-mode-icon fs-22"></i>
                <i className="ri-sun-line dark-mode-icon fs-22"></i>
              </button>
            </div>

            {/* User Dropdown */}
            <div className="topbar-item nav-user">
              <div className="dropdown">
                <a
                  className="topbar-link dropdown-toggle drop-arrow-none px-2"
                  data-bs-toggle="dropdown"
                  data-bs-offset="0,25"
                  href="#"
                  role="button"
                  aria-haspopup="false"
                  aria-expanded="false"
                >
                  <img
                    src="/images/users/avatar-1.jpg"
                    width="32"
                    className="rounded-circle me-lg-2 d-flex"
                    alt="user-image"
                  />
                  <span className="d-lg-flex flex-column gap-1 d-none">
                    <h5 className="my-0">Nowak Helme</h5>
                  </span>
                  <i className="ri-arrow-down-s-line d-none d-lg-block align-middle ms-1"></i>
                </a>
                <div className="dropdown-menu dropdown-menu-end">
                  <div className="dropdown-header noti-title">
                    <h6 className="text-overflow m-0">Welcome !</h6>
                  </div>
                  <a href="#" className="dropdown-item">
                    <i className="ri-account-circle-line me-1 fs-16 align-middle"></i>
                    <span className="align-middle">My Account</span>
                  </a>
                  <a href="#" className="dropdown-item">
                    <i className="ri-wallet-3-line me-1 fs-16 align-middle"></i>
                    <span className="align-middle">Wallet : <span className="fw-semibold">$89.25k</span></span>
                  </a>
                  <a href="#" className="dropdown-item">
                    <i className="ri-settings-2-line me-1 fs-16 align-middle"></i>
                    <span className="align-middle">Settings</span>
                  </a>
                  <a href="#" className="dropdown-item">
                    <i className="ri-question-line me-1 fs-16 align-middle"></i>
                    <span className="align-middle">Support</span>
                  </a>
                  <div className="dropdown-divider"></div>
                  <a href="#" className="dropdown-item">
                    <i className="ri-lock-line me-1 fs-16 align-middle"></i>
                    <span className="align-middle">Lock Screen</span>
                  </a>
                  <Link to="/auth/logout" className="dropdown-item active fw-semibold text-danger">
                    <i className="ri-logout-box-line me-1 fs-16 align-middle"></i>
                    <span className="align-middle">Sign Out</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      {/* Topbar End */}

      {/* Search Modal */}
      <div className="modal fade" id="searchModal" tabIndex={-1} aria-hidden="true">
        <div className="modal-dialog modal-lg">
          <div className="modal-content bg-transparent">
            <form>
              <div className="card mb-1">
                <div className="px-3 py-2 d-flex flex-row align-items-center">
                  <i className="ri-search-line fs-22"></i>
                  <input
                    type="search"
                    className="form-control border-0"
                    placeholder="Search for actions, people,"
                    autoFocus
                  />
                  <button
                    type="button"
                    className="btn p-0"
                    data-bs-dismiss="modal"
                  >
                    [esc]
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Topbar;
