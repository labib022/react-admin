import React, { useState } from 'react';
import SimpleBar from 'simplebar-react';

interface ChatUser {
  id: string;
  name: string;
  avatar: string;
  status: 'online' | 'offline' | 'away' | 'busy';
  lastMessage: string;
  time: string;
  unread?: number;
}

interface Message {
  id: string;
  content: string;
  time: string;
  isOwn: boolean;
  avatar?: string;
}

const Chat: React.FC = () => {
  const [users] = useState<ChatUser[]>([
    { id: '1', name: 'Geneva Kennedy', avatar: '/images/users/avatar-2.svg', status: 'online', lastMessage: "Hey! there I'm available", time: '05 min' },
    { id: '2', name: 'Maynard Andersen', avatar: '/images/users/avatar-3.svg', status: 'offline', lastMessage: "I've finished it! See you so...", time: '12 min' },
    { id: '3', name: 'Nicholas Kramer', avatar: '/images/users/avatar-4.svg', status: 'busy', lastMessage: 'This theme is awesome!', time: '24 min' },
    { id: '4', name: 'Louisa Brewer', avatar: '/images/users/avatar-5.svg', status: 'away', lastMessage: 'Nice to meet you', time: '1 hr' },
    { id: '5', name: 'Marcus Parks', avatar: '/images/users/avatar-6.svg', status: 'online', lastMessage: "Wow that's great", time: '3 hrs' },
    { id: '6', name: 'Edward King', avatar: '/images/users/avatar-7.svg', status: 'offline', lastMessage: 'Good morning', time: '1 day' },
    { id: '7', name: 'Lucy Campbell', avatar: '/images/users/avatar-8.svg', status: 'online', lastMessage: 'See you tomorrow!', time: '2 days' },
  ]);

  const [messages] = useState<Message[]>([
    { id: '1', content: 'Hello!', time: '10:00', isOwn: false, avatar: '/images/users/avatar-2.svg' },
    { id: '2', content: 'Hi, How are you? What about our next meeting?', time: '10:01', isOwn: true },
    { id: '3', content: "Yeah everything is fine. Our next meeting tomorrow at 10.00 AM", time: '10:01', isOwn: false, avatar: '/images/users/avatar-2.svg' },
    { id: '4', content: "Wow that's great!", time: '10:02', isOwn: true },
    { id: '5', content: "Let's have it today if you are free", time: '10:03', isOwn: false, avatar: '/images/users/avatar-2.svg' },
    { id: '6', content: 'Sure thing! Let me know the time.', time: '10:03', isOwn: true },
  ]);

  const [selectedUser, setSelectedUser] = useState(users[0]);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const statusColors = {
    online: 'success',
    offline: 'secondary',
    away: 'warning',
    busy: 'danger',
  };

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="row">
      <div className="col-12">
        <div className="card">
          <div className="card-body p-0">
            <div className="row g-0">
              {/* Chat List */}
              <div className="col-xxl-3 col-lg-4">
                <div className="chat-users-list border-end">
                  <div className="p-3 border-bottom">
                    <div className="d-flex align-items-center gap-2">
                      <div className="position-relative">
                        <img src="/images/users/avatar-1.svg" className="rounded-circle avatar-md" alt="" />
                        <span className="position-absolute bottom-0 end-0 p-1 bg-success border border-2 border-white rounded-circle"></span>
                      </div>
                      <div className="flex-grow-1">
                        <h5 className="mt-0 mb-0 fs-15">Nowak Helme</h5>
                        <p className="mb-0 text-muted"><i className="ri-record-circle-fill text-success me-1"></i>Active</p>
                      </div>
                      <div>
                        <a href="#" className="text-muted fs-20"><i className="ri-settings-3-line"></i></a>
                      </div>
                    </div>
                    <div className="mt-3">
                      <div className="input-group">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Search..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <button className="btn btn-soft-primary" type="button">
                          <i className="ri-search-line"></i>
                        </button>
                      </div>
                    </div>
                  </div>

                  <SimpleBar style={{ height: 'calc(100vh - 350px)' }}>
                    {filteredUsers.map((user) => (
                      <a
                        key={user.id}
                        href="#"
                        className={`d-flex align-items-center gap-2 p-3 border-bottom ${selectedUser.id === user.id ? 'bg-light' : ''}`}
                        onClick={(e) => {
                          e.preventDefault();
                          setSelectedUser(user);
                        }}
                      >
                        <div className="position-relative">
                          <img src={user.avatar} className="rounded-circle avatar-md" alt="" />
                          <span className={`position-absolute bottom-0 end-0 p-1 bg-${statusColors[user.status]} border border-2 border-white rounded-circle`}></span>
                        </div>
                        <div className="flex-grow-1 overflow-hidden">
                          <h5 className="mt-0 mb-1 fs-15">{user.name}</h5>
                          <p className="mb-0 text-muted text-truncate">{user.lastMessage}</p>
                        </div>
                        <div className="text-end">
                          <p className="mb-0 text-muted fs-12">{user.time}</p>
                          {user.unread && (
                            <span className="badge bg-danger rounded-pill">{user.unread}</span>
                          )}
                        </div>
                      </a>
                    ))}
                  </SimpleBar>
                </div>
              </div>

              {/* Chat Content */}
              <div className="col-xxl-9 col-lg-8">
                <div className="chat-content">
                  {/* Header */}
                  <div className="p-3 border-bottom d-flex align-items-center gap-2">
                    <div className="position-relative">
                      <img src={selectedUser.avatar} className="rounded-circle avatar-md" alt="" />
                      <span className={`position-absolute bottom-0 end-0 p-1 bg-${statusColors[selectedUser.status]} border border-2 border-white rounded-circle`}></span>
                    </div>
                    <div className="flex-grow-1">
                      <h5 className="mt-0 mb-0 fs-15">{selectedUser.name}</h5>
                      <p className="mb-0 text-muted text-capitalize">{selectedUser.status}</p>
                    </div>
                    <div className="d-flex gap-2">
                      <button className="btn btn-soft-primary btn-sm"><i className="ri-phone-line"></i></button>
                      <button className="btn btn-soft-primary btn-sm"><i className="ri-vidicon-line"></i></button>
                      <button className="btn btn-soft-primary btn-sm"><i className="ri-user-add-line"></i></button>
                      <button className="btn btn-soft-primary btn-sm"><i className="ri-delete-bin-line"></i></button>
                    </div>
                  </div>

                  {/* Messages */}
                  <SimpleBar style={{ height: 'calc(100vh - 450px)' }} className="p-3">
                    <ul className="conversation-list">
                      {messages.map((message) => (
                        <li key={message.id} className={`clearfix ${message.isOwn ? 'odd' : ''}`}>
                          <div className={`chat-avatar ${message.isOwn ? 'float-end' : ''}`}>
                            <img src={message.isOwn ? '/images/users/avatar-1.svg' : message.avatar} className="rounded-circle" alt="" />
                          </div>
                          <div className="conversation-text">
                            <div className={`ctext-wrap ${message.isOwn ? 'text-end' : ''}`}>
                              <p>{message.content}</p>
                              <span className="time text-muted">{message.time}</span>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </SimpleBar>

                  {/* Input */}
                  <div className="p-3 border-top">
                    <div className="row">
                      <div className="col">
                        <div className="input-group">
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Enter your message..."
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                          />
                          <button className="btn btn-soft-secondary" type="button">
                            <i className="ri-emotion-happy-line"></i>
                          </button>
                          <button className="btn btn-soft-secondary" type="button">
                            <i className="ri-attachment-line"></i>
                          </button>
                        </div>
                      </div>
                      <div className="col-auto">
                        <button className="btn btn-primary">
                          <i className="ri-send-plane-2-fill"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
