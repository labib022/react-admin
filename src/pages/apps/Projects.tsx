import React from 'react';

interface Project {
  id: string;
  name: string;
  description: string;
  progress: number;
  status: 'Active' | 'Completed' | 'On Hold';
  team: { avatar: string }[];
  deadline: string;
  tasks: { completed: number; total: number };
}

const Projects: React.FC = () => {
  const projects: Project[] = [
    {
      id: '1',
      name: 'Adminto Admin',
      description: 'Build modern admin dashboard with React and TypeScript',
      progress: 75,
      status: 'Active',
      team: [
        { avatar: '/images/users/avatar-1.svg' },
        { avatar: '/images/users/avatar-2.svg' },
        { avatar: '/images/users/avatar-3.svg' },
      ],
      deadline: '15 Dec 2024',
      tasks: { completed: 18, total: 24 },
    },
    {
      id: '2',
      name: 'E-Commerce App',
      description: 'Full-featured online shopping platform with payment integration',
      progress: 100,
      status: 'Completed',
      team: [
        { avatar: '/images/users/avatar-4.svg' },
        { avatar: '/images/users/avatar-5.svg' },
      ],
      deadline: '01 Nov 2024',
      tasks: { completed: 32, total: 32 },
    },
    {
      id: '3',
      name: 'Landing Page',
      description: 'Creative landing page for product launch',
      progress: 45,
      status: 'Active',
      team: [
        { avatar: '/images/users/avatar-6.svg' },
        { avatar: '/images/users/avatar-7.svg' },
        { avatar: '/images/users/avatar-8.svg' },
        { avatar: '/images/users/avatar-9.svg' },
      ],
      deadline: '20 Dec 2024',
      tasks: { completed: 9, total: 20 },
    },
    {
      id: '4',
      name: 'Mobile Application',
      description: 'Cross-platform mobile app using React Native',
      progress: 30,
      status: 'On Hold',
      team: [
        { avatar: '/images/users/avatar-10.svg' },
        { avatar: '/images/users/avatar-1.svg' },
      ],
      deadline: '10 Jan 2025',
      tasks: { completed: 6, total: 20 },
    },
    {
      id: '5',
      name: 'CRM System',
      description: 'Customer relationship management system',
      progress: 60,
      status: 'Active',
      team: [
        { avatar: '/images/users/avatar-2.svg' },
        { avatar: '/images/users/avatar-3.svg' },
        { avatar: '/images/users/avatar-4.svg' },
      ],
      deadline: '28 Dec 2024',
      tasks: { completed: 15, total: 25 },
    },
    {
      id: '6',
      name: 'Blog Platform',
      description: 'Content management system for bloggers',
      progress: 90,
      status: 'Active',
      team: [
        { avatar: '/images/users/avatar-5.svg' },
        { avatar: '/images/users/avatar-6.svg' },
      ],
      deadline: '05 Dec 2024',
      tasks: { completed: 27, total: 30 },
    },
  ];

  const statusColors = {
    Active: 'success',
    Completed: 'primary',
    'On Hold': 'warning',
  };

  return (
    <>
      <div className="row mb-3">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center">
            <h4 className="mb-0">Projects</h4>
            <button className="btn btn-primary">
              <i className="ri-add-line me-1"></i> Create Project
            </button>
          </div>
        </div>
      </div>

      <div className="row">
        {projects.map((project) => (
          <div key={project.id} className="col-xl-4 col-lg-6 col-md-6">
            <div className="card">
              <div className="card-body">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <span className={`badge bg-${statusColors[project.status]}-subtle text-${statusColors[project.status]}`}>
                    {project.status}
                  </span>
                  <div className="dropdown">
                    <a href="#" className="dropdown-toggle drop-arrow-none text-muted" data-bs-toggle="dropdown">
                      <i className="ri-more-2-fill fs-18"></i>
                    </a>
                    <div className="dropdown-menu dropdown-menu-end">
                      <a href="#" className="dropdown-item"><i className="ri-eye-line me-1"></i> View</a>
                      <a href="#" className="dropdown-item"><i className="ri-edit-line me-1"></i> Edit</a>
                      <div className="dropdown-divider"></div>
                      <a href="#" className="dropdown-item text-danger"><i className="ri-delete-bin-line me-1"></i> Delete</a>
                    </div>
                  </div>
                </div>

                <h5 className="mb-2">
                  <a href="#" className="text-body">{project.name}</a>
                </h5>
                <p className="text-muted mb-3">{project.description}</p>

                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span className="text-muted">Progress</span>
                    <span className="text-muted">{project.progress}%</span>
                  </div>
                  <div className="progress progress-sm">
                    <div
                      className={`progress-bar bg-${project.progress === 100 ? 'success' : 'primary'}`}
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="d-flex align-items-center justify-content-between">
                  <div>
                    <span className="text-muted me-2">
                      <i className="ri-calendar-line me-1"></i> {project.deadline}
                    </span>
                    <span className="text-muted">
                      <i className="ri-checkbox-circle-line me-1"></i> {project.tasks.completed}/{project.tasks.total}
                    </span>
                  </div>
                  <div className="avatar-group">
                    {project.team.slice(0, 3).map((member, index) => (
                      <a key={index} href="#" className="avatar-group-item">
                        <img src={member.avatar} className="rounded-circle avatar-sm" alt="" />
                      </a>
                    ))}
                    {project.team.length > 3 && (
                      <a href="#" className="avatar-group-item">
                        <span className="avatar-sm rounded-circle bg-primary text-white d-flex align-items-center justify-content-center">
                          +{project.team.length - 3}
                        </span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Projects;
