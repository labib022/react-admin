import React, { useState } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';

interface CalendarEvent {
  id: string;
  title: string;
  start: string;
  end?: string;
  className?: string;
  allDay?: boolean;
}

const Calendar: React.FC = () => {
  const [events] = useState<CalendarEvent[]>([
    { id: '1', title: 'All Day Event', start: '2024-01-01', className: 'bg-primary' },
    { id: '2', title: 'Long Event', start: '2024-01-07', end: '2024-01-10', className: 'bg-warning' },
    { id: '3', title: 'Repeating Event', start: '2024-01-09T16:00:00', className: 'bg-success' },
    { id: '4', title: 'Conference', start: '2024-01-11', end: '2024-01-13', className: 'bg-danger' },
    { id: '5', title: 'Meeting', start: '2024-01-12T10:30:00', end: '2024-01-12T12:30:00', className: 'bg-info' },
    { id: '6', title: 'Lunch', start: '2024-01-12T12:00:00', className: 'bg-secondary' },
    { id: '7', title: 'Birthday Party', start: '2024-01-13T07:00:00', className: 'bg-success' },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [newEventTitle, setNewEventTitle] = useState('');

  return (
    <>
      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-body">
              <div className="row">
                <div className="col-lg-3">
                  <div className="d-grid">
                    <button
                      className="btn btn-primary"
                      onClick={() => setShowModal(true)}
                    >
                      <i className="ri-add-circle-line me-1"></i> Create New Event
                    </button>
                  </div>
                  <div id="external-events" className="mt-3">
                    <p className="text-muted">Drag and drop your event or click in the calendar</p>
                    <div className="external-event bg-success-subtle text-success" data-class="bg-success">
                      <i className="ri-checkbox-blank-circle-fill me-1"></i>New Theme Release
                    </div>
                    <div className="external-event bg-info-subtle text-info" data-class="bg-info">
                      <i className="ri-checkbox-blank-circle-fill me-1"></i>My Event
                    </div>
                    <div className="external-event bg-warning-subtle text-warning" data-class="bg-warning">
                      <i className="ri-checkbox-blank-circle-fill me-1"></i>Meet Manager
                    </div>
                    <div className="external-event bg-danger-subtle text-danger" data-class="bg-danger">
                      <i className="ri-checkbox-blank-circle-fill me-1"></i>Create New theme
                    </div>
                  </div>
                  <div className="mt-5">
                    <h5 className="mb-1">How It Works?</h5>
                    <ul className="ps-3">
                      <li className="text-muted mb-2">
                        It has survived not only five centuries, but also the leap into electronic typesetting.
                      </li>
                      <li className="text-muted mb-2">
                        Richard McClintock, a Latin professor at Hampden-Sydney College.
                      </li>
                      <li className="text-muted mb-2">
                        It has survived not only five centuries.
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="col-lg-9">
                  <div id="calendar">
                    <FullCalendar
                      plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                      initialView="dayGridMonth"
                      headerToolbar={{
                        left: 'prev,next today',
                        center: 'title',
                        right: 'dayGridMonth,timeGridWeek,timeGridDay',
                      }}
                      editable={true}
                      droppable={true}
                      selectable={true}
                      events={events}
                      eventClick={(info) => {
                        alert('Event: ' + info.event.title);
                      }}
                      dateClick={(info) => {
                        alert('Clicked on: ' + info.dateStr);
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal fade show" style={{ display: 'block' }} tabIndex={-1}>
          <div className="modal-backdrop fade show" onClick={() => setShowModal(false)}></div>
          <div className="modal-dialog" style={{ position: 'relative', zIndex: 1051 }}>
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Add New Event</h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label htmlFor="event-title" className="form-label">Event Name</label>
                  <input
                    type="text"
                    className="form-control"
                    id="event-title"
                    value={newEventTitle}
                    onChange={(e) => setNewEventTitle(e.target.value)}
                    placeholder="Enter event name"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Category</label>
                  <select className="form-select">
                    <option value="bg-danger">Danger</option>
                    <option value="bg-success">Success</option>
                    <option value="bg-primary">Primary</option>
                    <option value="bg-info">Info</option>
                    <option value="bg-warning">Warning</option>
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-light" onClick={() => setShowModal(false)}>Close</button>
                <button type="button" className="btn btn-primary">Save Event</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Calendar;
