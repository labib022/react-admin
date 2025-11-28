import React, { useState } from 'react';

const UserProfile: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const user = {
    name: 'Nowak Helme',
    role: 'Admin Head',
    avatar: '/images/users/avatar-1.svg',
    coverImage: '/images/small/small-1.svg',
    email: 'nowak.helme@example.com',
    phone: '+1 234 567 890',
    location: 'New York, USA',
    company: 'Adminto Technologies',
    website: 'www.example.com',
    bio: 'Full-stack developer with 10+ years of experience. Passionate about creating intuitive user experiences and scalable applications.',
    followers: 2345,
    following: 567,
    projects: 48,
  };

  const activities = [
    { time: '2 hours ago', action: 'Completed task', description: 'Finished designing the new dashboard' },
    { time: '5 hours ago', action: 'Commented on', description: 'Project requirements document' },
    { time: '1 day ago', action: 'Created project', description: 'New Mobile App Development' },
    { time: '2 days ago', action: 'Uploaded file', description: 'project-specs.pdf' },
    { time: '3 days ago', action: 'Joined team', description: 'Marketing Department' },
  ];

  const skills = ['React', 'TypeScript', 'Node.js', 'Python', 'AWS', 'Docker', 'MongoDB', 'PostgreSQL'];

  return (
    <>
      <div className="row">
        <div className="col-12">
          {/* Cover & Profile Header */}
          <div className="card">
            <div
              className="card-img-top"
              style={{
                height: '200px',
                backgroundImage: `url(${user.coverImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            ></div>
            <div className="card-body position-relative" style={{ marginTop: '-60px' }}>
              <div className="d-flex flex-wrap align-items-end gap-3">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="rounded-circle avatar-xxl border border-4 border-white"
                  style={{ marginTop: '-30px' }}
                />
                <div className="flex-grow-1">
                  <h4 className="mb-1">{user.name}</h4>
                  <p className="text-muted mb-0">{user.role} at {user.company}</p>
                </div>
                <div className="d-flex gap-2">
                  <button className="btn btn-primary">
                    <i className="ri-user-follow-line me-1"></i> Follow
                  </button>
                  <button className="btn btn-soft-primary">
                    <i className="ri-mail-line me-1"></i> Message
                  </button>
                  <button className="btn btn-soft-secondary">
                    <i className="ri-more-2-fill"></i>
                  </button>
                </div>
              </div>

              {/* Stats */}
              <div className="row mt-4 text-center">
                <div className="col-md-4 col-6">
                  <h4 className="mb-0">{user.projects}</h4>
                  <p className="text-muted mb-0">Projects</p>
                </div>
                <div className="col-md-4 col-6">
                  <h4 className="mb-0">{user.followers.toLocaleString()}</h4>
                  <p className="text-muted mb-0">Followers</p>
                </div>
                <div className="col-md-4 col-6">
                  <h4 className="mb-0">{user.following}</h4>
                  <p className="text-muted mb-0">Following</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <ul className="nav nav-tabs nav-bordered mb-3">
            <li className="nav-item">
              <button
                className={`nav-link ${activeTab === 'overview' ? 'active' : ''}`}
                onClick={() => setActiveTab('overview')}
              >
                <i className="ri-user-line me-1"></i> Overview
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${activeTab === 'activity' ? 'active' : ''}`}
                onClick={() => setActiveTab('activity')}
              >
                <i className="ri-time-line me-1"></i> Activity
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${activeTab === 'settings' ? 'active' : ''}`}
                onClick={() => setActiveTab('settings')}
              >
                <i className="ri-settings-3-line me-1"></i> Settings
              </button>
            </li>
          </ul>

          {/* Tab Content */}
          {activeTab === 'overview' && (
            <div className="row">
              <div className="col-lg-4">
                <div className="card">
                  <div className="card-header">
                    <h5 className="card-title mb-0">About</h5>
                  </div>
                  <div className="card-body">
                    <p className="text-muted">{user.bio}</p>
                    <hr />
                    <ul className="list-unstyled mb-0">
                      <li className="mb-2">
                        <i className="ri-mail-line me-2 text-primary"></i>
                        <span>{user.email}</span>
                      </li>
                      <li className="mb-2">
                        <i className="ri-phone-line me-2 text-primary"></i>
                        <span>{user.phone}</span>
                      </li>
                      <li className="mb-2">
                        <i className="ri-map-pin-line me-2 text-primary"></i>
                        <span>{user.location}</span>
                      </li>
                      <li className="mb-2">
                        <i className="ri-building-line me-2 text-primary"></i>
                        <span>{user.company}</span>
                      </li>
                      <li>
                        <i className="ri-global-line me-2 text-primary"></i>
                        <span>{user.website}</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="card">
                  <div className="card-header">
                    <h5 className="card-title mb-0">Skills</h5>
                  </div>
                  <div className="card-body">
                    <div className="d-flex flex-wrap gap-1">
                      {skills.map((skill, index) => (
                        <span key={index} className="badge bg-primary-subtle text-primary">{skill}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-8">
                <div className="card">
                  <div className="card-header">
                    <h5 className="card-title mb-0">Recent Activity</h5>
                  </div>
                  <div className="card-body">
                    <div className="timeline">
                      {activities.map((activity, index) => (
                        <div key={index} className="timeline-item">
                          <div className="d-flex mb-3">
                            <div className="flex-shrink-0 me-3">
                              <div className="avatar-sm">
                                <span className="avatar-title bg-primary-subtle text-primary rounded-circle">
                                  <i className="ri-checkbox-circle-line"></i>
                                </span>
                              </div>
                            </div>
                            <div className="flex-grow-1">
                              <h6 className="mb-1">{activity.action}</h6>
                              <p className="text-muted mb-0">{activity.description}</p>
                              <small className="text-muted">{activity.time}</small>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'activity' && (
            <div className="card">
              <div className="card-header">
                <h5 className="card-title mb-0">All Activity</h5>
              </div>
              <div className="card-body">
                <div className="timeline">
                  {[...activities, ...activities].map((activity, index) => (
                    <div key={index} className="timeline-item">
                      <div className="d-flex mb-3">
                        <div className="flex-shrink-0 me-3">
                          <div className="avatar-sm">
                            <span className="avatar-title bg-primary-subtle text-primary rounded-circle">
                              <i className="ri-checkbox-circle-line"></i>
                            </span>
                          </div>
                        </div>
                        <div className="flex-grow-1">
                          <h6 className="mb-1">{activity.action}</h6>
                          <p className="text-muted mb-0">{activity.description}</p>
                          <small className="text-muted">{activity.time}</small>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="card">
              <div className="card-header">
                <h5 className="card-title mb-0">Account Settings</h5>
              </div>
              <div className="card-body">
                <form>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">First Name</label>
                      <input type="text" className="form-control" defaultValue="Nowak" />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Last Name</label>
                      <input type="text" className="form-control" defaultValue="Helme" />
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input type="email" className="form-control" defaultValue={user.email} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Phone</label>
                    <input type="tel" className="form-control" defaultValue={user.phone} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Location</label>
                    <input type="text" className="form-control" defaultValue={user.location} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Bio</label>
                    <textarea className="form-control" rows={4} defaultValue={user.bio}></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary">Save Changes</button>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default UserProfile;
