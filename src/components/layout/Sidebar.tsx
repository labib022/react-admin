import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import SimpleBar from 'simplebar-react';
import classNames from 'classnames';
import { MenuItem } from '@/types';
import { menuItems } from '@/data/menuData';
import { useSidebarContext } from '@/context/SidebarContext';

interface MenuItemComponentProps {
  item: MenuItem;
  depth?: number;
}

const MenuItemComponent: React.FC<MenuItemComponentProps> = ({ item, depth = 0 }) => {
  const location = useLocation();
  const hasChildren = item.children && item.children.length > 0;
  const isActive = item.url === location.pathname;
  const hasActiveChild = item.children?.some(
    child => child.url === location.pathname ||
    child.children?.some(subChild => subChild.url === location.pathname)
  );

  if (item.isTitle) {
    return (
      <li className="side-nav-title mt-2">
        {item.label}
      </li>
    );
  }

  const collapseId = `sidebar-${item.key}`;

  return (
    <li className={classNames('side-nav-item', { 'menuitem-active': isActive || hasActiveChild })}>
      {hasChildren ? (
        <>
          <a
            data-bs-toggle="collapse"
            href={`#${collapseId}`}
            aria-expanded={hasActiveChild}
            aria-controls={collapseId}
            className="side-nav-link"
          >
            {item.icon && (
              <span className="menu-icon">
                <i className={item.icon}></i>
              </span>
            )}
            <span className="menu-text">{item.label}</span>
            {item.badge && (
              <span className={`badge bg-${item.badge.variant} rounded-pill`}>
                {item.badge.text}
              </span>
            )}
            <span className="menu-arrow"></span>
          </a>
          <div className={classNames('collapse', { 'show': hasActiveChild })} id={collapseId}>
            <ul className="sub-menu">
              {item.children!.map((child) => (
                <MenuItemComponent key={child.key} item={child} depth={depth + 1} />
              ))}
            </ul>
          </div>
        </>
      ) : (
        <Link
          to={item.url || '#'}
          className={classNames('side-nav-link', { 'active': isActive })}
        >
          {item.icon && (
            <span className="menu-icon">
              <i className={item.icon}></i>
            </span>
          )}
          <span className="menu-text">{item.label}</span>
          {item.badge && (
            <span className={`badge bg-${item.badge.variant} rounded-pill`}>
              {item.badge.text}
            </span>
          )}
        </Link>
      )}
    </li>
  );
};

const Sidebar: React.FC = () => {
  const { closeSidebar, toggleSmHover, toggleSidebar } = useSidebarContext();

  return (
    <div className="sidenav-menu">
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

      {/* Sidebar Hover Menu Toggle Button */}
      <button className="button-sm-hover" onClick={toggleSmHover}>
        <i className="ri-circle-line align-middle"></i>
      </button>

      {/* Sidebar Menu Toggle Button */}
      <button className="sidenav-toggle-button" onClick={toggleSidebar}>
        <i className="ri-menu-5-line fs-20"></i>
      </button>

      {/* Full Sidebar Menu Close Button */}
      <button className="button-close-fullsidebar" onClick={closeSidebar}>
        <i className="ti ti-x align-middle"></i>
      </button>

      <SimpleBar style={{ height: 'calc(100% - 70px)' }}>
        {/* User */}
        <div className="sidenav-user">
          <div className="dropdown-center">
            <a
              className="topbar-link dropdown-toggle text-reset drop-arrow-none px-2 d-flex flex-column align-items-center"
              data-bs-toggle="dropdown"
              href="#"
              role="button"
              aria-haspopup="false"
              aria-expanded="false"
            >
              <img
                src="/images/users/avatar-1.jpg"
                width="46"
                className="rounded-circle"
                alt="user-image"
              />
              <span className="d-flex gap-1 sidenav-user-name my-2">
                <span className="d-flex flex-column text-center">
                  <span className="mb-0 fw-semibold lh-base fs-15">Nowak Helme</span>
                  <p className="my-0 fs-13 text-muted">Admin Head</p>
                </span>
                <i className="ri-arrow-down-s-line d-block sidenav-user-arrow align-middle"></i>
              </span>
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

        {/* Sidenav Menu */}
        <ul className="side-nav">
          {menuItems.map((item) => (
            <MenuItemComponent key={item.key} item={item} />
          ))}
        </ul>

        {/* Help Box */}
        <div className="help-box text-center">
          <h5 className="fw-semibold fs-16">Unlimited Access</h5>
          <p className="mb-3 text-muted">Upgrade to plan to get access to unlimited reports</p>
          <a href="#" className="btn btn-danger btn-sm">Upgrade</a>
        </div>

        <div className="clearfix"></div>
      </SimpleBar>
    </div>
  );
};

export default Sidebar;
