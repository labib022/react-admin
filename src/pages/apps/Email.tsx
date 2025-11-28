import React, { useState } from 'react';
import SimpleBar from 'simplebar-react';

interface Email {
  id: string;
  from: string;
  avatar: string;
  subject: string;
  preview: string;
  time: string;
  isStarred: boolean;
  isRead: boolean;
  hasAttachment: boolean;
}

const Email: React.FC = () => {
  const [emails] = useState<Email[]>([
    { id: '1', from: 'Peter Rhombus', avatar: '/images/users/avatar-2.svg', subject: 'Meeting Schedule', preview: 'Hi, Please find attached the meeting schedule for next week...', time: '5:45 pm', isStarred: true, isRead: false, hasAttachment: true },
    { id: '2', from: 'Google Developers', avatar: '/images/users/avatar-3.svg', subject: 'Your Google Cloud Platform free trial', preview: 'Thanks for signing up for a Google Cloud Platform free trial...', time: '2:30 pm', isStarred: false, isRead: true, hasAttachment: false },
    { id: '3', from: 'Thomas Conley', avatar: '/images/users/avatar-4.svg', subject: 'New project Discussion', preview: 'I would like to discuss about new project with you...', time: '12:45 pm', isStarred: false, isRead: true, hasAttachment: true },
    { id: '4', from: 'Maria Rossi', avatar: '/images/users/avatar-5.svg', subject: 'Report Updated', preview: 'The monthly report has been updated with new data...', time: '11:30 am', isStarred: true, isRead: false, hasAttachment: false },
    { id: '5', from: 'John Thompson', avatar: '/images/users/avatar-6.svg', subject: 'Invoice #24798', preview: 'Please find the invoice attached for the recent project...', time: '10:00 am', isStarred: false, isRead: true, hasAttachment: true },
  ]);

  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null);
  const [showCompose, setShowCompose] = useState(false);

  const folders = [
    { name: 'Inbox', icon: 'ri-inbox-line', count: 15 },
    { name: 'Starred', icon: 'ri-star-line', count: 3 },
    { name: 'Draft', icon: 'ri-draft-line', count: 2 },
    { name: 'Sent', icon: 'ri-send-plane-line', count: 0 },
    { name: 'Spam', icon: 'ri-spam-2-line', count: 1 },
    { name: 'Trash', icon: 'ri-delete-bin-line', count: 0 },
  ];

  const labels = [
    { name: 'Web App', color: 'info' },
    { name: 'Theme Dev', color: 'warning' },
    { name: 'Personal', color: 'success' },
    { name: 'Work', color: 'primary' },
    { name: 'Friends', color: 'danger' },
  ];

  return (
    <div className="row">
      <div className="col-12">
        <div className="card">
          <div className="card-body p-0">
            <div className="row g-0">
              {/* Sidebar */}
              <div className="col-lg-2 col-md-3">
                <div className="p-3 border-end h-100">
                  <button
                    className="btn btn-danger w-100 mb-3"
                    onClick={() => setShowCompose(true)}
                  >
                    <i className="ri-pencil-line me-1"></i> Compose
                  </button>

                  <SimpleBar style={{ height: 'calc(100vh - 350px)' }}>
                    <ul className="list-unstyled mb-0">
                      {folders.map((folder, index) => (
                        <li key={index} className="mb-2">
                          <a href="#" className="d-flex align-items-center text-body">
                            <i className={`${folder.icon} me-2 fs-16`}></i>
                            <span>{folder.name}</span>
                            {folder.count > 0 && (
                              <span className="badge bg-soft-primary text-primary ms-auto">{folder.count}</span>
                            )}
                          </a>
                        </li>
                      ))}
                    </ul>

                    <h6 className="text-uppercase mt-4 mb-3 fs-12 text-muted">Labels</h6>
                    <ul className="list-unstyled mb-0">
                      {labels.map((label, index) => (
                        <li key={index} className="mb-2">
                          <a href="#" className="d-flex align-items-center text-body">
                            <i className={`ri-checkbox-blank-circle-fill text-${label.color} me-2`}></i>
                            <span>{label.name}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </SimpleBar>
                </div>
              </div>

              {/* Email List */}
              <div className="col-lg-4 col-md-4">
                <div className="border-end h-100">
                  <div className="p-3 border-bottom">
                    <div className="input-group">
                      <input type="text" className="form-control" placeholder="Search emails..." />
                      <button className="btn btn-soft-primary" type="button">
                        <i className="ri-search-line"></i>
                      </button>
                    </div>
                  </div>

                  <SimpleBar style={{ height: 'calc(100vh - 350px)' }}>
                    {emails.map((email) => (
                      <div
                        key={email.id}
                        className={`p-3 border-bottom cursor-pointer ${!email.isRead ? 'bg-light' : ''} ${selectedEmail?.id === email.id ? 'bg-soft-primary' : ''}`}
                        onClick={() => setSelectedEmail(email)}
                        style={{ cursor: 'pointer' }}
                      >
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <img src={email.avatar} className="rounded-circle avatar-sm" alt="" />
                          <div className="flex-grow-1">
                            <h6 className={`mb-0 ${!email.isRead ? 'fw-bold' : ''}`}>{email.from}</h6>
                          </div>
                          <span className="text-muted fs-12">{email.time}</span>
                        </div>
                        <h6 className={`mb-1 ${!email.isRead ? 'fw-bold' : ''}`}>{email.subject}</h6>
                        <p className="text-muted mb-0 text-truncate">{email.preview}</p>
                        <div className="mt-2 d-flex gap-2">
                          {email.isStarred && <i className="ri-star-fill text-warning"></i>}
                          {email.hasAttachment && <i className="ri-attachment-2 text-muted"></i>}
                        </div>
                      </div>
                    ))}
                  </SimpleBar>
                </div>
              </div>

              {/* Email Content */}
              <div className="col-lg-6 col-md-5">
                {selectedEmail ? (
                  <div className="p-3">
                    <div className="d-flex align-items-center gap-3 mb-4">
                      <img src={selectedEmail.avatar} className="rounded-circle avatar-md" alt="" />
                      <div className="flex-grow-1">
                        <h5 className="mb-1">{selectedEmail.from}</h5>
                        <p className="text-muted mb-0">From: {selectedEmail.from.toLowerCase().replace(' ', '.')}@email.com</p>
                      </div>
                      <div className="d-flex gap-1">
                        <button className="btn btn-sm btn-soft-primary"><i className="ri-reply-line"></i></button>
                        <button className="btn btn-sm btn-soft-primary"><i className="ri-star-line"></i></button>
                        <button className="btn btn-sm btn-soft-danger"><i className="ri-delete-bin-line"></i></button>
                      </div>
                    </div>

                    <h4 className="mb-3">{selectedEmail.subject}</h4>

                    <div className="email-content">
                      <p>Hi,</p>
                      <p>{selectedEmail.preview}</p>
                      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                      <p>Best regards,<br />{selectedEmail.from}</p>
                    </div>

                    {selectedEmail.hasAttachment && (
                      <div className="mt-4">
                        <h6><i className="ri-attachment-2 me-1"></i> Attachments (2)</h6>
                        <div className="d-flex gap-2 mt-2">
                          <div className="border rounded p-2 d-flex align-items-center gap-2">
                            <i className="ri-file-pdf-line text-danger fs-24"></i>
                            <div>
                              <h6 className="mb-0 fs-13">Document.pdf</h6>
                              <span className="text-muted fs-12">2.3 MB</span>
                            </div>
                          </div>
                          <div className="border rounded p-2 d-flex align-items-center gap-2">
                            <i className="ri-image-line text-primary fs-24"></i>
                            <div>
                              <h6 className="mb-0 fs-13">Screenshot.png</h6>
                              <span className="text-muted fs-12">1.1 MB</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="mt-4 pt-3 border-top">
                      <h6>Reply</h6>
                      <textarea className="form-control mb-2" rows={4} placeholder="Write your reply..."></textarea>
                      <button className="btn btn-primary"><i className="ri-send-plane-line me-1"></i> Send</button>
                    </div>
                  </div>
                ) : (
                  <div className="d-flex align-items-center justify-content-center h-100 text-muted">
                    <div className="text-center">
                      <i className="ri-mail-open-line fs-48 mb-3"></i>
                      <h5>Select an email to read</h5>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Compose Modal */}
      {showCompose && (
        <div className="modal fade show" style={{ display: 'block' }} tabIndex={-1}>
          <div className="modal-backdrop fade show" onClick={() => setShowCompose(false)}></div>
          <div className="modal-dialog modal-lg" style={{ position: 'relative', zIndex: 1051 }}>
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Compose Email</h5>
                <button type="button" className="btn-close" onClick={() => setShowCompose(false)}></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <input type="email" className="form-control" placeholder="To" />
                </div>
                <div className="mb-3">
                  <input type="text" className="form-control" placeholder="Subject" />
                </div>
                <div className="mb-3">
                  <textarea className="form-control" rows={10} placeholder="Write your message..."></textarea>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-light" onClick={() => setShowCompose(false)}>Cancel</button>
                <button type="button" className="btn btn-primary"><i className="ri-send-plane-line me-1"></i> Send</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Email;
