import React from 'react';
import ResolvedList from './ResolvedList';

const TaskStatus = ({ inProgressTickets, onCompleteTicket, resolvedTickets }) => {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Task Status</h2>
      
      {inProgressTickets.length === 0 ? (
        <div className="text-left py-2 text-gray-500">
          <p>Select a ticket to add to Task Status</p>
        </div>
      ) : (
        <div className="space-y-4">
          {inProgressTickets.map((ticket) => (
            <div key={ticket.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
              <h3 className="font-semibold text-lg mb-4">{ticket.title}</h3>
              <button
                onClick={() => onCompleteTicket(ticket.id)}
                className="w-full text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-[#022c55] transition-colors"
                style={{ backgroundColor: '#02A53B' }}
              >
                Complete
              </button>
            </div>
          ))}
        </div>
      )}
      
      <ResolvedList resolvedTickets={resolvedTickets} />
    </div>
  );
};

export default TaskStatus;
