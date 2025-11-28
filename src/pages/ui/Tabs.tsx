import React, { useState } from 'react';

const Tabs: React.FC = () => {
  const [activeTab1, setActiveTab1] = useState('home');
  const [activeTab2, setActiveTab2] = useState('profile');
  const [activeTab3, setActiveTab3] = useState('tab1');
  const [activeTab4, setActiveTab4] = useState('settings');
  const [verticalTab, setVerticalTab] = useState('v-home');

  return (
    <>
      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Default Tabs</h4>
              <p className="text-muted mb-0">
                Basic tab navigation using nav classes.
              </p>
            </div>
            <div className="card-body">
              <ul className="nav nav-tabs" role="tablist">
                <li className="nav-item" role="presentation">
                  <button
                    className={`nav-link ${activeTab1 === 'home' ? 'active' : ''}`}
                    onClick={() => setActiveTab1('home')}
                  >
                    Home
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className={`nav-link ${activeTab1 === 'profile' ? 'active' : ''}`}
                    onClick={() => setActiveTab1('profile')}
                  >
                    Profile
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className={`nav-link ${activeTab1 === 'messages' ? 'active' : ''}`}
                    onClick={() => setActiveTab1('messages')}
                  >
                    Messages
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button className="nav-link disabled">Disabled</button>
                </li>
              </ul>
              <div className="tab-content mt-3">
                {activeTab1 === 'home' && (
                  <div className="tab-pane fade show active">
                    <p>This is the home tab content. You can add any content here including text, images, and other components.</p>
                  </div>
                )}
                {activeTab1 === 'profile' && (
                  <div className="tab-pane fade show active">
                    <p>This is the profile tab content. Each tab can have unique content that's displayed when selected.</p>
                  </div>
                )}
                {activeTab1 === 'messages' && (
                  <div className="tab-pane fade show active">
                    <p>This is the messages tab content. Tabs are great for organizing related content into sections.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Pills Tabs</h4>
              <p className="text-muted mb-0">
                Use <code>.nav-pills</code> instead of <code>.nav-tabs</code> for pill style.
              </p>
            </div>
            <div className="card-body">
              <ul className="nav nav-pills" role="tablist">
                <li className="nav-item" role="presentation">
                  <button
                    className={`nav-link ${activeTab2 === 'active' ? 'active' : ''}`}
                    onClick={() => setActiveTab2('active')}
                  >
                    Active
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className={`nav-link ${activeTab2 === 'profile' ? 'active' : ''}`}
                    onClick={() => setActiveTab2('profile')}
                  >
                    Profile
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className={`nav-link ${activeTab2 === 'contact' ? 'active' : ''}`}
                    onClick={() => setActiveTab2('contact')}
                  >
                    Contact
                  </button>
                </li>
              </ul>
              <div className="tab-content mt-3">
                {activeTab2 === 'active' && (
                  <div className="tab-pane fade show active">
                    <p>This is the active pill content. Pills provide a different visual style for navigation.</p>
                  </div>
                )}
                {activeTab2 === 'profile' && (
                  <div className="tab-pane fade show active">
                    <p>Profile content goes here. The pill style gives a more button-like appearance.</p>
                  </div>
                )}
                {activeTab2 === 'contact' && (
                  <div className="tab-pane fade show active">
                    <p>Contact information and forms can be placed in this tab.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Tabs with Icons</h4>
              <p className="text-muted mb-0">
                Add icons to tab items for better visual hierarchy.
              </p>
            </div>
            <div className="card-body">
              <ul className="nav nav-tabs" role="tablist">
                <li className="nav-item">
                  <button
                    className={`nav-link ${activeTab3 === 'tab1' ? 'active' : ''}`}
                    onClick={() => setActiveTab3('tab1')}
                  >
                    <i className="ri-home-line me-1"></i> Home
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className={`nav-link ${activeTab3 === 'tab2' ? 'active' : ''}`}
                    onClick={() => setActiveTab3('tab2')}
                  >
                    <i className="ri-user-line me-1"></i> Profile
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className={`nav-link ${activeTab3 === 'tab3' ? 'active' : ''}`}
                    onClick={() => setActiveTab3('tab3')}
                  >
                    <i className="ri-settings-3-line me-1"></i> Settings
                  </button>
                </li>
              </ul>
              <div className="tab-content mt-3">
                {activeTab3 === 'tab1' && (
                  <div className="tab-pane fade show active">
                    <h5><i className="ri-home-line me-2"></i>Welcome Home</h5>
                    <p>Home tab content with an icon in the header.</p>
                  </div>
                )}
                {activeTab3 === 'tab2' && (
                  <div className="tab-pane fade show active">
                    <h5><i className="ri-user-line me-2"></i>User Profile</h5>
                    <p>Profile tab content with user information.</p>
                  </div>
                )}
                {activeTab3 === 'tab3' && (
                  <div className="tab-pane fade show active">
                    <h5><i className="ri-settings-3-line me-2"></i>Settings</h5>
                    <p>Settings tab content for configuration options.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Justified Tabs</h4>
              <p className="text-muted mb-0">
                Use <code>.nav-fill</code> or <code>.nav-justified</code> for equal-width tabs.
              </p>
            </div>
            <div className="card-body">
              <ul className="nav nav-tabs nav-justified" role="tablist">
                <li className="nav-item">
                  <button
                    className={`nav-link ${activeTab4 === 'settings' ? 'active' : ''}`}
                    onClick={() => setActiveTab4('settings')}
                  >
                    Settings
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className={`nav-link ${activeTab4 === 'privacy' ? 'active' : ''}`}
                    onClick={() => setActiveTab4('privacy')}
                  >
                    Privacy
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className={`nav-link ${activeTab4 === 'account' ? 'active' : ''}`}
                    onClick={() => setActiveTab4('account')}
                  >
                    Account
                  </button>
                </li>
              </ul>
              <div className="tab-content mt-3">
                {activeTab4 === 'settings' && (
                  <div className="tab-pane fade show active">
                    <p>General settings configuration options.</p>
                  </div>
                )}
                {activeTab4 === 'privacy' && (
                  <div className="tab-pane fade show active">
                    <p>Privacy and security settings.</p>
                  </div>
                )}
                {activeTab4 === 'account' && (
                  <div className="tab-pane fade show active">
                    <p>Account management options.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Vertical Tabs</h4>
              <p className="text-muted mb-0">
                Stack your tabs vertically with flexbox utilities.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex align-items-start">
                <div className="nav flex-column nav-pills me-3" role="tablist">
                  <button
                    className={`nav-link ${verticalTab === 'v-home' ? 'active' : ''}`}
                    onClick={() => setVerticalTab('v-home')}
                  >
                    Home
                  </button>
                  <button
                    className={`nav-link ${verticalTab === 'v-profile' ? 'active' : ''}`}
                    onClick={() => setVerticalTab('v-profile')}
                  >
                    Profile
                  </button>
                  <button
                    className={`nav-link ${verticalTab === 'v-messages' ? 'active' : ''}`}
                    onClick={() => setVerticalTab('v-messages')}
                  >
                    Messages
                  </button>
                  <button
                    className={`nav-link ${verticalTab === 'v-settings' ? 'active' : ''}`}
                    onClick={() => setVerticalTab('v-settings')}
                  >
                    Settings
                  </button>
                </div>
                <div className="tab-content flex-grow-1">
                  {verticalTab === 'v-home' && (
                    <div className="tab-pane fade show active">
                      <h5>Home Content</h5>
                      <p>This is the home content in vertical tab layout. Vertical tabs are great for sidebars and settings pages.</p>
                    </div>
                  )}
                  {verticalTab === 'v-profile' && (
                    <div className="tab-pane fade show active">
                      <h5>Profile Content</h5>
                      <p>User profile information and settings can be displayed here.</p>
                    </div>
                  )}
                  {verticalTab === 'v-messages' && (
                    <div className="tab-pane fade show active">
                      <h5>Messages Content</h5>
                      <p>Message inbox and conversation threads would appear in this section.</p>
                    </div>
                  )}
                  {verticalTab === 'v-settings' && (
                    <div className="tab-pane fade show active">
                      <h5>Settings Content</h5>
                      <p>Application settings and preferences configuration.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Tabs with Badges</h4>
              <p className="text-muted mb-0">
                Combine tabs with badges to show counts or status.
              </p>
            </div>
            <div className="card-body">
              <ul className="nav nav-pills" role="tablist">
                <li className="nav-item">
                  <button className="nav-link active">
                    Inbox <span className="badge bg-light text-dark ms-1">5</span>
                  </button>
                </li>
                <li className="nav-item">
                  <button className="nav-link">
                    Sent <span className="badge bg-primary ms-1">2</span>
                  </button>
                </li>
                <li className="nav-item">
                  <button className="nav-link">
                    Drafts <span className="badge bg-warning ms-1">3</span>
                  </button>
                </li>
                <li className="nav-item">
                  <button className="nav-link">
                    Spam <span className="badge bg-danger ms-1">99+</span>
                  </button>
                </li>
              </ul>
              <div className="tab-content mt-3">
                <div className="tab-pane fade show active">
                  <p>This example shows how to combine nav pills with badges to display counts like unread messages or notifications.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Card Header Tabs</h4>
              <p className="text-muted mb-0">
                Integrate tabs with card headers for a clean layout.
              </p>
            </div>
            <div className="card-body p-0">
              <div className="card mb-0">
                <div className="card-header bg-light">
                  <ul className="nav nav-tabs card-header-tabs">
                    <li className="nav-item">
                      <a className="nav-link active" href="#">Active</a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link" href="#">Link</a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link disabled" href="#">Disabled</a>
                    </li>
                  </ul>
                </div>
                <div className="card-body">
                  <h5 className="card-title">Special title treatment</h5>
                  <p className="card-text">With supporting text below as a natural lead-in to additional content.</p>
                  <a href="#" className="btn btn-primary">Go somewhere</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Tabs;
