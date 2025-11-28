import React, { useState } from 'react';

interface Contact {
  id: string;
  name: string;
  avatar: string;
  email: string;
  phone: string;
  company: string;
  role: string;
  location: string;
}

const UserContacts: React.FC = () => {
  const [contacts] = useState<Contact[]>([
    { id: '1', name: 'John Smith', avatar: '/images/users/avatar-1.svg', email: 'john@example.com', phone: '+1 234 567 890', company: 'Tech Corp', role: 'CEO', location: 'New York, USA' },
    { id: '2', name: 'Emma Wilson', avatar: '/images/users/avatar-2.svg', email: 'emma@example.com', phone: '+1 234 567 891', company: 'Design Studio', role: 'Designer', location: 'Los Angeles, USA' },
    { id: '3', name: 'Michael Brown', avatar: '/images/users/avatar-3.svg', email: 'michael@example.com', phone: '+1 234 567 892', company: 'Dev Agency', role: 'Developer', location: 'Chicago, USA' },
    { id: '4', name: 'Sarah Davis', avatar: '/images/users/avatar-4.svg', email: 'sarah@example.com', phone: '+1 234 567 893', company: 'Marketing Inc', role: 'Marketing Lead', location: 'Houston, USA' },
    { id: '5', name: 'James Johnson', avatar: '/images/users/avatar-5.svg', email: 'james@example.com', phone: '+1 234 567 894', company: 'Sales Pro', role: 'Sales Manager', location: 'Phoenix, USA' },
    { id: '6', name: 'Lisa Anderson', avatar: '/images/users/avatar-6.svg', email: 'lisa@example.com', phone: '+1 234 567 895', company: 'Finance Corp', role: 'CFO', location: 'Philadelphia, USA' },
    { id: '7', name: 'David Martinez', avatar: '/images/users/avatar-7.svg', email: 'david@example.com', phone: '+1 234 567 896', company: 'IT Solutions', role: 'CTO', location: 'San Antonio, USA' },
    { id: '8', name: 'Jennifer Taylor', avatar: '/images/users/avatar-8.svg', email: 'jennifer@example.com', phone: '+1 234 567 897', company: 'HR Experts', role: 'HR Manager', location: 'San Diego, USA' },
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    contact.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    contact.company.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <div className="row mb-3">
        <div className="col-12">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
            <h4 className="mb-0">Contacts</h4>
            <div className="d-flex gap-2">
              <div className="input-group" style={{ width: '250px' }}>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search contacts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button className="btn btn-soft-primary" type="button">
                  <i className="ri-search-line"></i>
                </button>
              </div>
              <div className="btn-group">
                <button
                  className={`btn btn-sm ${viewMode === 'grid' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => setViewMode('grid')}
                >
                  <i className="ri-layout-grid-line"></i>
                </button>
                <button
                  className={`btn btn-sm ${viewMode === 'list' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => setViewMode('list')}
                >
                  <i className="ri-list-check"></i>
                </button>
              </div>
              <button className="btn btn-primary">
                <i className="ri-add-line me-1"></i> Add Contact
              </button>
            </div>
          </div>
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className="row">
          {filteredContacts.map((contact) => (
            <div key={contact.id} className="col-xl-3 col-lg-4 col-md-6">
              <div className="card">
                <div className="card-body text-center">
                  <div className="dropdown float-end">
                    <a href="#" className="dropdown-toggle drop-arrow-none text-muted" data-bs-toggle="dropdown">
                      <i className="ri-more-2-fill fs-18"></i>
                    </a>
                    <div className="dropdown-menu dropdown-menu-end">
                      <a href="#" className="dropdown-item"><i className="ri-edit-line me-1"></i> Edit</a>
                      <a href="#" className="dropdown-item"><i className="ri-mail-line me-1"></i> Email</a>
                      <a href="#" className="dropdown-item text-danger"><i className="ri-delete-bin-line me-1"></i> Delete</a>
                    </div>
                  </div>
                  <img src={contact.avatar} alt={contact.name} className="rounded-circle avatar-xl mb-3" />
                  <h5 className="mb-1">{contact.name}</h5>
                  <p className="text-muted mb-2">{contact.role} at {contact.company}</p>
                  <p className="text-muted mb-0 fs-13">
                    <i className="ri-map-pin-line me-1"></i>{contact.location}
                  </p>
                  <div className="mt-3">
                    <a href={`mailto:${contact.email}`} className="btn btn-sm btn-soft-primary me-1">
                      <i className="ri-mail-line"></i>
                    </a>
                    <a href={`tel:${contact.phone}`} className="btn btn-sm btn-soft-success me-1">
                      <i className="ri-phone-line"></i>
                    </a>
                    <a href="#" className="btn btn-sm btn-soft-info">
                      <i className="ri-message-2-line"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card">
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover table-centered mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Company</th>
                    <th>Location</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredContacts.map((contact) => (
                    <tr key={contact.id}>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <img src={contact.avatar} alt={contact.name} className="rounded-circle avatar-sm" />
                          <div>
                            <h6 className="mb-0">{contact.name}</h6>
                            <small className="text-muted">{contact.role}</small>
                          </div>
                        </div>
                      </td>
                      <td>{contact.email}</td>
                      <td>{contact.phone}</td>
                      <td>{contact.company}</td>
                      <td>{contact.location}</td>
                      <td>
                        <div className="d-flex gap-1">
                          <a href={`mailto:${contact.email}`} className="btn btn-sm btn-soft-primary">
                            <i className="ri-mail-line"></i>
                          </a>
                          <a href={`tel:${contact.phone}`} className="btn btn-sm btn-soft-success">
                            <i className="ri-phone-line"></i>
                          </a>
                          <button className="btn btn-sm btn-soft-info">
                            <i className="ri-edit-line"></i>
                          </button>
                          <button className="btn btn-sm btn-soft-danger">
                            <i className="ri-delete-bin-line"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default UserContacts;
