
import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import TicketCard from './components/TicketCard';
import TaskStatus from './components/TaskStatus';
import Footer from './components/Footer';
import { initialTickets } from './data/tickets';

function App() {
  const [tickets, setTickets] = useState(initialTickets);
  const [inProgressTickets, setInProgressTickets] = useState([]);
  const [resolvedTickets, setResolvedTickets] = useState([]);

  const handleTicketClick = (ticket) => {
    // Check if ticket is already in progress
    if (inProgressTickets.some(t => t.id === ticket.id)) {
      toast.info('This ticket is already in progress!');
      return;
    }

    // Check if ticket is already resolved
    if (resolvedTickets.some(t => t.id === ticket.id)) {
      toast.info('This ticket has already been resolved!');
      return;
    }

    // Add ticket to in progress
    const updatedTicket = { ...ticket, status: 'in-progress' };
    setInProgressTickets([...inProgressTickets, updatedTicket]);
    
    // Update the main tickets list
    setTickets(tickets.map(t => 
      t.id === ticket.id ? updatedTicket : t
    ));

    toast.success(`Ticket "${ticket.title}" added to in-progress!`);
  };

  const handleCompleteTicket = (ticketId) => {
    const ticketToComplete = inProgressTickets.find(t => t.id === ticketId);
    
    if (!ticketToComplete) return;

    // Remove from in progress
    setInProgressTickets(inProgressTickets.filter(t => t.id !== ticketId));
    
    // Add to resolved
    const resolvedTicket = { ...ticketToComplete, status: 'resolved' };
    setResolvedTickets([...resolvedTickets, resolvedTicket]);
    
    // Remove from main tickets list
    setTickets(tickets.filter(t => t.id !== ticketId));

    toast.success(`Ticket "${ticketToComplete.title}" marked as resolved!`);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      
      <Navbar />
      <Banner 
        inProgressCount={inProgressTickets.length} 
        resolvedCount={resolvedTickets.length} 
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Customer Tickets Section (Left - 2 columns) */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Customer Tickets</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {tickets.map((ticket) => (
                <TicketCard 
                  key={ticket.id} 
                  ticket={ticket} 
                  onTicketClick={handleTicketClick}
                />
              ))}
            </div>
          </div>

          {/* Task Status Section (Right - 1 column) */}
          <div className="lg:col-span-1">
            <TaskStatus 
              inProgressTickets={inProgressTickets} 
              onCompleteTicket={handleCompleteTicket}
              resolvedTickets={resolvedTickets}
            />
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
