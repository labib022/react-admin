import React, { useState } from 'react';

interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'Low' | 'Medium' | 'High';
  assignees: { avatar: string }[];
  comments: number;
  attachments: number;
}

interface Column {
  id: string;
  title: string;
  color: string;
  tasks: Task[];
}

const Kanban: React.FC = () => {
  const [columns] = useState<Column[]>([
    {
      id: 'todo',
      title: 'To Do',
      color: 'primary',
      tasks: [
        {
          id: '1',
          title: 'Design new landing page',
          description: 'Create a modern landing page design for the product launch',
          priority: 'High',
          assignees: [{ avatar: '/images/users/avatar-1.svg' }],
          comments: 5,
          attachments: 2,
        },
        {
          id: '2',
          title: 'Setup development environment',
          description: 'Configure local development environment with all tools',
          priority: 'Medium',
          assignees: [{ avatar: '/images/users/avatar-2.svg' }, { avatar: '/images/users/avatar-3.svg' }],
          comments: 3,
          attachments: 0,
        },
      ],
    },
    {
      id: 'in-progress',
      title: 'In Progress',
      color: 'warning',
      tasks: [
        {
          id: '3',
          title: 'Implement user authentication',
          description: 'Add login, register, and password reset functionality',
          priority: 'High',
          assignees: [{ avatar: '/images/users/avatar-4.svg' }],
          comments: 8,
          attachments: 1,
        },
        {
          id: '4',
          title: 'Create dashboard widgets',
          description: 'Build reusable chart and stat widgets',
          priority: 'Medium',
          assignees: [{ avatar: '/images/users/avatar-5.svg' }, { avatar: '/images/users/avatar-6.svg' }],
          comments: 2,
          attachments: 3,
        },
        {
          id: '5',
          title: 'API integration',
          description: 'Connect frontend with backend APIs',
          priority: 'Low',
          assignees: [{ avatar: '/images/users/avatar-7.svg' }],
          comments: 1,
          attachments: 0,
        },
      ],
    },
    {
      id: 'review',
      title: 'Review',
      color: 'info',
      tasks: [
        {
          id: '6',
          title: 'Code review for PR #123',
          description: 'Review and approve pull request for new feature',
          priority: 'Medium',
          assignees: [{ avatar: '/images/users/avatar-8.svg' }],
          comments: 10,
          attachments: 0,
        },
      ],
    },
    {
      id: 'done',
      title: 'Done',
      color: 'success',
      tasks: [
        {
          id: '7',
          title: 'Project kickoff meeting',
          description: 'Initial meeting with stakeholders',
          priority: 'Low',
          assignees: [{ avatar: '/images/users/avatar-9.svg' }, { avatar: '/images/users/avatar-10.svg' }],
          comments: 15,
          attachments: 4,
        },
        {
          id: '8',
          title: 'Requirements documentation',
          description: 'Document all project requirements',
          priority: 'Medium',
          assignees: [{ avatar: '/images/users/avatar-1.svg' }],
          comments: 6,
          attachments: 2,
        },
      ],
    },
  ]);

  const priorityColors = {
    Low: 'success',
    Medium: 'warning',
    High: 'danger',
  };

  return (
    <>
      <div className="row mb-3">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center">
            <h4 className="mb-0">Kanban Board</h4>
            <button className="btn btn-primary">
              <i className="ri-add-line me-1"></i> Add Task
            </button>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-12">
          <div className="kanban-board" style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '1rem' }}>
            {columns.map((column) => (
              <div key={column.id} className="kanban-column" style={{ minWidth: '300px', flex: '0 0 300px' }}>
                <div className="card">
                  <div className={`card-header bg-${column.color} bg-opacity-10 border-bottom-0`}>
                    <div className="d-flex align-items-center justify-content-between">
                      <h5 className={`mb-0 text-${column.color}`}>
                        {column.title}
                        <span className="badge bg-secondary ms-2">{column.tasks.length}</span>
                      </h5>
                      <button className="btn btn-sm btn-light">
                        <i className="ri-add-line"></i>
                      </button>
                    </div>
                  </div>
                  <div className="card-body p-2" style={{ minHeight: '400px' }}>
                    {column.tasks.map((task) => (
                      <div key={task.id} className="card mb-2 shadow-sm">
                        <div className="card-body p-3">
                          <div className="d-flex align-items-center justify-content-between mb-2">
                            <span className={`badge bg-${priorityColors[task.priority]}-subtle text-${priorityColors[task.priority]}`}>
                              {task.priority}
                            </span>
                            <div className="dropdown">
                              <a href="#" className="dropdown-toggle drop-arrow-none text-muted" data-bs-toggle="dropdown">
                                <i className="ri-more-2-fill"></i>
                              </a>
                              <div className="dropdown-menu dropdown-menu-end">
                                <a href="#" className="dropdown-item">Edit</a>
                                <a href="#" className="dropdown-item">Move</a>
                                <a href="#" className="dropdown-item text-danger">Delete</a>
                              </div>
                            </div>
                          </div>
                          <h6 className="mb-2">{task.title}</h6>
                          <p className="text-muted mb-3 fs-13">{task.description}</p>
                          <div className="d-flex align-items-center justify-content-between">
                            <div className="avatar-group">
                              {task.assignees.map((assignee, index) => (
                                <a key={index} href="#" className="avatar-group-item">
                                  <img src={assignee.avatar} className="rounded-circle avatar-xs" alt="" />
                                </a>
                              ))}
                            </div>
                            <div className="d-flex gap-2 text-muted">
                              {task.comments > 0 && (
                                <span><i className="ri-chat-1-line me-1"></i>{task.comments}</span>
                              )}
                              {task.attachments > 0 && (
                                <span><i className="ri-attachment-line me-1"></i>{task.attachments}</span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Kanban;
