import React, { useState } from 'react';

interface FileItem {
  id: string;
  name: string;
  type: 'folder' | 'file';
  icon: string;
  iconColor: string;
  size?: string;
  modified: string;
}

const FileManager: React.FC = () => {
  const [files] = useState<FileItem[]>([
    { id: '1', name: 'Documents', type: 'folder', icon: 'ri-folder-fill', iconColor: 'warning', modified: '2 days ago' },
    { id: '2', name: 'Images', type: 'folder', icon: 'ri-folder-fill', iconColor: 'info', modified: '5 days ago' },
    { id: '3', name: 'Music', type: 'folder', icon: 'ri-folder-fill', iconColor: 'success', modified: '1 week ago' },
    { id: '4', name: 'Downloads', type: 'folder', icon: 'ri-folder-fill', iconColor: 'primary', modified: '2 weeks ago' },
    { id: '5', name: 'project-report.pdf', type: 'file', icon: 'ri-file-pdf-fill', iconColor: 'danger', size: '2.5 MB', modified: '1 day ago' },
    { id: '6', name: 'presentation.pptx', type: 'file', icon: 'ri-file-ppt-fill', iconColor: 'warning', size: '5.2 MB', modified: '3 days ago' },
    { id: '7', name: 'data-analysis.xlsx', type: 'file', icon: 'ri-file-excel-fill', iconColor: 'success', size: '1.8 MB', modified: '4 days ago' },
    { id: '8', name: 'readme.txt', type: 'file', icon: 'ri-file-text-fill', iconColor: 'secondary', size: '12 KB', modified: '1 week ago' },
    { id: '9', name: 'banner.png', type: 'file', icon: 'ri-image-fill', iconColor: 'info', size: '450 KB', modified: '2 weeks ago' },
    { id: '10', name: 'backup.zip', type: 'file', icon: 'ri-folder-zip-fill', iconColor: 'primary', size: '25.6 MB', modified: '1 month ago' },
  ]);

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedFile, setSelectedFile] = useState<FileItem | null>(null);

  const storageUsed = 65;

  return (
    <div className="row">
      {/* Sidebar */}
      <div className="col-xl-3 col-lg-4">
        <div className="card">
          <div className="card-body">
            <div className="d-grid mb-3">
              <button className="btn btn-primary">
                <i className="ri-upload-cloud-line me-1"></i> Upload Files
              </button>
            </div>

            <ul className="list-unstyled mb-0">
              <li className="p-2 rounded bg-light mb-1">
                <a href="#" className="d-flex align-items-center text-body">
                  <i className="ri-folder-line me-2 fs-18 text-primary"></i>
                  <span>My Files</span>
                  <span className="badge bg-soft-primary text-primary ms-auto">2.5 GB</span>
                </a>
              </li>
              <li className="p-2 rounded mb-1">
                <a href="#" className="d-flex align-items-center text-body">
                  <i className="ri-google-drive-line me-2 fs-18 text-success"></i>
                  <span>Google Drive</span>
                </a>
              </li>
              <li className="p-2 rounded mb-1">
                <a href="#" className="d-flex align-items-center text-body">
                  <i className="ri-dropbox-line me-2 fs-18 text-info"></i>
                  <span>Dropbox</span>
                </a>
              </li>
              <li className="p-2 rounded mb-1">
                <a href="#" className="d-flex align-items-center text-body">
                  <i className="ri-share-line me-2 fs-18 text-warning"></i>
                  <span>Shared</span>
                </a>
              </li>
              <li className="p-2 rounded mb-1">
                <a href="#" className="d-flex align-items-center text-body">
                  <i className="ri-star-line me-2 fs-18 text-danger"></i>
                  <span>Starred</span>
                </a>
              </li>
              <li className="p-2 rounded mb-1">
                <a href="#" className="d-flex align-items-center text-body">
                  <i className="ri-delete-bin-line me-2 fs-18"></i>
                  <span>Trash</span>
                </a>
              </li>
            </ul>

            <div className="mt-4">
              <h6 className="text-uppercase mb-3">Storage</h6>
              <div className="d-flex align-items-center mb-2">
                <div className="flex-grow-1">
                  <span className="text-muted">{storageUsed}% Used</span>
                </div>
                <span className="text-muted">{storageUsed} GB / 100 GB</span>
              </div>
              <div className="progress progress-sm">
                <div className="progress-bar bg-primary" style={{ width: `${storageUsed}%` }}></div>
              </div>
            </div>

            <div className="mt-4 text-center">
              <button className="btn btn-outline-primary btn-sm">
                <i className="ri-add-line me-1"></i> Upgrade Storage
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Files Content */}
      <div className="col-xl-9 col-lg-8">
        <div className="card">
          <div className="card-header d-flex align-items-center justify-content-between">
            <div>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb mb-0">
                  <li className="breadcrumb-item"><a href="#">Home</a></li>
                  <li className="breadcrumb-item active">My Files</li>
                </ol>
              </nav>
            </div>
            <div className="d-flex gap-2">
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
              <button className="btn btn-sm btn-light">
                <i className="ri-folder-add-line me-1"></i> New Folder
              </button>
            </div>
          </div>
          <div className="card-body">
            {viewMode === 'grid' ? (
              <div className="row">
                {files.map((file) => (
                  <div key={file.id} className="col-xl-3 col-lg-4 col-md-4 col-sm-6 mb-3">
                    <div
                      className={`card border ${selectedFile?.id === file.id ? 'border-primary' : ''}`}
                      onClick={() => setSelectedFile(file)}
                      style={{ cursor: 'pointer' }}
                    >
                      <div className="card-body text-center p-3">
                        <i className={`${file.icon} text-${file.iconColor} fs-48`}></i>
                        <h6 className="mt-2 mb-0 text-truncate">{file.name}</h6>
                        {file.size && <small className="text-muted">{file.size}</small>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover table-centered mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Name</th>
                      <th>Type</th>
                      <th>Size</th>
                      <th>Modified</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {files.map((file) => (
                      <tr
                        key={file.id}
                        className={selectedFile?.id === file.id ? 'table-primary' : ''}
                        onClick={() => setSelectedFile(file)}
                        style={{ cursor: 'pointer' }}
                      >
                        <td>
                          <i className={`${file.icon} text-${file.iconColor} me-2`}></i>
                          {file.name}
                        </td>
                        <td className="text-capitalize">{file.type}</td>
                        <td>{file.size || '-'}</td>
                        <td>{file.modified}</td>
                        <td>
                          <div className="dropdown">
                            <button className="btn btn-sm btn-light dropdown-toggle" data-bs-toggle="dropdown">
                              <i className="ri-more-2-fill"></i>
                            </button>
                            <div className="dropdown-menu dropdown-menu-end">
                              <a href="#" className="dropdown-item"><i className="ri-download-line me-1"></i> Download</a>
                              <a href="#" className="dropdown-item"><i className="ri-share-line me-1"></i> Share</a>
                              <a href="#" className="dropdown-item"><i className="ri-edit-line me-1"></i> Rename</a>
                              <div className="dropdown-divider"></div>
                              <a href="#" className="dropdown-item text-danger"><i className="ri-delete-bin-line me-1"></i> Delete</a>
                            </div>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FileManager;
