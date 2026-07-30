import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { api } from './api';
import TicketList from './pages/TicketList';
import TicketDetail from './pages/TicketDetail';
import CreateTicket from './pages/CreateTicket';

export default function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    api.getUsers().then(setUsers).catch(console.error);
  }, []);

  return (
    <>
      <header className="app-header">
        <h1>Support Ticket Management</h1>
        <span style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>AI Capability Exercise</span>
      </header>
      <main className="app-main">
        <Routes>
          <Route path="/" element={<TicketList />} />
          <Route path="/tickets/new" element={<CreateTicket users={users} />} />
          <Route path="/tickets/:id" element={<TicketDetail users={users} />} />
        </Routes>
      </main>
    </>
  );
}
